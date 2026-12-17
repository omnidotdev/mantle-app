import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import cn from "@/lib/utils";

import type { Components, Options } from "react-markdown";

// A lone "~" (as in "~15 days") stays text instead of striking through
const REMARK_PLUGINS: Options["remarkPlugins"] = [
  [remarkGfm, { singleTilde: false }],
];

/**
 * The elements an agreement may render. Anything else (tables, images) is
 * unwrapped to its text. Raw HTML is never rendered
 */
const ALLOWED_ELEMENTS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "br",
  "hr",
  "blockquote",
  "strong",
  "em",
  "del",
  "code",
  "pre",
  "ul",
  "ol",
  "li",
  "a",
];

const COMPONENTS: Components = {
  h1: ({ children }) => (
    <h3 className="mt-6 text-lg font-semibold text-foreground first:mt-0">
      {children}
    </h3>
  ),
  h2: ({ children }) => (
    <h4 className="mt-6 text-base font-semibold text-foreground first:mt-0">
      {children}
    </h4>
  ),
  h3: ({ children }) => (
    <h5 className="mt-5 text-sm font-semibold text-foreground first:mt-0">
      {children}
    </h5>
  ),
  h4: ({ children }) => (
    <h6 className="mt-4 text-sm font-medium text-foreground first:mt-0">
      {children}
    </h6>
  ),
  h5: ({ children }) => (
    <h6 className="mt-4 text-sm font-medium text-foreground first:mt-0">
      {children}
    </h6>
  ),
  h6: ({ children }) => (
    <h6 className="mt-4 text-sm font-medium text-muted-foreground first:mt-0">
      {children}
    </h6>
  ),
  p: ({ children }) => <p className="mt-3 first:mt-0">{children}</p>,
  hr: () => <hr className="my-5 border-border" />,
  blockquote: ({ children }) => (
    <blockquote className="mt-3 border-l-2 border-border pl-4 text-muted-foreground first:mt-0">
      {children}
    </blockquote>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  code: ({ children }) => (
    <code className="rounded-sm bg-card px-1 py-0.5 font-mono text-xs break-all">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="mt-3 overflow-x-auto rounded-md bg-card p-3 text-xs whitespace-pre first:mt-0">
      {children}
    </pre>
  ),
  ul: ({ children }) => (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 first:mt-0">{children}</ul>
  ),
  ol: ({ children, start }) => (
    <ol start={start} className="mt-3 list-decimal space-y-1.5 pl-5 first:mt-0">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-primary-600 underline underline-offset-2 dark:text-primary-300"
    >
      {children}
    </a>
  ),
};

/**
 * A partner agreement (markdown) rendered as readable text: headings,
 * paragraphs, emphasis, lists, inline code, and links (opened in a new tab).
 * Raw HTML in the agreement is shown as text, never rendered
 */
const AgreementText = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => (
  <div
    className={cn(
      "max-h-96 overflow-auto rounded-lg bg-muted p-4 sm:p-5",
      className,
    )}
  >
    <div className="max-w-prose text-sm leading-relaxed break-words text-foreground">
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        allowedElements={ALLOWED_ELEMENTS}
        unwrapDisallowed
        components={COMPONENTS}
      >
        {text}
      </ReactMarkdown>
    </div>
  </div>
);

export default memo(AgreementText);
