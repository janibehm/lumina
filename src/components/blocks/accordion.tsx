import { Reveal } from "./reveal";
import { Heading } from "./_ui";

type Item = { question?: string; answer?: string };

export type AccordionBlockProps = {
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  lead?: string;
  items?: Item[];
};

export default function AccordionBlock({ eyebrow, heading, headingLevel, lead, items = [] }: AccordionBlockProps) {
  return (
    <section className="section">
      <div className="container narrow">
        {(heading || lead) && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {heading ? (
              <Reveal>
                <Heading level={headingLevel} className="t-2">
                  {heading}
                </Heading>
              </Reveal>
            ) : null}
            {lead ? <p className="lead">{lead}</p> : null}
          </div>
        )}
        <div className="acc">
          {items.map((item, i) => (
            <details key={i}>
              <summary>{item.question}</summary>
              <div className="acc-body">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
