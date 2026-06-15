import { cn } from "@/lib/styles";
import { Reveal } from "./reveal";
import { Heading } from "./_ui";

type Step = { title?: string; body?: string };

export type StepsBlockProps = {
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  lead?: string;
  columns?: number;
  steps?: Step[];
};

export default function StepsBlock({ eyebrow, heading, headingLevel, lead, columns = 3, steps = [] }: StepsBlockProps) {
  return (
    <section className="section">
      <div className="container">
        {(heading || lead) && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {heading ? (
              <Reveal>
                <Heading level={headingLevel} className="t-1">
                  {heading}
                </Heading>
              </Reveal>
            ) : null}
            {lead ? <p className="lead">{lead}</p> : null}
          </div>
        )}
        <div className={cn("steps-grid", `cols-${columns}`)}>
          {steps.map((step, i) => (
            <Reveal as="div" key={i} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className="step-item">
              <span className="stepno">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
