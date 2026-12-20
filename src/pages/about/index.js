import React from "react";
import { Helmet } from "react-helmet-async";
import { Reveal } from "../../components/Reveal";
import { Mark } from "../../components/Logo";
import { CTA, Eyebrow, PageHero } from "../../components/Sections";
import { FiLinkedin } from "react-icons/fi";
import { principles, process, meta, stack, team } from "../../content_option";

export const About = () => (
  <>
    <Helmet>
      <title>About | {meta.title}</title>
      <meta
        name="description"
        content="Zorvexa Technologies is a software house building SaaS, AI, web and mobile products for clients in Canada and worldwide."
      />
    </Helmet>

    <PageHero eyebrow="About Zorvexa" title="An engineering partner, not just a vendor.">
      We exist to help ambitious organisations build software they can depend
      on, and to make the process of building it clear, collaborative and
      predictable.
    </PageHero>

    <section className="section">
      <div className="container about-story">
        <Reveal className="about-story__mark" aria-hidden="true">
          <Mark size={220} z="#101B35" x="#2563EB" />
        </Reveal>
        <div className="about-story__text">
          <Reveal><Eyebrow>Our story</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            Built by engineers who have shipped products used by real communities.
          </Reveal>
          <Reveal as="p" delay={0.12}>
            Zorvexa Technologies grew out of years of hands-on product work:
            community apps on the App Store and Google Play, secure web portals
            for health and public-sector organisations, booking platforms and
            SaaS tools that teams use every day.
          </Reveal>
          <Reveal as="p" delay={0.16}>
            Today we bring that experience to companies in Canada and around the
            world, combining modern web and mobile engineering with applied AI
            and cloud expertise.
          </Reveal>
          <Reveal as="p" delay={0.2}>
            The name says what we care about: the Z is structure and precision;
            the X is the point where ideas, people and technology connect.
          </Reveal>
        </div>
      </div>
    </section>

    <section className="section section--paper" id="leadership">
      <div className="container">
        <div className="section-head">
          <Reveal><Eyebrow>Leadership</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            The people accountable for your project.
          </Reveal>
        </div>
        <div className="team">
          {team.map((m, i) => (
            <Reveal as="article" key={m.name} delay={i * 0.1} className="member">
              <div className="member__photo">
                <img src={m.photo} alt={`${m.name}, ${m.role}`} loading="lazy" />
              </div>
              <div className="member__body">
                <p className="member__role">{m.role}</p>
                <h3 className="member__name">{m.name}</h3>
                <p className="member__bio">{m.bio}</p>
                {m.linkedin && (
                  <a
                    className="member__link"
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiLinkedin aria-hidden="true" /> Connect on LinkedIn
                    <span className="sr-only"> with {m.name}</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <Reveal><Eyebrow>What you can expect</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            Principles we hold ourselves to on every project.
          </Reveal>
        </div>
        <div className="cards-4">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="card">
              <span className="card__num">0{i + 1}</span>
              <h3 className="card__title">{p.title}</h3>
              <p className="card__text">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section section--paper">
      <div className="container about-split">
        <div>
          <Reveal><Eyebrow>How we deliver</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            Four stages, one accountable team.
          </Reveal>
        </div>
        <ol className="about-steps">
          {process.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06}>
              <span className="about-steps__num">0{i + 1}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>

    <section className="section">
      <div className="container about-split">
        <div>
          <Reveal><Eyebrow>Technology</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            Proven tools, chosen for the job.
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <ul className="chips chips--lg">
            {stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>

    <CTA />
  </>
);
