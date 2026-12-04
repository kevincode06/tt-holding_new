import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { company, heroSlides } from "../data/content.js";
import { useLang } from "../i18n/LanguageContext.jsx";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const { t } = useLang();

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((c) => (c + 1) % heroSlides.length),
      5000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero">
      <div className="hero__slides">
        {heroSlides.map((src, i) => (
          <div
            key={i}
            className={`hero__slide ${i === current ? "is-active" : ""}`}
            style={{ backgroundImage: `url("${src}")` }}
          />
        ))}
      </div>
      <div className="hero__overlay" />

      <div className="container hero__content">
        <p className="eyebrow">{t.hero.eyebrow}</p>
        <h1>{company.name}</h1>
        <p className="hero__slogan">{company.slogan}</p>
        <p className="hero__text">{t.hero.text}</p>
        <div className="hero__actions">
          <Link to="/services" className="btn">
            {t.hero.services}
          </Link>
          <a href="#contact" className="btn btn--ghost">
            {t.hero.contact}
          </a>
        </div>
      </div>

      <div className="hero__dots">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Image ${i + 1}`}
            className={i === current ? "is-active" : ""}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
}
