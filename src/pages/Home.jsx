import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider.jsx";
import ValuesQuote from "../components/ValuesQuote.jsx";
import { images } from "../data/content.js";
import { useLang } from "../i18n/LanguageContext.jsx";

export default function Home() {
  const { t } = useLang();

  return (
    <>
      <HeroSlider />

      <section className="strip">
        <div className="container strip__grid">
          {t.disciplines.map((d) => (
            <article className="strip__item" key={d.title}>
              <span className="strip__icon">{d.icon}</span>
              <div>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div className="about__media">
            <img src={images.about} alt={t.about.alt} />
            <div className="about__badge">
              <strong>67+</strong>
              <span>{t.about.badge}</span>
            </div>
          </div>
          <div>
            <p className="kicker">{t.about.kicker}</p>
            <h2 className="section__title">{t.about.title}</h2>
            <p className="lead">{t.about.vision}</p>
            {t.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <Link to="/services" className="btn">
              {t.about.cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <p className="kicker center">{t.preview.kicker}</p>
          <h2 className="section__title center">{t.preview.title}</h2>
          <div className="grid grid--4">
            {t.page.services.slice(0, 4).map((s, i) => (
              <article className="card card--service" key={s.title}>
                <span className="card__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="card__icon">{s.icon}</span>
                <h3>{s.title}</h3>
              </article>
            ))}
          </div>
          <div className="center mt">
            <Link to="/services" className="btn">
              {t.preview.cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="counters">
        <div className="container counters__grid">
          {t.stats.map((s) => (
            <div className="counter" key={s.label}>
              <span className="counter__value">
                {s.value}
                {s.suffix && <small>{s.suffix}</small>}
              </span>
              <span className="counter__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <ValuesQuote />
    </>
  );
}
