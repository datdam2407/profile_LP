"use client";

import React, { useEffect, useState } from "react";
import { List } from "lucide-react";

export interface TocItem {
  id: string;
  label: string;
}

interface LegalLayoutProps {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  tocLabel: string;
  tocItems: TocItem[];
  children: React.ReactNode;
}

export function LegalLayout({
  eyebrow,
  title,
  intro,
  tocLabel,
  tocItems,
  children,
}: LegalLayoutProps) {
  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id ?? "");

  useEffect(() => {
    if (tocItems.length === 0) return;
    setActiveId(tocItems[0].id);

    const elements = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-104px 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tocItems]);

  return (
    <main className="shell inner-page legal-shell">
      <header className="page-masthead">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p className="page-intro">{intro}</p>
      </header>

      {/* Mobile Collapsible TOC */}
      <details className="legal-toc-mobile">
        <summary>
          <List size={15} aria-hidden="true" />
          <span>{tocLabel}</span>
        </summary>
        <nav aria-label={tocLabel}>
          <ol>
            {tocItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ol>
        </nav>
      </details>

      <div className="legal-grid">
        {/* Desktop Sticky TOC */}
        <aside className="legal-toc-aside" aria-label={tocLabel}>
          <div className="legal-toc-sticky">
            <div className="toc-heading">{tocLabel}</div>
            <nav>
              <ul>
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={activeId === item.id ? "toc-link is-active" : "toc-link"}
                      onClick={() => setActiveId(item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        {/* Main Editorial Legal Document */}
        <article className="legal-content">{children}</article>
      </div>
    </main>
  );
}
