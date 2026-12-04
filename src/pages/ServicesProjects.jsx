import { images } from "../data/content.js";
import { useLang } from "../i18n/LanguageContext.jsx";

const projectImages = [images.project1, images.project2];

export default function ServicesProjects() {
  const { t } = useLang();
  const p = t.page;

  return (
    <>
      <section
        className="page-hero"
        style={{ "--page-img": `url("${images.pageHero}")` }}
      >
        <div className="container">
          <h1>{p.title}</h1>
          <p>{p.text}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="kicker">{p.servicesKicker}</p>
          <h2 className="section__title">{p.servicesTitle}</h2>
          <p className="lead narrow-left">{p.intro}</p>
          <div className="grid grid--4 no-top">
            {p.services.map((s, i) => (
              <article className="card card--service" key={s.title}>
                <span className="card__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="card__icon">{s.icon}</span>
                <h3>{s.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <p className="kicker">{p.projectsKicker}</p>
          <h2 className="section__title">{p.projectsTitle}</h2>
          <div className="grid grid--2">
            {p.projects.map((pr, i) => (
              <article className="project" key={pr.title}>
                <div className="project__img">
                  <img src={projectImages[i]} alt={pr.title} />
                  <span className="project__figure">{pr.figure}</span>
                </div>
                <div className="project__body">
                  <p className="project__client">{pr.client}</p>
                  <h3>{pr.title}</h3>
                  <p>{pr.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
