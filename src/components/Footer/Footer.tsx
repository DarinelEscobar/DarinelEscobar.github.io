import { ArrowUp } from "lucide-react";
import { usePortfolioContent } from "@/lib/portfolioContent";

export default function Footer() {
  const { resume: { personal_info: { short_name, rol } }, ui } = usePortfolioContent();
  function backToTop() {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  }
  return (
    <footer className="border-t border-border bg-whi text-dar">
      <div className="page-frame flex flex-wrap items-center justify-between gap-3 py-5">
        <div><p className="font-cor text-2xl font-semibold">{short_name}</p><p className="font-lat text-sm">{rol} · © {new Date().getFullYear()}</p></div>
        <button type="button" onClick={backToTop} className="text-action">{ui.footer.ascendLabel}<ArrowUp size={16} /></button>
      </div>
    </footer>
  );
}
