import React, { useState } from "react";
import * as emailjs from "emailjs-com";
import { Helmet } from "react-helmet-async";
import { FiMail, FiPhone, FiGlobe, FiLinkedin } from "react-icons/fi";
import { Reveal } from "../../components/Reveal";
import { Arrow, PageHero } from "../../components/Sections";
import { company, contactConfig, services, budgets, meta } from "../../content_option";

const emailJsReady = !["service_id", "template_id", "user_id"].includes(
  contactConfig.YOUR_SERVICE_ID
);

const empty = { name: "", email: "", company: "", service: "", budget: "", message: "" };

export const ContactUs = () => {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const body =
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "-"}\n` +
      `Service: ${form.service || "-"}\nBudget: ${form.budget || "-"}\n\n${form.message}`;

    if (!emailJsReady) {
      // No EmailJS keys yet: hand the enquiry to the visitor's email app.
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
        `Project enquiry from ${form.name}`
      )}&body=${encodeURIComponent(body)}`;
      setStatus({ state: "done", message: "Your email app should open with your message ready to send." });
      return;
    }

    setStatus({ state: "sending", message: "" });
    emailjs
      .send(
        contactConfig.YOUR_SERVICE_ID,
        contactConfig.YOUR_TEMPLATE_ID,
        {
          from_name: form.email,
          user_name: form.name,
          to_name: company.email,
          message: body,
        },
        contactConfig.YOUR_USER_ID
      )
      .then(
        () => {
          setForm(empty);
          setStatus({ state: "done", message: "Thank you. We’ll be in touch within one business day." });
        },
        () =>
          setStatus({
            state: "error",
            message: `Something went wrong. Please email us directly at ${company.email}.`,
          })
      );
  };

  return (
    <>
      <Helmet>
        <title>Contact | {meta.title}</title>
        <meta name="description" content="Start a project with Zorvexa Technologies." />
      </Helmet>

      <PageHero eyebrow="Contact" title="Let’s talk about what you’re building.">
        Share a few details and we’ll come back with next steps, usually within
        one business day.
      </PageHero>

      <section className="section">
        <div className="container contact">
          <Reveal as="aside" className="contact__info">
            <h2 className="mini-head">Reach us directly</h2>
            <ul className="contact__list">
              <li>
                <FiMail aria-hidden="true" />
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <FiPhone aria-hidden="true" />
                <a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a>
              </li>
              {company.social.linkedin && (
                <li>
                  <FiLinkedin aria-hidden="true" />
                  <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer">
                    Zia Imdad on LinkedIn
                  </a>
                </li>
              )}
              <li>
                <FiGlobe aria-hidden="true" />
                <span>Serving clients in Canada and worldwide</span>
              </li>
            </ul>
            <div className="contact__next">
              <h2 className="mini-head">What happens next</h2>
              <ol>
                <li>We review your message and reply within one business day.</li>
                <li>A 30-minute call to understand your goals and constraints.</li>
                <li>A written proposal with scope, timeline and cost.</li>
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="contact__formwrap">
            <form className="form" onSubmit={submit}>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" autoComplete="name" required value={form.name} onChange={update} />
                </div>
                <div className="field">
                  <label htmlFor="email">Work email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update} />
                </div>
              </div>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="company">Company <span>(optional)</span></label>
                  <input id="company" name="company" autoComplete="organization" value={form.company} onChange={update} />
                </div>
                <div className="field">
                  <label htmlFor="budget">Estimated budget</label>
                  <select id="budget" name="budget" value={form.budget} onChange={update}>
                    <option value="">Select a range</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>
              <fieldset className="field">
                <legend>What do you need?</legend>
                <div className="pills">
                  {services.map((s) => (
                    <label key={s.id} className={`pill ${form.service === s.title ? "is-active" : ""}`}>
                      <input
                        type="radio"
                        name="service"
                        value={s.title}
                        checked={form.service === s.title}
                        onChange={update}
                      />
                      {s.title}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="field">
                <label htmlFor="message">Tell us about your project</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  required
                  value={form.message}
                  onChange={update}
                  placeholder="Goals, timeline, anything we should know"
                />
              </div>
              <div className="form__foot">
                <button type="submit" className="btn btn--primary" disabled={status.state === "sending"}>
                  {status.state === "sending" ? "Sending…" : "Send enquiry"} <Arrow />
                </button>
                <p className={`form__status form__status--${status.state}`} role="status">
                  {status.message}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
};
