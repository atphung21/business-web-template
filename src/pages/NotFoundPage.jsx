import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "../App.css";
import ContactModal from "../components/contact/ContactModal";
import { Nav } from "../components/nav/Nav";
import { SiteFooter } from "../components/footer/SiteFooter";
import { PageBackLink } from "../components/nav/PageBackLink";
import { business } from "../content/siteContent";
import { applyPageSeo, getDocumentSeo } from "../content/seo";


const NotFoundPage = () => {
  const consultRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    applyPageSeo(getDocumentSeo(pathname));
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
      <SiteFooter />
      <ContactModal ref={consultRef} />
    </div>
  );
};

export default NotFoundPage;
