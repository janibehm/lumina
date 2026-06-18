import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./api-reference.module.css";

type Endpoint = {
  method?: string;
  path?: string;
  summary?: string;
  /** Plain-text detail shown when expanded. */
  detail?: string;
  /** Optional monospace param block shown instead of `detail`. */
  code?: string;
};

export type ApiReferenceBlockProps = {
  anchor?: string;
  eyebrow?: string;
  heading?: string;
  lead?: string;
  endpoints?: Endpoint[];
};

const VERB_CLASS: Record<string, string | undefined> = {
  post: styles.post,
  get: styles.get,
};

/**
 * API reference preview — an expandable list of endpoints with coloured
 * verb badges. Native `<details>` so it works without JS. Distinct from
 * the shared FAQ `accordionBlock` (verb/path/summary grid vs. plain
 * question rows), so it gets its own block + module.
 */
export default function ApiReferenceBlock({ anchor, eyebrow, heading, lead, endpoints = [] }: ApiReferenceBlockProps) {
  return (
    <section className="section" id={anchor}>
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
        <Reveal>
          {endpoints.map((ep, i) => {
            const verb = (ep.method ?? "").toLowerCase();
            return (
              <details key={i} className={styles.endpoint}>
                <summary>
                  <span className={cn(styles.verb, VERB_CLASS[verb])}>{ep.method}</span>
                  <span className={styles.path}>
                    {ep.path}
                    {ep.summary ? <span className={styles.desc}>{ep.summary}</span> : null}
                  </span>
                  <span className="faint">+</span>
                </summary>
                <div className={styles.body}>
                  {ep.code ? (
                    <pre className="code-body" style={{ padding: 0 }}>
                      <code>{ep.code}</code>
                    </pre>
                  ) : (
                    <p className="small muted">{ep.detail}</p>
                  )}
                </div>
              </details>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
