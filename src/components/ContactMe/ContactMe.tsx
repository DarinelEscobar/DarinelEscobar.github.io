import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { usePortfolioContent } from "@/lib/portfolioContent";

export default function ContactMe({ standalone = false }: { standalone?: boolean }) {
  const { resume: { personal_info }, ui } = usePortfolioContent();
  const Heading = standalone ? "h1" : "h2";
  const links = [
    { label: "GitHub", href: personal_info.github, Icon: FaGithub },
    { label: "LinkedIn", href: personal_info.linkedin, Icon: FaLinkedin },
    { label: "WhatsApp", href: `https://wa.me/${personal_info.phone.replace(/\D/g, "")}`, Icon: FaWhatsapp },
  ];

  return (
    <section className={`shell contact ${standalone ? "contact-page" : ""}`}>
      <Heading>{ui.contact.title}<span>.</span></Heading>
      <a className="contact-email" href={`mailto:${personal_info.email}`}>
        {personal_info.email}<ArrowUpRight aria-hidden="true" />
      </a>
      <div className="social-links">
        {links.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" />{label}
          </a>
        ))}
      </div>
    </section>
  );
}
