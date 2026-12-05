import React from "react";
import { Link } from "react-router-dom";
import { business } from "../../content/siteContent";

const PAGE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/clients", label: "Clients" },
  { to: "/about", label: "About" },
  { to: "/packages", label: "Packages" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/blackjack", label: "View a Custom Demo" },
];

const HOME_LINKS = PAGE_LINKS.filter((link) => link.to !== "/");

const WORK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/clients", label: "Clients" },
  { to: "/work", label: "Work" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
];

export const SiteFooter = ({ variant = "page" }) => {
  const links = variant === "home" ? HOME_LINKS : variant === "work" ? WORK_LINKS : PAGE_LINKS;
  const showLinkedIn = variant !== "work";

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p suppressHydrationWarning>
          &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
          {links.map((link) => (
            <React.Fragment key={link.to}>
              {" · "}
              <Link to={link.to}>{link.label}</Link>
            </React.Fragment>
          ))}
          {showLinkedIn ? (
            <>
              {" · "}
              <a href={business.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </>
          ) : null}
        </p>
      </div>
    </footer>
  );
};
