export default function Loader() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16">
      <span className="text-sm font-extrabold tracking-tight">
        VISER <span className="text-brand">X</span>
      </span>
      <span className="size-6 animate-spin rounded-full border-2 border-line border-t-brand" />
      <span className="sr-only">Loading products</span>
    </div>
  );
}
