import { ArrowDownRight } from "lucide-react";
import portrait from "@/assets/images/me.webp";
import { usePortfolioContent } from "@/lib/portfolioContent";

export default function MainContent({ onViewProjects }: { onViewProjects: () => void }) {
  const { resume: { personal_info: { short_name, rol } }, ui } = usePortfolioContent();

  return (
    <div className="page-frame hero-layout">
      <div className="hero-copy">
        <h1 className="hero-name">{short_name}</h1>
        <p className="mt-3 font-lat text-xl sm:text-2xl">{rol}</p>
        <button className="action-primary mt-7" type="button" onClick={onViewProjects}>
          {ui.home.viewProjects} <ArrowDownRight size={19} />
        </button>
      </div>
      <figure className="portrait-frame">
        <img src={portrait} alt={short_name} width={200} height={300} />
      </figure>
    </div>
  );
}
