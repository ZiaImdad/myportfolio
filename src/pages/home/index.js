import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowUpRight } from "react-icons/fi";
import { Reveal } from "../../components/Reveal";
import { Arrow, CTA, Eyebrow } from "../../components/Sections";
import { Z_PATH, X_TOP, X_BOTTOM } from "../../components/Logo";
import {
  meta,
  heroWords,
  services,
  work,
  process,
  aiCapabilities,
  industries,
  stack,
} from "../../content_option";

const reduceMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function RotatingWords({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="rotator">
      {words.map((w, n) => (
        <span
          key={w}
          className={`rotator__word ${n === i ? "is-active" : ""} ${
            n === (i - 1 + words.length) % words.length ? "is-leaving" : ""
          }`}
        >
          {w}
        </span>
      ))}
      {/* invisible sizer keeps the line width stable */}
      <span className="rotator__sizer" aria-hidden="true">
        {words.reduce((a, b) => (b.length > a.length ? b : a))}
      </span>
    </span>
  );
}

// The brand mark drawn on its own construction grid.
function HeroMark() {
  return (
    <svg className="hero-mark" viewBox="-70 -70 240 240" aria-hidden="true">
      <g className="hero-mark__guides">
        <circle cx="50" cy="50" r="68" pathLength="1" />
        <circle cx="50" cy="50" r="104" pathLength="1" />
        {[12, 26, 74, 88].map((y) => (
          <line key={`h${y}`} x1="-70" x2="170" y1={y} y2={y} pathLength="1" />
        ))}
        {[12, 88].map((x) => (
          <line key={`v${x}`} y1="-70" y2="170" x1={x} x2={x} pathLength="1" />
        ))}
        <line x1="-29" y1="134" x2="129" y2="-34" pathLength="1" />
        <line x1="-29" y1="-34" x2="129" y2="134" pathLength="1" />
      </g>
      <path className="hero-mark__x hero-mark__x--a" d={X_TOP} />
      <path className="hero-mark__x hero-mark__x--b" d={X_BOTTOM} />
      <path className="hero-mark__outline" d={Z_PATH} pathLength="1" />
      <path className="hero-mark__z" d={Z_PATH} />
    </svg>
  );
}

