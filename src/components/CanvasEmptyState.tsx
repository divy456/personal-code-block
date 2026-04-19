export function CanvasEmptyState() {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-[var(--line-strong)] bg-[linear-gradient(180deg,rgba(255,255,255,0.65),rgba(255,255,255,0.42))] px-6 py-14 text-center">
      <p className="panel-title">Start here</p>
      <h3 className="mt-2 text-2xl font-semibold">Your canvas is ready for its first block</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">
        Use the palette to add a header, body copy, markdown note, or image. Once your first
        block appears, you can drag it up or down to shape the page flow.
      </p>
    </div>
  );
}
