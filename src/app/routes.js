import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Home } from "../pages/home";
import { Services } from "../pages/services";
import { Work } from "../pages/work";
import { About } from "../pages/about";
import { ContactUs } from "../pages/contact";

export default function AppRoutes() {
  const location = useLocation();
  return (
    // Keyed on the path so each page plays its entrance animation.
    <main id="main" key={location.pathname} className="page">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/portfolio" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </main>
  );
}
