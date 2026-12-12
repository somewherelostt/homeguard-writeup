import { useEffect, useRef, useState, type ReactNode } from "react";

export function CodeBlock({ code, children }: { code: string; children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-card">
      <button type="button" className="code-copy" onClick={copy} aria-live="polite">
        {copied ? "Copied" : "Copy"}
      </button>
      <pre tabIndex={0}>{children}</pre>
    </div>
  );
}
