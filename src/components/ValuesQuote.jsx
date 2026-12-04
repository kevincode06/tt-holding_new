import { images } from "../data/content.js";
import { useLang } from "../i18n/LanguageContext.jsx";

export default function ValuesQuote() {
  const { t } = useLang();

  return (
    <>
      <section className="section">
        <div className="container">
          <p className="kicker center">{t.values.kicker}</p>
          <h2 className="section__title center">{t.values.title}</h2>
          <div className="grid grid--3">
            {t.values.items.map((v) => (
              <article className="card" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="quote"
        style={{ "--quote-img": `url("${images.quote}")` }}
      >
        <div className="container narrow center">
          <blockquote>« {t.founder.quote} »</blockquote>
          <p className="quote__author">
            {t.founder.name} — {t.founder.role}
          </p>
        </div>
      </section>
    </>
  );
}
