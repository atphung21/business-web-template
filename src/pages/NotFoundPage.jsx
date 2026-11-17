import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "../App.css";
import ContactModal from "../components/contact/ContactModal";
import { Nav } from "../components/nav/Nav";
import { PageBackLink } from "../components/nav/PageBackLink";
import { business } from "../content/siteContent";
import { applyPageSeo, SITE_NAME } from "../content/seo";

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer__inner">
      <p>
        &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
        {" · "}
        <Link to="/">Home</Link>
        {" · "}
        <Link to="/services">Services</Link>
        {" · "}
        <Link to="/clients">Clients</Link>
        {" · "}
        <Link to="/about">About</Link>
        {" · "}
        <Link to="/packages">Packages</Link>
        {" · "}
        <Link to="/faq">FAQ</Link>
        {" · "}
        <Link to="/blog">Blog</Link>
        {" · "}
        <Link to="/contact">Contact</Link>
        {" · "}
        <Link to="/blackjack">View a Custom Demo</Link>
        {" · "}
        <a href={business.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </p>
    </div>
  </footer>
);

const NotFoundPage = () => {
  const consultRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    applyPageSeo({
      title: `Page not found | ${SITE_NAME}`,
      description:
        "That page is not on the ATP Consulting Services site. Visit the homepage, services, or contact page.",
      path: pathname,
      robots: "noindex, follow",
    });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="landing-page blog-offer not-found-page">
      <Nav
        businessName={business.shortName}
        onConsultClick={() => consultRef.current?.open()}
      />
      <header className="blog-offer__hero">
        <div className="blog-offer__hero-inner">
          <PageBackLink />
          <p className="blog-offer__kicker">404</p>
          <h1>This page is not on the site.</h1>
          <p className="blog-offer__lead">
            The address does not match a page we publish. You can go back home,
            look through services, or start a conversation.
          </p>
          <div className="blog-offer__actions">
            <Link to="/" className="btn btn--primary">
              Back to Home
            </Link>
            <Link to="/services" className="btn btn--secondary">
              See All Services
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Contact
            </Link>
          </div>
        </div>
      </header>
      <Footer />
      <ContactModal ref={consultRef} />
    </div>
  );
};

export default NotFoundPage;
