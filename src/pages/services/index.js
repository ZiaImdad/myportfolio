import React from "react";
import { Helmet } from "react-helmet-async";
import { Reveal } from "../../components/Reveal";
import { CTA, Eyebrow, PageHero } from "../../components/Sections";
import { services, engagement, meta } from "../../content_option";

export const Services = () => (
  <>
    <Helmet>
      <title>Services | {meta.title}</title>
      <meta
        name="description"
        content="SaaS development, AI solutions, web and mobile apps, cloud engineering and product design by Zorvexa Technologies."
      />
    </Helmet>

    <PageHero eyebrow="Services" title="Everything it takes to ship and scale a digital product.">
      Strategy, design, engineering and cloud, under one roof and one
      accountable team.
    </PageHero>

    <section className="section">
      <div className="container svc-detail">
        {services.map((s, i) => (
          <article key={s.id} id={s.id} className="svc-block">
            <Reveal className="svc-block__head">
              <span className="svc-block__num">0{i + 1}</span>
              <h2 className="svc-block__title">{s.title}</h2>
            </Reveal>
            <Reveal delay={0.08} className="svc-block__body">
              <p className="svc-block__lead">{s.body}</p>
              <div className="svc-block__cols">
                <div>
                  <h3 className="mini-head">What we deliver</h3>
                  <ul className="check-list">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mini-head">Typical stack</h3>
                  <ul className="chips">
                    {s.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>

    <section className="section section--paper">
      <div className="container">
        <div className="section-head">
          <Reveal><Eyebrow>Ways to work together</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            Engagement models that fit where you are.
          </Reveal>
        </div>
        <div className="cards-3">
          {engagement.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08} className="card">
              <span className="card__num">0{i + 1}</span>
              <h3 className="card__title">{e.title}</h3>
              <p className="card__text">{e.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <CTA />
  </>
);
