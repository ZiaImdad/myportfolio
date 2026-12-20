import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { Logo } from "./Logo";
import { company, services } from "../content_option";

const socialLabels = { linkedin: "LinkedIn", github: "GitHub", x: "X" };

export default function Footer() {
  const socials = Object.entries(company.social).filter(([, url]) => url);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="dark" size={40} />
            <p>
              Software, AI and SaaS engineering for companies in Canada and
              around the world.
            </p>
          </div>

          <div className="footer__cols">
            <div>
              <h2 className="footer__head">Services</h2>
              <ul>
                {services.map((s) => (
                  <li key={s.id}>
                    <Link to={`/services#${s.id}`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="footer__head">Company</h2>
              <ul>
                <li><Link to="/work">Work</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="footer__head">Get in touch</h2>
              <ul>
                <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
                <li><a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a></li>
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {socialLabels[key]} <FiArrowUpRight aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <span>Serving clients in Canada and worldwide.</span>
        </div>
      </div>
    </footer>
  );
}
