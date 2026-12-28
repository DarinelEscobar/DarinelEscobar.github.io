import { ArrowDown } from "lucide-react";

interface ScrollIndicatorProps {
  onClick: () => void;
  text: string;
}

function ScrollIndicator({ onClick, text }: ScrollIndicatorProps) {
  return (
    <button
      type="button"
      aria-label={text}
      title={text}
      onClick={onClick}
      className="fixed bottom-4 right-4 z-40 hidden h-11 w-11 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)] sm:grid"
    >
      <ArrowDown aria-hidden="true" size={20} />
    </button>
  );
}

export default ScrollIndicator;
