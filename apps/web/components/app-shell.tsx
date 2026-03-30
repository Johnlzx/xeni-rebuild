"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const NAV_ITEMS = [
  { href: "/inbox", label: "Inbox" },
  { href: "/matters", label: "Matters" },
  { href: "/applications", label: "Applications" },
  { href: "/ops", label: "Ops" },
  { href: "/admin", label: "Admin" },
];

const DEMO_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/applications", label: "App List" },
  { href: "/applications/app-001", label: "Main Demo" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export function AppShell({
  title,
  eyebrow,
  children,
  actions,
}: {
  title: string;
  eyebrow: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link className="brand" href="/">
          <span className="brand-mark">X</span>
          <div>
            <strong>Xeni</strong>
            <span>Rebuild Demo</span>
          </div>
        </Link>

        <nav className="nav">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(pathname, item.href) ? "nav-link active" : "nav-link"}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-note">
          <span>Mode</span>
          <strong>Demo-first</strong>
          <p>Legacy prototype is reference-only. This workspace uses typed mock data.</p>
          <div className="sidebar-shortcuts">
            {DEMO_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "sidebar-shortcut active" : "sidebar-shortcut"}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </aside>

      <div className="page">
        <header className="page-header">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          {actions ? <div className="page-actions">{actions}</div> : null}
        </header>
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
