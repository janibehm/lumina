import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import { ProseRenderer } from "@/components/blog/prose-renderer";
import type { PortableTextBlock } from "@portabletext/react";

export type RichTextBlockProps = {
  eyebrow?: string;
  heading?: string;
  width?: "narrow" | "default";
  content?: PortableTextBlock[];
};

export default function RichTextBlock({ eyebrow, heading, width = "narrow", content }: RichTextBlockProps) {
  return (
    <section className="section">
      <div className={cn("container", width === "narrow" && "narrow")}>
        {(eyebrow || heading) && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {heading ? (
              <Reveal as="h2" className="t-1">
                {heading}
              </Reveal>
            ) : null}
          </div>
        )}
        <ProseRenderer value={content} />
      </div>
    </section>
  );
}
