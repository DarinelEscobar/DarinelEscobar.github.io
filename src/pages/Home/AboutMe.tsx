import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useUiCopy } from "@/lib/portfolioContent";

export default function AboutMe() {
  const { home: { about } } = useUiCopy();
  return (
    <div className="section-band w-full">
      <div className="page-frame grid gap-7 py-12 md:grid-cols-2 md:items-center md:gap-20 md:py-20">
        <h2 className="section-heading max-w-md">{about.title}</h2>
        <div className="max-w-xl">
          <p className="font-lat text-lg leading-relaxed">{about.note}</p>
          <Link className="text-action mt-4" to="?case=FREX+Club" state={{ openedCase: true }}>
            {about.readCase} <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}
