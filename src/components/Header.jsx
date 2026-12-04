import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { company } from "../data/content.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import WhatsAppIcon from "./WhatsAppIcon.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLang();
  const close = () => setOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <span>{t.address}</span>
          <span className="topbar__right">
            <a
              href={`https://wa.me/${company.phones[0].replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-link"
            >
              <WhatsAppIcon /> {company.phones[0]}
            </a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </span>
        </div>
      </div>

      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="brand" onClick={close}>
            <img
              src={logo}
              alt={`${company.name} logo`}
              className="brand__logo"
            />
            <span className="brand__name">{company.name}</span>
          </Link>

          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav ${open ? "nav--open" : ""}`}>
            <NavLink to="/" end onClick={close}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/services" onClick={close}>
              {t.nav.services}
            </NavLink>

            <div className="lang" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === "fr" ? "is-active" : ""}
                onClick={() => setLang("fr")}
              >
                FR
              </button>
              <button
                type="button"
                className={lang === "en" ? "is-active" : ""}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>

            <a href="#contact" className="btn btn--small" onClick={close}>
              {t.nav.contact}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
