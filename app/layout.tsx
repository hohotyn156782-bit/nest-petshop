import type { Metadata, Viewport } from "next";
import { Inter, Unbounded, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/smooth-scroll";
import { CartProvider } from "@/components/cart-store";
import { Nav } from "@/components/nav";
import { CartDrawer } from "@/components/cart-drawer";

const sans = Inter({
  variable: "--font-sans-nest",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const display = Unbounded({
  variable: "--font-display-nest",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-nest",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "NEST — зоомагазин с философией дома",
  description:
    "Корм, амуниция, груминг, ветеринар и зоо-отель. Доставка день в день по Москве и Санкт-Петербургу. С 2018 года.",
  metadataBase: new URL("https://nest-shop.vercel.app"),
  openGraph: {
    title: "NEST — зоомагазин",
    description: "Премиум магазин и сервисы для собак, кошек и других обитателей дома.",
    type: "website",
    locale: "ru_RU",
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml;utf8," +
          encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='4' fill='%231f2d24'/><text x='50%' y='56%' text-anchor='middle' dominant-baseline='middle' font-family='Georgia' font-size='30' font-weight='800' fill='%23f5f1e8'>N</text></svg>`,
          ),
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="bg-bone text-forest min-h-dvh">
        <CartProvider>
          <SmoothScrollProvider>
            <Nav />
            {children}
            <CartDrawer />
          </SmoothScrollProvider>
        </CartProvider>
      </body>
    </html>
  );
}
