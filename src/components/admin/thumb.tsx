import { SmartImage } from "@/components/shared/smart-image";

export function Thumb({ src }: { src: string }) {
  return <SmartImage src={src} alt="" width={40} height={48} className="h-12 w-10 shrink-0 bg-ivory object-cover" />;
}
