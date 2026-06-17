import Link from "next/link";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./press.module.css";

export type PressBlockProps = {
  prefix?: string;
  linkLabel?: string;
  linkHref?: string;
  legal?: string;
};

/**
 * Press — a bordered row with a contact line on the left and a mono legal
 * line on the right. Its own block rather than rich text, which the shared
 * `richTextBlock` can't lay out.
 */
export default function PressBlock({ prefix, linkLabel, linkHref, legal }: PressBlockProps) {
  return (
    <section className="section">
      <div className="container">
        <Reveal className={styles.press}>
          <p>
            {prefix ? `${prefix} ` : ""}
            {linkLabel ? (
              <Link className="link-accent" href={linkHref || "/contact"}>
                {linkLabel}
              </Link>
            ) : null}
          </p>
          {legal ? <span className={cn("mono", styles.legal)}>{legal}</span> : null}
        </Reveal>
      </div>
    </section>
  );
}
