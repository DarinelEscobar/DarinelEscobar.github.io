import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { usePortfolioContent } from "@/lib/portfolioContent";
import useReveal from "@/hooks/useReveal";

export default function ContactMe({ standalone = false }: { standalone?: boolean }) {
  const { resume: { personal_info: info }, ui } = usePortfolioContent();
  const sectionRef = useReveal();
  const Heading = standalone ? "h1" : "h2";
  const links = [
    { label: "GitHub", href: info.github, Icon: FaGithub },
    { label: "LinkedIn", href: info.linkedin, Icon: FaLinkedin },
    { label: "WhatsApp", href: "https://wa.me/" + info.phone.replace(/\D/g, ""), Icon: FaWhatsapp },
  ];

  return (
    <section ref={sectionRef} className={standalone ? "shell contact contact-page" : "shell contact"}>
      <Heading>{ui.contact.title}<span>.</span></Heading>
      <a className="contact-email" href={"mailto:" + info.email}>
        {info.email}<ArrowUpRight aria-hidden="true" />
      </a>
      <div className="social-links">
        {links.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
