"use client";

import { useRouter } from "next/navigation";

/**
 * Fixed "Back" control on articles (desktop only — hidden on mobile via CSS).
 * Returns to wherever the reader came from (e.g. the article carousel or the
 * blog list) via history; falls back to /blog on a direct landing.
 */
export function ArticleBack() {
  const router = useRouter();

  function goBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/blog");
    }
  }

  return (
    <div className="art-back-bar">
      <button type="button" className="art-back" onClick={goBack}>
        <span aria-hidden="true">←</span>
        Back
      </button>
    </div>
  );
}
