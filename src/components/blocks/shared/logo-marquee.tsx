import { Reveal } from "../reveal";

export type LogoMarqueeBlockProps = {
  display?: "marquee" | "chips";
  heading?: string;
  label?: string;
  items?: string[];
  speedSeconds?: number;
};

export default function LogoMarqueeBlock({
  display = "marquee",
  heading,
  label,
  items = [],
  speedSeconds = 52,
}: LogoMarqueeBlockProps) {
  if (!items.length) return null;

  if (display === "chips") {
    return (
      <section className="section">
        <div className="container">
          {heading ? (
            <Reveal className="sec-head">
              <h2 className="t-2">{heading}</h2>
            </Reveal>
          ) : null}
          <Reveal className="integrations">
            {items.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </Reveal>
        </div>
      </section>
    );
  }

  const doubled = [...items, ...items];
  return (
    <section className="methods">
      <div className="container">{label ? <span className="eyebrow">{label}</span> : null}</div>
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
