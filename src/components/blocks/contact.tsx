"use client";

import { useState } from "react";
import { Reveal } from "./reveal";

type InfoItem = { label?: string; value?: string; href?: string };
type InfoGroup = { title?: string; items?: InfoItem[] };

export type ContactBlockProps = {
  heading?: string;
  lead?: string;
  projectTypes?: string[];
  volumes?: string[];
  submitLabel?: string;
  promise?: string;
  successTitle?: string;
  successBody?: string;
  infoGroups?: InfoGroup[];
};

export default function ContactBlock({
  heading,
  lead,
  projectTypes = [],
  volumes = [],
  submitLabel = "Send",
  promise,
  successTitle = "Sent.",
  successBody,
  infoGroups = [],
}: ContactBlockProps) {
  const [sent, setSent] = useState(false);

  return (
    <section className="contact-section">
      <div className="container contact-grid">
        <div>
          <Reveal as="h1" className="t-1">
            {heading}
          </Reveal>
          {lead ? (
            <p className="lead" style={{ margin: "16px 0 36px" }}>
              {lead}
            </p>
          ) : null}

          {sent ? (
            <div className="form-ok" role="status">
              <b>{successTitle}</b>
              <p className="muted small">{successBody}</p>
            </div>
          ) : (
            <form
              className="cform"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="row2">
                <div className="field">
                  <label htmlFor="cf-name">Name</label>
                  <input id="cf-name" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="cf-email">Work email</label>
                  <input id="cf-email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div className="row2">
                <div className="field">
                  <label htmlFor="cf-type">Project type</label>
                  <select id="cf-type">
                    {projectTypes.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="cf-volume">Monthly volume</label>
                  <select id="cf-volume">
                    {volumes.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="cf-msg">What are you building?</label>
                <textarea id="cf-msg" rows={5} placeholder="Two sentences is plenty." />
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                <button className="btn btn-primary" type="submit">
                  {submitLabel}
                </button>
                {promise ? (
                  <span className="promise">
                    <span className="dot" />
                    {promise}
                  </span>
                ) : null}
              </div>
            </form>
          )}
        </div>

        <aside className="cinfo">
          {infoGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              {(group.items || []).map((item, i) => (
                <p key={i}>
                  {item.label ? `${item.label} — ` : ""}
                  {item.href ? <a href={item.href}>{item.value}</a> : item.value}
                </p>
              ))}
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
