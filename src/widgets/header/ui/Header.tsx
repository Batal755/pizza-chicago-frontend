"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/shared/ui-kit";
import { useUiStore } from "@/shared/lib";
import { useSession } from "@/entities/user";
import { LogoutButton } from "@/features/auth";
import { useCartStore, selectCount } from "@/features/cart";

// Пункты навигации (якоря ведут на секции главной страницы).
const NAV = [
  { href: "/#menu", label: "Меню" },
  { href: "/#delivery", label: "Доставка" },
  { href: "/#addresses", label: "Адреса" },
  { href: "/support", label: "Поддержка" },
];

// Шапка сайта: лого, навигация, вход/профиль и кнопка корзины.
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const openCart = useUiStore((s) => s.openCart);
  const user = useSession((s) => s.user);
  const hydrated = useSession((s) => s.hydrated);
  const count = useCartStore(selectCount);

  function closeMobile() {
    setMobileOpen(false);
  }

  // В админке используется собственная навигация — публичную шапку скрываем.
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="pc-header">
      <Container className="pc-header__inner">
        {/* Логотип */}
        <Link href="/" className="pc-logo" onClick={closeMobile}>
          <span className="pc-logo__mark">🍕</span>
          <span className="pc-logo__text">
            Pizza <span className="pc-logo__accent">Chicago</span>
          </span>
        </Link>

        {/* Десктоп-навигация */}
        <nav className="pc-nav pc-nav--desktop">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="pc-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Правая группа: аккаунт + корзина */}
        <div className="pc-header__actions">
          {hydrated && user ? (
            <div className="pc-header__user">
              <Link href="/profile" className="pc-header__name">
                {user.name}
              </Link>
              <LogoutButton />
            </div>
          ) : (
            <Link href="/login" className="pc-nav__link pc-header__login">
              Войти
            </Link>
          )}

          <button
            type="button"
            className="pc-cart-btn"
            onClick={openCart}
            aria-label="Открыть корзину"
          >
            🛒
            {count > 0 && <span className="pc-cart-btn__count">{count}</span>}
          </button>

          {/* Бургер для мобильных */}
          <button
            type="button"
            className="pc-burger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Меню"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </Container>

      {/* Мобильное выпадающее меню */}
      {mobileOpen && (
        <nav className="pc-nav pc-nav--mobile">
          <Container>
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="pc-nav__link"
                onClick={closeMobile}
              >
                {item.label}
              </Link>
            ))}
            {hydrated && user ? (
              <div className="pc-nav__mobile-user">
                <Link
                  href="/profile"
                  className="pc-nav__link"
                  onClick={closeMobile}
                >
                  Профиль ({user.name})
                </Link>
                <LogoutButton onAfter={closeMobile} />
              </div>
            ) : (
              <Link
                href="/login"
                className="pc-nav__link"
                onClick={closeMobile}
              >
                Войти
              </Link>
            )}
          </Container>
        </nav>
      )}
    </header>
  );
}
