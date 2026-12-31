import { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";
import { useUiCopy } from "@/lib/portfolioContent";

export default function CopyProjectLink() {
  const { projects } = useUiCopy();
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const field = useRef<HTMLInputElement>(null);
  const url = window.location.href;

  useEffect(() => {
    if (status === "manual") field.current?.select();
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  if (status === "manual") {
    return (
      <input
        ref={field}
        aria-label={projects.copyLink}
        className="min-w-0 flex-1 bg-transparent text-base"
        value={url}
        readOnly
        onFocus={event => event.currentTarget.select()}
        onBlur={() => setStatus("idle")}
      />
    );
  }

  const Icon = status === "copied" ? Check : Link2;
  return (
    <button type="button" className="copy-project-link" onClick={copy}>
      <Icon size={18} aria-hidden="true" />
      <span role="status">{status === "copied" ? projects.linkCopied : projects.copyLink}</span>
    </button>
  );
}
