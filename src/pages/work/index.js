import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { FiArrowUpRight } from "react-icons/fi";
import { Reveal } from "../../components/Reveal";
import { CTA, PageHero } from "../../components/Sections";
import { work, meta } from "../../content_option";

const filters = ["All", ...Array.from(new Set(work.map((w) => w.category)))];

export const Work = () => {
  const [active, setActive] = useState("All");
  const list = active === "All" ? work : work.filter((w) => w.category === active);

  return (
    <>
      <Helmet>
        <title>Work | {meta.title}</title>
        <meta
          name="description"
          content="Web platforms, mobile apps and SaaS products built by Zorvexa Technologies."
        />
      </Helmet>

      <PageHero eyebrow="Our work" title="Software that communities and companies rely on every day.">
        A selection of web platforms, mobile apps and SaaS products we have
        designed and engineered.
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter ${active === f ? "is-active" : ""}`}
                aria-pressed={active === f}
                onClick={() => setActive(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="work-grid" key={active}>
            {list.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.08} className="case">
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="case__link">
                  <div className="case__media">
                    <img src={p.img} alt={`${p.title} screenshot`} loading="lazy" />
                  </div>
                  <div className="case__body">
                    <div className="case__tags">
                      <span>{p.category}</span>
                      <span>{p.sector}</span>
                    </div>
                    <h2 className="case__title">
                      {p.title} <FiArrowUpRight aria-hidden="true" />
                    </h2>
                    <p className="case__text">{p.summary}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
};
