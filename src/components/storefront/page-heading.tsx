export function PageHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="container-page pt-12 pb-10 lg:pt-16">
      <h1 className="display text-5xl lg:text-6xl">{title}</h1>
      {text && <p className="mt-4 max-w-xl text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

export function PageLoading() {
  return (
    <div role="status" className="container-page space-y-5 py-16">
      <span className="sr-only">Loading</span>
      <div className="h-12 w-72 max-w-full animate-pulse bg-ivory" />
      <div className="h-80 animate-pulse bg-ivory" />
    </div>
  );
}
