"use client";

import { ArrowLeft, ImagePlus, X } from "lucide-react";
import { useId, useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { SmartImage } from "@/components/shared/smart-image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { compressImage } from "@/lib/image-upload";

async function readFiles(event: ChangeEvent<HTMLInputElement>): Promise<string[]> {
  const files = [...(event.target.files ?? [])];
  event.target.value = "";
  const images: string[] = [];
  for (const file of files) {
    try {
      images.push(await compressImage(file));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "That image couldn't be added");
    }
  }
  return images;
}

function UploadButton({ multiple, onAdd }: { multiple?: boolean; onAdd: (images: string[]) => void }) {
  const id = useId();
  return (
    <Label htmlFor={id} className="inline-flex h-11 cursor-pointer items-center gap-2 border px-5 text-sm hover:bg-accent has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
      <ImagePlus className="size-4" aria-hidden /> {multiple ? "Upload images" : "Upload image"}
      <input id={id} type="file" accept="image/*" multiple={multiple} className="sr-only" onChange={async (event) => { const images = await readFiles(event); if (images.length) onAdd(images); }} />
    </Label>
  );
}

function AddByAddress({ onAdd }: { onAdd: (image: string) => void }) {
  const [address, setAddress] = useState("");
  const [error, setError] = useState(false);
  function add() {
    const value = address.trim();
    if (!/^(https:\/\/|\/)\S+$/.test(value)) return setError(true);
    onAdd(value);
    setAddress("");
    setError(false);
  }
  return (
    <div className="min-w-60 flex-1">
      <div className="flex gap-2">
        <Input value={address} onChange={(e) => setAddress(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} aria-label="Image address" aria-invalid={error} placeholder="Or paste an https:// image address" />
        <Button type="button" variant="outline" onClick={add}>Add</Button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-destructive">Use an image address starting with https://</p>}
    </div>
  );
}

const overlay = "grid size-9 place-items-center bg-white/90 hover:bg-white";

export function ImageListInput({ value, onChange, error }: { value: string[]; onChange: (images: string[]) => void; error?: string }) {
  const moveLeft = (i: number) => onChange(value.map((src, n) => (n === i - 1 ? value[i] : n === i ? value[i - 1] : src)));
  return (
    <div>
      {value.length > 0 && (
        <ul className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {value.map((src, i) => (
            <li key={`${src.slice(-40)}-${i}`} className="relative aspect-5/6 bg-ivory">
              <SmartImage src={src} alt={`Product image ${i + 1}`} fill sizes="200px" className="object-cover" />
              <div className="absolute inset-x-1.5 top-1.5 flex justify-between">
                {i > 0 ? <button type="button" className={overlay} onClick={() => moveLeft(i)} aria-label={`Move image ${i + 1} earlier`}><ArrowLeft className="size-4" /></button> : <span className="bg-charcoal px-2 py-1 text-xs self-start text-white">Main</span>}
                <button type="button" className={overlay} onClick={() => onChange(value.filter((_, n) => n !== i))} aria-label={`Remove image ${i + 1}`}><X className="size-4" /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-start gap-3"><UploadButton multiple onAdd={(images) => onChange([...value, ...images])} /><AddByAddress onAdd={(image) => onChange([...value, image])} /></div>
      {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function ImageInput({ label, value, onChange, error, contain }: { label: string; value: string; onChange: (image: string) => void; error?: string; contain?: boolean }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-sm font-medium">{label}</p>
      <div className="flex flex-wrap items-start gap-3">
        {value && (
          <div className="relative h-24 w-32 bg-ivory">
            <SmartImage src={value} alt="" fill sizes="128px" className={contain ? "object-contain p-2" : "object-cover"} />
            <button type="button" className={`${overlay} absolute top-1 right-1`} onClick={() => onChange("")} aria-label={`Remove ${label.toLowerCase()}`}><X className="size-4" /></button>
          </div>
        )}
        <div className="flex flex-1 flex-col items-start gap-3"><UploadButton onAdd={([image]) => onChange(image)} /><AddByAddress onAdd={onChange} /></div>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}
