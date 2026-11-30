import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { usePortfolioContent } from "@/lib/portfolioContent";

export default function ContactMe({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const { resume: { personal_info: { email, github, linkedin, phone } }, ui } = usePortfolioContent();
  const channels = [
    { label: "GitHub", href: github, Icon: FaGithub },
    { label: "LinkedIn", href: linkedin, Icon: FaLinkedin },
    { label: "WhatsApp", href: `https://wa.me/${phone.replace(/\D/g, "")}`, Icon: FaWhatsapp },
  ];
  return (
    <section className="contact-grid flex w-full flex-1 items-center">
      <div className="page-frame py-14 sm:py-20">
        <div className="contact-panel">
          <Heading className="section-heading">{ui.contact.title}</Heading>
          <a href={`mailto:${email}`} className="action-primary mt-6"><Mail size={18} />{ui.contact.subtitle}</a>
          <p className="mt-3 break-words font-lat text-sm">{email}</p>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-1 border-t border-border pt-3">
            {channels.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="text-action">
                <Icon aria-hidden="true" /> {label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
