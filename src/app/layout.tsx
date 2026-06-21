import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { CartDrawer } from "@/widgets/cart-drawer";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pizza Chicago — чикагская пицца с доставкой по Махачкале",
  description:
    "Настоящая чикагская пицца с доставкой по Махачкале. Толстый корж, щедрая начинка, работаем до 06:00. Рейтинг 4.8 в 2ГИС.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#120a07",
};

// Корневой layout: подключает стили, провайдеры, общие виджеты.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Providers>
          <Header />
          <main className="pc-main">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
