import { contactLinks, profile } from "../data/profile";
import { externalUrls } from "../data/config";
import { useI18n } from "../i18n";
import { ContactForm } from "./ContactForm";
import { ExternalLink } from "./ExternalLink";

const directContactLabels = new Set(["Email", "Phone", "WhatsApp", "Telegram"]);

export function Contact() {
  const { t } = useI18n();
  const labels: Record<string, string> = {
    Email: t.contactLinks.email,
    Phone: t.contactLinks.phone,
    Telegram: t.contactLinks.telegram,
    WhatsApp: t.contactLinks.whatsapp,
    GitHub: t.contactLinks.github,
    Upwork: t.contactLinks.upwork,
    LinkedIn: t.contactLinks.linkedin,
    Fiverr: t.contactLinks.fiverr,
  };

  const directLinks = contactLinks.filter((link) =>
    directContactLabels.has(link.label),
  );
  const professionalLinks = contactLinks.filter(
    (link) => !directContactLabels.has(link.label),
  );

  const renderContactLink = (link: (typeof contactLinks)[number]) => (
    <a
      className="contact-link"
      key={link.label}
      href={link.href}
      target={link.isExternal ? "_blank" : undefined}
      rel={link.isExternal ? "noopener noreferrer" : undefined}
      aria-label={
        link.label === "Email"
          ? t.contactLinks.ariaEmail(profile.name, link.detail)
          : link.label === "Phone"
            ? t.contactLinks.ariaPhone(profile.name, link.detail)
            : t.contactLinks.ariaProfile(profile.name, link.label)
      }
    >
      <span className="contact-link__icon" aria-hidden="true">
        {link.icon}
      </span>
      <span>
        <strong>{labels[link.label] ?? link.label}</strong>
        <small>
          {link.detail === "Freelancer Profile"
            ? t.contactLinks.freelancerProfile
            : link.detail}
        </small>
      </span>
    </a>
  );

  return (
    <section
      className="section contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-intro">
            <div className="contact-intro__copy">
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <h2 id="contact-title">{t.contact.title}</h2>
              <p className="contact-intro__description">{t.contact.description}</p>
            </div>
            <div className="contact-actions">
              <ExternalLink
                className="button button--primary contact-booking"
                href={externalUrls.calendly}
                ariaLabel={t.contact.calendlyLabel}
              >
                {t.common.bookCall}
                <span className="contact-booking__arrow" aria-hidden="true">↗</span>
              </ExternalLink>
            </div>
          </div>

          <div className="contact-body">
            <div className="contact-stack">
              <div
                className="contact-link-group"
                aria-labelledby="direct-contact-title"
              >
                <p className="contact-link-group__label" id="direct-contact-title">
                  {t.contactLinks.directContact}
                </p>
                <div className="contact-links contact-links--direct">
                  {directLinks.map(renderContactLink)}
                </div>
              </div>

              <div
                className="contact-link-group"
                aria-labelledby="professional-profiles-title"
              >
                <p
                  className="contact-link-group__label"
                  id="professional-profiles-title"
                >
                  {t.contactLinks.professionalProfiles}
                </p>
                <div className="contact-links contact-links--profiles">
                  {professionalLinks.map(renderContactLink)}
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
