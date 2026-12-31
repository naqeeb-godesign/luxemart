import { STORAGE_PREFIX } from "@/constants";
import type { Entity } from "@/types";

export class StorageError extends Error {}

const isBrowser = () => typeof window !== "undefined";

function readRaw<T>(key: string): T | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    return raw === null ? null : (JSON.parse(raw) as T);
  } catch {
    // Unreadable or corrupted data falls back to the seed.
    return null;
  }
}

function writeRaw<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    throw new StorageError(
      "This browser's demo storage is full. Use smaller images or reset the demo data.",
    );
  }
}

export interface DocumentStorage<T> {
  key: string;
  read: () => T;
  write: (value: T) => T;
  reset: () => T;
}

/** Typed access to a single stored value, such as the store settings. */
export function createDocumentStorage<T>(key: string, seed: () => T): DocumentStorage<T> {
  const write = (value: T) => {
    writeRaw(key, value);
    return value;
  };
  return {
    key,
    read: () => readRaw<T>(key) ?? write(seed()),
    write,
    reset: () => write(seed()),
  };
}

export interface CollectionStorage<T extends Entity> extends DocumentStorage<T[]> {
  create: (record: T) => T[];
  update: (id: string, changes: Partial<T>) => T[];
  remove: (ids: string[]) => T[];
}

/** Typed create, read, update and delete methods for a list of records. */
export function createCollectionStorage<T extends Entity>(
  key: string,
  seed: () => T[],
): CollectionStorage<T> {
  const base = createDocumentStorage<T[]>(key, seed);
  return {
    ...base,
    create: (record) => base.write([record, ...base.read()]),
    update: (id, changes) =>
      base.write(base.read().map((item) => (item.id === id ? { ...item, ...changes } : item))),
    remove: (ids) => base.write(base.read().filter((item) => !ids.includes(item.id))),
  };
}

export function storageKeyFromEvent(event: StorageEvent): string | null {
  return event.key?.startsWith(STORAGE_PREFIX) ? event.key.slice(STORAGE_PREFIX.length) : null;
}