function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
        el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" ref={ref}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__spot" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--dark hero__in" style={{ "--d": "0.1s" }}>
            Software house · SaaS · AI · Web & Mobile
          </p>
          <h1 className="hero__title">
            <span className="sr-only">
              We engineer SaaS platforms, AI products, web applications and
              mobile apps that businesses depend on.
            </span>
            <span aria-hidden="true">
            <span className="line"><span className="hero__in" style={{ "--d": "0.2s" }}>We engineer</span></span>
            <span className="line"><span className="hero__in" style={{ "--d": "0.32s" }}><RotatingWords words={heroWords} /></span></span>
            <span className="line"><span className="hero__in" style={{ "--d": "0.44s" }}>that businesses</span></span>
            <span className="line"><span className="hero__in" style={{ "--d": "0.56s" }}>depend on.</span></span>
            </span>
          </h1>
          <p className="hero__lead hero__in" style={{ "--d": "0.7s" }}>
            Zorvexa Technologies designs, builds and scales digital products for
            companies in Canada and around the world, from first prototype to
            production.
          </p>
          <div className="hero__actions hero__in" style={{ "--d": "0.82s" }}>
            <Link to="/contact" className="btn btn--primary">
              Start a project <Arrow />
            </Link>
            <Link to="/work" className="btn btn--ghost">
              See our work
            </Link>
          </div>
        </div>
        <div className="hero__visual">
          <HeroMark />
        </div>
      </div>

      <div className="container hero__meta hero__in" style={{ "--d": "1.1s" }}>
        <div><strong>End-to-end</strong><span>Strategy, design, engineering & support</span></div>
        <div><strong>One accountable team</strong><span>Senior engineers from kickoff to launch</span></div>
        <div><strong>Global delivery</strong><span>Working across North American & European time zones</span></div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div className="marquee" aria-label="Technologies we work with">
      <div className="marquee__track">
        {items.map((t, i) => (
          <span key={i} className="marquee__item" aria-hidden={i >= stack.length}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Intro() {
  return (
    <section className="section intro">
      <div className="container intro__inner">
        <Reveal><Eyebrow>Who we are</Eyebrow></Reveal>
        <Reveal as="p" delay={0.08} className="intro__statement">
          We partner with founders, product teams and established businesses to
          turn complex requirements into <em>reliable software</em>, engineered
          for performance, security and growth from day one.
        </Reveal>
      </div>
    </section>
  );
}

function ServicesList() {
  return (
    <section className="section services-home">
      <div className="container">
        <div className="section-head">
          <Reveal><Eyebrow>What we do</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            Full-cycle engineering for products that need to work.
          </Reveal>
        </div>
        <ul className="svc-list">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 0.05} className="svc-row">
              <Link to={`/services#${s.id}`} className="svc-row__link">
                <span className="svc-row__num">0{i + 1}</span>
                <span className="svc-row__title">{s.title}</span>
                <span className="svc-row__text">{s.short}</span>
                <span className="svc-row__icon" aria-hidden="true">
                  <FiArrowUpRight />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SelectedWork() {
  const featured = work.filter((w) => w.featured);
  return (
    <section className="section work-home">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Reveal><Eyebrow>Selected work</Eyebrow></Reveal>
            <Reveal as="h2" delay={0.06} className="section-title">
              Products in the hands of real users.
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <Link to="/work" className="btn btn--outline">
              All projects <Arrow />
            </Link>
          </Reveal>
        </div>

        <div className="work-feature">
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className={`case case--${i}`}>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="case__link">
                <div className="case__media">
                  <img src={p.img} alt={`${p.title} screenshot`} loading="lazy" />
                </div>
                <div className="case__body">
                  <div className="case__tags">
                    <span>{p.category}</span>
                    <span>{p.sector}</span>
                  </div>
                  <h3 className="case__title">
                    {p.title} <FiArrowUpRight aria-hidden="true" />
                  </h3>
                  <p className="case__text">{p.summary}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AISection() {
  return (
    <section className="section ai">
      <div className="ai__lines" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} style={{ "--i": i }} />
        ))}
      </div>
      <div className="container ai__inner">
        <div className="ai__copy">
          <Reveal><Eyebrow tone="dark">AI solutions</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title section-title--light">
            AI that ships to production, not just demos.
          </Reveal>
          <Reveal as="p" delay={0.12} className="ai__lead">
            We find where AI creates measurable value in your business, then
            build it into the systems your team already uses: secure, monitored
            and grounded in your own data.
          </Reveal>
          <Reveal delay={0.18}>
            <Link to="/services#ai" className="btn btn--light">
              Explore AI services <Arrow />
            </Link>
          </Reveal>
        </div>
        <ol className="ai__list">
          {aiCapabilities.map((c, i) => (
            <Reveal as="li" key={c.title} delay={0.08 * i} className="ai__item">
              <span className="ai__num">0{i + 1}</span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section process">
      <div className="container">
        <div className="section-head">
          <Reveal><Eyebrow>How we work</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            A clear process, with progress you can see every week.
          </Reveal>
        </div>
        <ol className="process__steps">
          {process.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.12} className="step">
              <span className="step__bar" aria-hidden="true" />
              <span className="step__num">Step 0{i + 1}</span>
              <h3 className="step__title">{p.title}</h3>
              <p className="step__text">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="section industries">
      <div className="container industries__inner">
        <div>
          <Reveal><Eyebrow>Industries</Eyebrow></Reveal>
          <Reveal as="h2" delay={0.06} className="section-title">
            Built for regulated, high-trust and fast-moving sectors.
          </Reveal>
        </div>
        <ul className="industries__list">
          {industries.map((name, i) => (
            <Reveal as="li" key={name} delay={i * 0.04}>
              {name}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const Home = () => (
  <>
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
    </Helmet>
    <Hero />
    <Marquee />
    <Intro />
    <ServicesList />
    <SelectedWork />
    <AISection />
    <Process />
    <Industries />
    <CTA />
  </>
);
