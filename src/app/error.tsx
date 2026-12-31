"use client";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <main className="grid min-h-dvh place-items-center">
      <EmptyState isPage title="Something went wrong" text="Your bag and saved items are safe. Try loading the page again." action={<Button size="lg" onClick={() => retry()}>Try again</Button>} />
    </main>
  );
}
