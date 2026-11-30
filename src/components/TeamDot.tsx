export default function TeamDot({ color }: { color: string }) {
  return (
    <span
      aria-hidden
      className="inline-block size-2.5 shrink-0 rounded-full ring-1 ring-white/40"
      style={{ backgroundColor: color }}
    />
  );
}
