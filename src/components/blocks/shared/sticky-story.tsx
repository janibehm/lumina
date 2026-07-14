"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import { Heading, type BadgeTone } from "../_ui";
import { TypedCode } from "./typed-code";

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

function StepMedia({ step, active }: { step: Step; active: boolean }) {
  const imageSrc = step.uploadedImageUrl || step.imageUrl;
  const imageAlt = step.uploadedImageAlt || step.imageAlt || step.title || "";
  if (step.uploadedVideoUrl) {
    return (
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
    );
  }
  if (imageSrc) {
    return (
      <div className="fade-frame soft sync-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageSrc} alt={imageAlt} loading="lazy" />
      </div>
    );
  }
  return (
    <TypedCode
      filename={step.filename}
      badge={step.badge}
      badgeTone={step.badgeTone}
      code={step.code}
      active={active}
    />
  );
}

export type StickyStoryBlockProps = {
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  lead?: string;
  /**
   * Panel content kind. `"media"` (default) fills the panel box with an image
   * or video — naturally centred. `"code"` renders content-height code
   * windows, which are shorter than the box, so the `sync-code` modifier
   * centres them vertically to stay aligned with the active step. Defaults to
   * `"media"`, so existing (image) usages render identically.
   */
  variant?: "media" | "code";
  steps?: Step[];
};

export default function StickyStoryBlock({
  eyebrow,
  heading,
  headingLevel,
  lead,
  variant = "media",
  steps = [],
}: StickyStoryBlockProps) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const textRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    // Code variant: the panel is a short, centred code window, so pick the
    // step whose *text* sits nearest the viewport centre (where the panel is).
    // Measuring the text — not the padded box — keeps the first step from
    // going active long before its text reaches centre, while its large top
    // tail still keeps the sticky engaged so the panel is centred when it does.
    if (variant === "code") {
      const onScroll = () => {
        const mid = window.innerHeight / 2;
        let best = 0;
        let bestDist = Infinity;
        textRefs.current.forEach((node, i) => {
          if (!node) return;
          const rect = node.getBoundingClientRect();
          const dist = Math.abs((rect.top + rect.bottom) / 2 - mid);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        setActive(best);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }

    // Media variant (home): single centre line over the (image-filled) boxes.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(index)) setActive(index);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [steps.length, variant]);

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
        <div className={cn("sync", variant === "code" && "sync-code")}>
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
                <div
                  className="sync-step-text"
                  ref={(node) => {
                    textRefs.current[i] = node;
                  }}
                >
                  <span className="stepno">{step.stepno}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                {/* Inline media so each image sits directly under its own step
                    text in the stacked mobile layout. Hidden on desktop, where
                    the pinned panel cross-fades between images instead. */}
                <div className="sync-step-media">
                  <StepMedia step={step} active={active === i} />
                </div>
              </div>
            ))}
          </div>
          <div className="sync-pin">
            <div className="sync-panels">
              {steps.map((step, i) => (
                <div key={i} className={cn("sync-panel", active === i && "active")}>
                  <StepMedia step={step} active={active === i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
