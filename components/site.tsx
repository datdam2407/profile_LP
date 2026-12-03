"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { LanguageSwitch, useLanguage } from "./language";
import { ThemeToggle } from "./theme";

export function SiteHeader() {
  const { lang } = useLanguage();
  const vi = lang === "vi";
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close drawer automatically on route navigation
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Escape key & body scroll lock when drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const navLinks = [
    { href: "/apps", label: vi ? "Ứng dụng" : "Apps" },
    { href: "/about", label: vi ? "Giới thiệu" : "About" },
    { href: "/support", label: vi ? "Hỗ trợ" : "Support" },
  ];

  const legalLinks = [
    { href: "/privacy", label: vi ? "Chính sách quyền riêng tư" : "Privacy policy" },
    { href: "/terms", label: vi ? "Điều khoản sử dụng" : "Terms of service" },
    { href: "/delete-account", label: vi ? "Xóa tài khoản" : "Account deletion" },
  ];

  return (
    <>
      <header className="site-header">
        <div className="shell nav-wrap">
          <Link href="/" className="brand" aria-label="JollyD App Home">
            <BrandMark size={36} />
            <span className="brand-wordmark">
              <span className="brand-name">JollyD</span>
              <span className="brand-suffix">APP</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label={vi ? "Điều hướng chính" : "Primary navigation"}>
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive ? "nav-link is-active" : "nav-link"}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="nav-right">
            <div className="desktop-controls">
              <LanguageSwitch />
              <span className="nav-divider" aria-hidden="true" />
              <ThemeToggle vi={vi} />
            </div>
            <Link href="/support" className="nav-contact">
              {vi ? "Liên hệ" : "Contact"} <ArrowUpRight size={14} aria-hidden="true" />
            </Link>

            <div className="mobile-controls">
              <ThemeToggle vi={vi} />
              <button
                type="button"
                className="menu-trigger"
                aria-label={vi ? "Mở menu điều hướng" : "Open navigation menu"}
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setDrawerOpen(true)}
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-over Drawer */}
      <div
        className={`mobile-drawer-backdrop ${drawerOpen ? "is-open" : ""}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${drawerOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={vi ? "Menu điều hướng di động" : "Mobile navigation"}
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-head">
          <Link href="/" className="brand" onClick={() => setDrawerOpen(false)}>
            <BrandMark size={32} />
            <span className="brand-wordmark">
              <span className="brand-name">JollyD</span>
              <span className="brand-suffix">APP</span>
            </span>
          </Link>
          <button
            type="button"
            className="drawer-close"
            aria-label={vi ? "Đóng menu" : "Close menu"}
            onClick={() => setDrawerOpen(false)}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="drawer-nav" aria-label={vi ? "Liên kết chính" : "Main links"}>
          <div className="drawer-section-label">{vi ? "KHÁM PHÁ" : "EXPLORE"}</div>
          <Link
            href="/"
            className={pathname === "/" ? "drawer-link is-active" : "drawer-link"}
            onClick={() => setDrawerOpen(false)}
          >
            <span>{vi ? "Trang chủ" : "Home"}</span>
            <span className="drawer-idx">00</span>
          </Link>
          {navLinks.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "drawer-link is-active" : "drawer-link"}
              onClick={() => setDrawerOpen(false)}
            >
              <span>{item.label}</span>
              <span className="drawer-idx">0{idx + 1}</span>
            </Link>
          ))}
        </nav>

        <div className="drawer-legal">
          <div className="drawer-section-label">{vi ? "PHÁP LÝ" : "LEGAL"}</div>
          {legalLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="drawer-sublink"
              onClick={() => setDrawerOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="drawer-footer">
          <div className="drawer-prefs">
            <LanguageSwitch />
            <ThemeToggle showLabel vi={vi} />
          </div>
          <a
            href="mailto:damtiendat24072000@gmail.com"
            className="button button-primary drawer-cta"
          >
            <Mail size={15} aria-hidden="true" />
            <span>damtiendat24072000@gmail.com</span>
          </a>
        </div>
      </aside>
    </>
  );
}

export function SiteFooter() {
  const { lang } = useLanguage();
  const vi = lang === "vi";

  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand-col">
          <Link href="/" className="brand">
            <BrandMark size={34} />
            <span className="brand-wordmark">
              <span className="brand-name">JollyD</span>
              <span className="brand-suffix">APP</span>
            </span>
          </Link>
          <p className="footer-note">
            {vi
              ? "Ứng dụng hữu ích cho học tập, cá nhân hóa và cuộc sống."
              : "Thoughtful digital products for learning, personalization, and everyday life."}
          </p>
        </div>

        <div className="footer-col">
          <b>{vi ? "KHÁM PHÁ" : "EXPLORE"}</b>
          <Link href="/apps">{vi ? "Ứng dụng" : "Our apps"}</Link>
          <Link href="/about">{vi ? "Về chúng tôi" : "About us"}</Link>
          <Link href="/support">{vi ? "Trung tâm hỗ trợ" : "Support center"}</Link>
        </div>

        <div className="footer-col">
          <b>{vi ? "PHÁP LÝ" : "LEGAL"}</b>
          <Link href="/privacy">{vi ? "Chính sách quyền riêng tư" : "Privacy policy"}</Link>
          <Link href="/terms">{vi ? "Điều khoản sử dụng" : "Terms of service"}</Link>
          <Link href="/delete-account">{vi ? "Xóa tài khoản" : "Account deletion"}</Link>
        </div>

        <div className="footer-col">
          <b>{vi ? "LIÊN HỆ" : "CONTACT"}</b>
          <a href="mailto:damtiendat24072000@gmail.com" className="footer-email">
            <Mail size={14} aria-hidden="true" />
            <span>damtiendat24072000@gmail.com</span>
          </a>
          <span className="footer-studio-meta">JollyD App · Independent Developer Studio</span>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>
          © {new Date().getFullYear()} JollyD App.{" "}
          {vi ? "Đã đăng ký bản quyền." : "All rights reserved."}
        </span>
        <span>
          {vi ? "Phát triển với sự tận tâm." : "Made with care. Built to be useful."}
        </span>
      </div>
    </footer>
  );
}