"use client";

import { usePathname } from "next/navigation";
import { Container } from "@/shared/ui-kit";
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
  WORK_HOURS,
} from "@/shared/config";

// Адреса точек продаж.
const ADDRESSES = [
  "Махачкала, пр. Имама Шамиля, 48",
  "Махачкала, ул. Ленина, 12",
  "Махачкала, пр. Гамидова, 30",
  "Махачкала, ул. Ярагского, 75",
];

// Подвал сайта: контакты, WhatsApp, адреса, время работы.
export function Footer() {
  const pathname = usePathname();

  // В админке свой каркас — публичный подвал скрываем.
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="pc-footer">
      <Container className="pc-footer__grid">
        <div className="pc-footer__col">
          <div className="pc-logo pc-logo--footer">
            <span className="pc-logo__mark">🍕</span>
            <span className="pc-logo__text">
              Pizza <span className="pc-logo__accent">Chicago</span>
            </span>
          </div>
          <p className="pc-footer__muted">
            Настоящая чикагская пицца с доставкой по Махачкале.
          </p>
        </div>

        <div className="pc-footer__col">
          <h4 className="pc-footer__title">Контакты</h4>
          <a href={`tel:${PHONE_TEL}`} className="pc-footer__link">
            {PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pc-footer__link"
          >
            WhatsApp
          </a>
          <p className="pc-footer__muted">Работаем ежедневно {WORK_HOURS}</p>
        </div>

        <div className="pc-footer__col">
          <h4 className="pc-footer__title">Адреса</h4>
          <ul className="pc-footer__list">
            {ADDRESSES.map((addr) => (
              <li key={addr} className="pc-footer__muted">
                {addr}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container>
        <div className="pc-footer__bottom">
          © {new Date().getFullYear()} Pizza Chicago. Все права защищены.
        </div>
      </Container>
    </footer>
  );
}
