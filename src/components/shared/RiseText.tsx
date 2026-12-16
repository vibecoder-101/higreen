/** Headline that rises word by word from behind a mask on page load. CSS only, so it never flashes before hydration. */
export function RiseText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((w, i, all) => (
          <span key={i}>
            <span className="word-mask"><span className="word-rise" style={{ animationDelay: `${delay + i * 85}ms` }}>{w}</span></span>
            {i < all.length - 1 && " "}
          </span>
        ))}
      </span>
    </>
  );
}
