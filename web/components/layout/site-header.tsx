"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useMobileMenu } from "@/hooks/use-mobile-menu";

type SiteHeaderProps = {
  name: string;
  links: Array<{ label?: string; href?: string }>;
  ctaLabel?: string;
  ctaHref?: string;
};

export function SiteHeader({
  name,
  links,
  ctaLabel,
  ctaHref,
}: SiteHeaderProps) {
  const { isOpen: mobileOpen, close: closeMenu, toggle: toggleMenu } =
    useMobileMenu();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link
            className="brand"
            href="/"
            aria-label={name + " home"}
            onClick={closeMenu}
          >
            <span className="brand-name">{name}</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(({ label, href }, index) => (
              <Link key={href || index} href={href || "/"}>
                {label}
              </Link>
            ))}
          </nav>
          <Link className="header-cta" href={ctaHref || "/#contact"}>
            {ctaLabel || "Start a project"}{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={toggleMenu}
          >
            {mobileOpen ? (
              <X size={21} aria-hidden="true" />
            ) : (
              <Menu size={21} aria-hidden="true" />
            )}
          </button>
        </div>
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
          hidden={!mobileOpen}
        >
          {links.map(({ label, href }, index) => (
            <Link key={href || index} href={href || "/"} onClick={closeMenu}>
              {label}
            </Link>
          ))}
          <Link
            className="mobile-nav-cta"
            href={ctaHref || "/#contact"}
            onClick={closeMenu}
          >
            {ctaLabel || "Start a project"}{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </header>
    </>
  );
}
