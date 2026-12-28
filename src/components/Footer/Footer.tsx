import { ArrowUp } from "lucide-react";
import { usePortfolioContent } from "@/lib/portfolioContent";

export default function Footer() {
  const { resume: { personal_info }, ui } = usePortfolioContent();

  return (
    <footer className="shell site-footer">
      <p>© {new Date().getFullYear()} {personal_info.short_name}</p>
      <button type="button" onClick={() => {
        document.querySelector<HTMLElement>(".wordmark")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}>
        {ui.footer.topLabel} <ArrowUp size={16} aria-hidden="true" />
      </button>
    </footer>
  );
}
