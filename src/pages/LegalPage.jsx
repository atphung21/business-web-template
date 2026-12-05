import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "../App.css";
import "../components/contact/contact.css";
import ContactModal from "../components/contact/ContactModal";
import { SiteFooter } from "../components/footer/SiteFooter";
import { Nav } from "../components/nav/Nav";
import { PageBackLink } from "../components/nav/PageBackLink";
import { legalPages } from "../content/legal";
import { business } from "../content/siteContent";
import { applyPageSeo, businessJsonLd, getDocumentSeo } from "../content/seo";

const RichText = ({ value }) => {
  const parts = Array.isArray(value) ? value : [value];
  return parts.map((part, index) => {
    if (typeof part === "string") {
      return <React.Fragment key={index}>{part}</React.Fragment>;
    }
    if (part.href.startsWith("/")) {
      return (
        <Link key={index} to={part.href}>
          {part.text}
        </Link>
      );
    }
    const external = part.href.startsWith("http");
    return (
      <a
        key={index}
        href={part.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {part.text}
      </a>
    );
  });
};

const LegalPage = () => {
  const consultRef = useRef(null);
  const { pathname } = useLocation();
  const page = legalPages[pathname.replace(/^\//, "")];
  const seo = getDocumentSeo(pathname);

  useEffect(() => {
    applyPageSeo(getDocumentSeo(pathname));
    window.scrollTo(0, 0);
  }, [pathname]);

  if (!page) return null;

  const jsonLd = businessJsonLd({
    path: pathname,
    title: seo.title,
    description: seo.description,
  });

  return (
    <div className="landing-page blog-offer legal-page">
      <Nav
        businessName={business.shortName}
        onConsultClick={() => consultRef.current?.open()}
      />
      <header className="blog-offer__hero">
        <div className="blog-offer__hero-inner">
          <PageBackLink />
          <p className="blog-offer__kicker">{page.kicker}</p>
          <h1>{page.heading}</h1>
          <p className="blog-offer__lead">{page.lead}</p>
          <p className="legal-page__updated">Last updated {page.updatedLabel}</p>
        </div>
      </header>
      <article className="blog-post">
        <div className="blog-post__inner">
          <p className="legal-page__notice">{page.notice}</p>
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.heading}-${index}`}>
                  <RichText value={paragraph} />
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
      <SiteFooter />
      <ContactModal ref={consultRef} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
};

export default LegalPage;
