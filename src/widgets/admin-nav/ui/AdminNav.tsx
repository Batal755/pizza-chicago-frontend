"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/features/auth";

// Пункты навигации админки.
const LINKS = [
  { href: "/admin/orders", label: "Заказы" },
  { href: "/admin/menu", label: "Меню" },
  { href: "/admin/tickets", label: "Обращения" },
];

// Навигация админки: на десктопе — боковое меню, на мобильном — сворачивается.
export function AdminNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="pc-admin-nav">
      <div className="pc-admin-nav__bar">
        <Link
          href="/admin/orders"
          className="pc-logo pc-admin-nav__logo"
          onClick={() => setOpen(false)}
        >
          <span className="pc-logo__mark">🍕</span>
          <span className="pc-logo__text">
            Pizza <span className="pc-logo__accent">Admin</span>
          </span>
        </Link>
        <button
          type="button"
          className="pc-burger pc-admin-nav__burger"
          aria-label="Меню админки"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`pc-admin-nav__menu ${open ? "pc-admin-nav__menu--open" : ""}`}>
        <div className="pc-admin-nav__links">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`pc-admin-nav__link ${active ? "pc-admin-nav__link--active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="pc-admin-nav__bottom">
          <Link
            href="/"
            className="pc-admin-nav__link"
            onClick={() => setOpen(false)}
          >
            ← На сайт
          </Link>
          <LogoutButton variant="outline" onAfter={() => setOpen(false)} />
        </div>
      </div>
    </nav>
  );
}
