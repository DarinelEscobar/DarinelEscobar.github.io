import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { usePortfolioContent } from "@/lib/portfolioContent";
import useReveal from "@/hooks/useReveal";

export default function ContactMe({ standalone = false }: { standalone?: boolean }) {
  const { resume: { personal_info: info }, ui } = usePortfolioContent();
  const sectionRef = useReveal();
  const Heading = standalone ? "h1" : "h2";
  const links = [
    { label: info.email, href: "mailto:" + info.email, Icon: Mail },
    { label: "GitHub", href: info.github, Icon: FaGithub },
    { label: "LinkedIn", href: info.linkedin, Icon: FaLinkedin },
    { label: "WhatsApp", href: "https://wa.me/" + info.phone.replace(/\D/g, ""), Icon: FaWhatsapp },
  ];

  return (
    <section ref={sectionRef} className={standalone ? "shell contact contact-page" : "shell contact"}>
      <Heading>{ui.contact.title}<span>.</span></Heading>
      <ul className="contact-list">
        {links.map(({ label, href, Icon }) => (
          <li key={label}>
            <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
              <Icon size={21} aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight size={21} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
