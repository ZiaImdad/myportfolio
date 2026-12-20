import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Reveal } from "./Reveal";
import { company } from "../content_option";

export function Arrow() {
  return <FiArrowRight className="btn__arrow" aria-hidden="true" />;
}

export function Eyebrow({ children, tone }) {
  return <p className={`eyebrow ${tone === "dark" ? "eyebrow--dark" : ""}`}>{children}</p>;
}

// Dark page intro used by inner pages.
export function PageHero({ eyebrow, title, children }) {
  return (
    <section className="page-hero">
      <div className="page-hero__grid" aria-hidden="true" />
      <div className="container page-hero__inner">
        <Reveal>
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal as="h1" delay={0.08} className="page-hero__title">
          {title}
        </Reveal>
        {children && (
          <Reveal as="p" delay={0.16} className="page-hero__lead">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <Reveal as="h2" className="cta__title">
          Have a product in mind?
          <br />
          <span>Let’s build it properly.</span>
        </Reveal>
        <Reveal delay={0.1} className="cta__side">
          <p>
            Tell us what you’re planning. We’ll reply within one business day
            with next steps and an honest view of scope, timeline and cost.
          </p>
          <div className="cta__actions">
            <Link to="/contact" className="btn btn--primary">
              Start a project <Arrow />
            </Link>
            <a href={`mailto:${company.email}`} className="link-underline">
              {company.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
