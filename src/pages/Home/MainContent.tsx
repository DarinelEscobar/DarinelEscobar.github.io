import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import CurrentTime from "@/components/Header/CurrentTime";
import img from "@/assets/images/me.webp";
import { usePortfolioContent } from "@/lib/portfolioContent";

export default function MainContent() {
  const { resume: { personal_info }, ui: { home, locale } } = usePortfolioContent();

  function showProjects() {
    const heading = document.getElementById("featured");
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section className="shell profile">
      <div className="intro">
        <p className="profile-role">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.8">
            <path d="M12 0v24M0 12h24M6 1.6l12 20.8M1.6 6l20.8 12M1.6 18L22.4 6M6 22.4L18 1.6" />
          </svg>
          {personal_info.rol}
        </p>
        <h1>{personal_info.short_name}<span>.</span></h1>
        <p className="profile-summary">{home.intro}</p>
        <div className="profile-actions">
          <button type="button" onClick={showProjects} className="action-link">
            {home.viewProjects} <ArrowDown size={18} />
          </button>
          <Link className="action-link secondary" to="/Contact">
            {home.contact} <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
      <div className="portrait">
        <figure>
          <img src={img} width={200} height={300} alt={personal_info.short_name} />
          <figcaption>
            <MapPin size={15} strokeWidth={1.7} aria-hidden="true" /> {personal_info.location}
            <CurrentTime locale={locale.time} />
          </figcaption>
        </figure>
        <svg className="portrait-rays" viewBox="0 0 72 72" fill="currentColor" aria-hidden="true">
          <path d="M6 33Q10 17 18 4Q22 0 23 6L10 35Q7 39 6 33ZM22 43Q41 23 57 17Q62 17 59 22L25 47Q20 49 22 43ZM32 59Q55 55 68 57Q72 59 69 62L33 64Q29 63 32 59Z" />
        </svg>
        <svg className="portrait-arrow" viewBox="0 0 144 96" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 67C33 78 90 68 79 37C70 14 35 71 80 77C105 80 128 50 136 16M115 31Q132 17 137 12Q137 27 141 38" />
        </svg>
      </div>
    </section>
  );
}
