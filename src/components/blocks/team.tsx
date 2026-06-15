import { cn } from "@/lib/styles";
import { Reveal } from "./reveal";

type Member = { name?: string; role?: string; artVariant?: string };

export type TeamBlockProps = {
  eyebrow?: string;
  heading?: string;
  lead?: string;
  members?: Member[];
};

export default function TeamBlock({ eyebrow, heading, lead, members = [] }: TeamBlockProps) {
  return (
    <section className="section">
      <div className="container">
        {(heading || lead) && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {heading ? (
              <Reveal as="h2" className="t-1">
                {heading}
              </Reveal>
            ) : null}
            {lead ? <p className="lead">{lead}</p> : null}
          </div>
        )}
        <div className="team-grid">
          {members.map((member, i) => (
            <Reveal as="div" key={i} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className="member">
              <div className={cn("avatar", `art-${member.artVariant || "a"}`)} />
              <div className="mname">{member.name}</div>
              <div className="mrole">{member.role}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
