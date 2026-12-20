import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Logo } from "./Logo";
import { company } from "../content_option";

const links = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className={`header ${scrolled ? "header--solid" : ""} ${open ? "header--open" : ""}`}>
      <div className="container header__bar">
        <Link to="/" className="header__brand" aria-label={`${company.name} home`}>
          <Logo tone="dark" size={34} />
        </Link>

        <nav className="header__nav" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="header__link">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="btn btn--primary btn--sm header__cta">
          Start a project
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>

      {/* Drawer lives outside <header>: the header's backdrop-filter would otherwise
          become its containing block and squash it to the header's height. */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      >
        <nav className="container mobile-menu__nav" aria-label="Mobile">
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              className="mobile-menu__link"
              style={{ "--i": i }}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-menu__num">0{i + 1}</span>
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn--primary mobile-menu__cta" onClick={() => setOpen(false)}>
            Start a project
          </Link>
          <a className="mobile-menu__mail" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <a className="mobile-menu__mail" href={`tel:${company.phone.replace(/\s/g, "")}`}>
            {company.phone}
          </a>
        </nav>
      </div>
    </>
  );
}
