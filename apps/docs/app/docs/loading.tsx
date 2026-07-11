export default function DocsLoading() {
  return (
    <div className="mx-auto flex w-full max-w-[900px] animate-pulse flex-col gap-6 px-4 py-6 md:px-6 md:pt-8 xl:px-8 xl:pt-14">
      <div className="h-10 w-2/5 rounded-lg bg-fd-muted/40" />
      <div className="h-4 w-4/5 rounded bg-fd-muted/25" />
      <div className="h-4 w-full rounded bg-fd-muted/20" />
      <div className="mt-4 h-4 w-11/12 rounded bg-fd-muted/20" />
      <div className="h-48 rounded-2xl border bg-fd-muted/15" />
      <div className="h-4 w-full rounded bg-fd-muted/20" />
      <div className="h-4 w-10/12 rounded bg-fd-muted/20" />
    </div>
  );
}
