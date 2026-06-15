import {
  PortableText,
  type PortableTextComponents,
  type PortableTextBlock,
} from "@portabletext/react";
import { CodeWindow } from "@/components/blocks/_ui";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    normal: ({ children }) => <p>{children}</p>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    code: ({ children }) => <code>{children}</code>,
    link: ({ children, value }) => {
      const href = (value as { href?: string })?.href ?? "#";
      const newTab = (value as { openInNewTab?: boolean })?.openInNewTab;
      return (
        <a href={href} {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
  types: {
    codeBlock: ({ value }) => {
      const v = value as { filename?: string; language?: string; code?: string };
      return <CodeWindow filename={v.filename || v.language || "code"} badge={v.language} code={v.code} />;
    },
  },
};

export function ProseRenderer({ value }: { value?: PortableTextBlock[] }) {
  if (!value?.length) return null;
  return (
    <div className="prose">
      <PortableText value={value} components={components} />
    </div>
  );
}
