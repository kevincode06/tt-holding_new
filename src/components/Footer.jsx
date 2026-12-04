import { Link } from "react-router-dom";
import { company } from "../data/content.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import WhatsAppIcon from "./WhatsAppIcon.jsx";

export default function Footer() {
  const { t } = useLang();

  return (
    <>
      <section className="cta">
        <div className="container cta__inner">
          <h2>{t.footer.ctaTitle}</h2>
          <a href={`mailto:${company.email}`} className="btn btn--dark">
            {t.footer.ctaButton}
          </a>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="container footer__grid">
          <div>
            <h3 className="footer__brand">{company.name}</h3>
            <p className="footer__slogan">{company.slogan}</p>
            <p>{t.footer.desc}</p>
          </div>

          <div>
            <h4>{t.footer.navTitle}</h4>
            <ul className="footer__list">
              <li>
                <Link to="/">{t.nav.home}</Link>
              </li>
              <li>
                <Link to="/services">{t.nav.services}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.contactTitle}</h4>
            <ul className="footer__list">
              <li>{t.address}</li>
              {company.phones.map((p) => (
                <li key={p}>
                  <a
                    href={`https://wa.me/${p.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wa-link"
                  >
                    <WhatsAppIcon /> {p}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          © {new Date().getFullYear()} {company.name}. {t.footer.rights}
        </div>
      </footer>
    </>
  );
}
