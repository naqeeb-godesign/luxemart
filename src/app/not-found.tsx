import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-ivory">
      <EmptyState isPage title="This page doesn't exist" text="The address may be mistyped, or the page may have moved." action={<Button asChild size="lg"><Link href="/">Back to the shop</Link></Button>} />
    </main>
  );
}
