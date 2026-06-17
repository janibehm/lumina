import { Reveal } from "../reveal";
import { CodeWindow } from "../_ui";
import styles from "./cli.module.css";

export type CliBlockProps = {
  anchor?: string;
  heading?: string;
  lead?: string;
  filename?: string;
  badge?: string;
  code?: string;
};

/**
 * CLI section — a heading/lead stacked above a single, width-capped
 * terminal window. The shared `codeTabsBlock` is a two-column
 * prose-beside-code layout, so this stacked variant gets its own thin
 * block; only the max-width wrapper is block-private.
 */
export default function CliBlock({ anchor, heading, lead, filename, badge, code }: CliBlockProps) {
  return (
    <section className="section" id={anchor}>
      <div className="container">
        {(heading || lead) && (
          <div className="sec-head">
            {heading ? (
              <Reveal as="h2" className="t-1">
                {heading}
              </Reveal>
            ) : null}
            {lead ? <p className="lead">{lead}</p> : null}
          </div>
        )}
        <Reveal>
          <div className={styles.window}>
            <CodeWindow filename={filename} badge={badge} code={code} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
