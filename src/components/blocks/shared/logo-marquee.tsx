
export type LogoMarqueeBlockProps = {
  label?: string;
  items?: string[];
  speedSeconds?: number;
};

export default function LogoMarqueeBlock({ label, items = [], speedSeconds = 52 }: LogoMarqueeBlockProps) {
  if (!items.length) return null;
  const doubled = [...items, ...items];
  return (
    <section className="methods">
      <div className="container">
        {label ? <span className="eyebrow">{label}</span> : null}
      </div>
      <div className="marquee marquee-fade">
        <div className="marquee-track" style={{ ["--speed" as string]: `${speedSeconds}s` }}>
          {doubled.map((word, i) => (
            <span className="wordmark" key={`${word}-${i}`}>
              {word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
