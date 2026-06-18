import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./team.module.css";

type Member = { name?: string; role?: string; initials?: string; imageUrl?: string; imageAlt?: string };

export type TeamBlockProps = {
  eyebrow?: string;
  heading?: string;
  lead?: string;
  members?: Member[];
};

/** First letters of the first two words, e.g. "Ana Barros" → "AB". */
function autoInitials(name?: string): string {
  if (!name) return "";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase();
}

/**
 * Team — a grid of people with an abstract gradient avatar carrying their
 * initials. About-only block; the avatar/grid styling lives in the
 * co-located module (matches the lumina-claude `.member` / `.ph`).
 */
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
        <Reveal className={styles.team}>
          {members.map((member, i) => (
            <div key={i} className={styles.member}>
              <div className={cn(styles.ph, i % 2 === 0 ? styles.phA : styles.phB)}>
                {member.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={member.imageUrl} alt={member.imageAlt || member.name || ""} loading="lazy" className={styles.photo} />
                ) : (
                  <span>{member.initials || autoInitials(member.name)}</span>
                )}
              </div>
              <div className={styles.nm}>{member.name}</div>
              <div className={styles.rl}>{member.role}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
