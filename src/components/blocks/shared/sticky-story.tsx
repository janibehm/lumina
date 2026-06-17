"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import { Heading, CodeWindow, type BadgeTone } from "../_ui";

type Step = {
  stepno?: string;
  title?: string;
  body?: string;
  filename?: string;
  badge?: string;
  badgeTone?: BadgeTone;
  code?: string;
  imageUrl?: string;
  imageAlt?: string;
  uploadedImageUrl?: string;
  uploadedImageAlt?: string;
  uploadedVideoUrl?: string;
};

export type StickyStoryBlockProps = {
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  lead?: string;
  steps?: Step[];
};

export default function StickyStoryBlock({ eyebrow, heading, headingLevel, lead, steps = [] }: StickyStoryBlockProps) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(index)) setActive(index);
          }
        });
      },
      // Collapse the root to a single line at the viewport centre (where the
      // sticky image is centred). The steps' paddings make their boxes
      // contiguous, so exactly one step crosses the line at a time and the
      // image hands off at the midpoint between two steps — not early, and no
      // flicker from two adjacent steps sharing a tall activation band.
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [steps.length]);

  if (!steps.length) return null;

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
        <div className="sync">
          <div className="sync-steps">
            {steps.map((step, i) => (
              <div
                key={i}
                data-index={i}
                ref={(node) => {
                  stepRefs.current[i] = node;
                }}
                className={cn("sync-step", active === i && "active")}
              >
                <span className="stepno">{step.stepno}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <div className="sync-pin">
            <div className="sync-panels">
              {steps.map((step, i) => {
                const imageSrc = step.uploadedImageUrl || step.imageUrl;
                const imageAlt = step.uploadedImageAlt || step.imageAlt || step.title || "";
                return (
                  <div key={i} className={cn("sync-panel", active === i && "active")}>
                    {step.uploadedVideoUrl ? (
                      <div className="fade-frame soft sync-img">
                        <video
                          src={step.uploadedVideoUrl}
                          poster={imageSrc}
                          autoPlay
                          muted
                          loop
                          playsInline
                          aria-label={imageAlt}
                        />
                      </div>
                    ) : imageSrc ? (
                      <div className="fade-frame soft sync-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={imageSrc} alt={imageAlt} loading="lazy" />
                      </div>
                    ) : (
                      <CodeWindow filename={step.filename} badge={step.badge} badgeTone={step.badgeTone} code={step.code} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
