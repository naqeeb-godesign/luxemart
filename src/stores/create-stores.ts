import { create } from "zustand";
import { createCollectionStorage, createDocumentStorage } from "@/lib/storage/storage-service";
import type { Entity } from "@/types";

export interface CollectionState<T extends Entity> {
  items: T[];
  hydrated: boolean;
  hydrate: () => void;
  add: (record: T) => void;
  update: (id: string, changes: Partial<T>) => void;
  remove: (...ids: string[]) => void;
  reset: () => void;
}

/**
 * A Zustand store backed by a localStorage collection. `initial` is what the
 * server and first client render use; it must be deterministic.
 */
export function createCollectionStore<T extends Entity>(
  key: string,
  seed: () => T[],
  initial: T[] = [],
) {
  const storage = createCollectionStorage<T>(key, seed);
  const store = create<CollectionState<T>>()((set) => ({
    items: initial,
    hydrated: false,
    hydrate: () => set({ items: storage.read(), hydrated: true }),
    add: (record) => set({ items: storage.create(record) }),
    update: (id, changes) => set({ items: storage.update(id, changes) }),
    remove: (...ids) => set({ items: storage.remove(ids) }),
    reset: () => set({ items: storage.reset(), hydrated: true }),
  }));
  return Object.assign(store, { storageKey: key });
}

export interface DocumentState<T> {
  value: T;
  hydrated: boolean;
  hydrate: () => void;
  patch: (changes: Partial<T>) => void;
  reset: () => void;
}

export function createDocumentStore<T extends object>(key: string, seed: T) {
  const storage = createDocumentStorage<T>(key, () => seed);
  const store = create<DocumentState<T>>()((set) => ({
    value: seed,
    hydrated: false,
    // Merging over the seed keeps older saved data valid when fields are added.
    hydrate: () => set({ value: { ...seed, ...storage.read() }, hydrated: true }),
    patch: (changes) => set({ value: storage.write({ ...seed, ...storage.read(), ...changes }) }),
    reset: () => set({ value: storage.reset(), hydrated: true }),
  }));
  return Object.assign(store, { storageKey: key });
}
