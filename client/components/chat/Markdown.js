"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { CodeBlock } from "./CodeBlock";

const components = {
  code({ inline, className, children, ...props }) {
    if (inline) {
      return (
        <code
          className="rounded bg-white/10 px-1.5 py-0.5 text-[0.85em] font-mono text-blue-200"
          {...props}
        >
          {children}
        </code>
      );
    }
    const lang = /language-(\w+)/.exec(className || "")?.[1];
    return <CodeBlock language={lang}>{String(children).replace(/\n$/, "")}</CodeBlock>;
  },
  a: (props) => (
    <a
      {...props}
      target="_blank"
      rel="noreferrer"
      className="text-blue-400 underline-offset-2 hover:underline"
    />
  ),
  table: (props) => (
    <div className="my-3 overflow-x-auto rounded-lg border border-white/10">
      <table className="min-w-full text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-white/10 bg-white/5 px-3 py-2 text-left font-semibold"
      {...props}
    />
  ),
  td: (props) => <td className="border-b border-white/5 px-3 py-2" {...props} />,
  ul: (props) => <ul className="my-2 list-disc space-y-1 pl-5" {...props} />,
  ol: (props) => <ol className="my-2 list-decimal space-y-1 pl-5" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-3 border-l-2 border-blue-400/50 bg-white/5 px-3 py-2 italic text-gray-300"
      {...props}
    />
  ),
  h1: (props) => <h1 className="mb-2 mt-3 text-xl font-semibold" {...props} />,
  h2: (props) => <h2 className="mb-2 mt-3 text-lg font-semibold" {...props} />,
  h3: (props) => <h3 className="mb-1 mt-2 text-base font-semibold" {...props} />,
  p: (props) => <p className="my-2 leading-relaxed" {...props} />,
};

export function Markdown({ children }) {
  return (
    <div className="text-[15px] text-gray-100">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={components}
      >
        {children || ""}
      </ReactMarkdown>
    </div>
  );
}