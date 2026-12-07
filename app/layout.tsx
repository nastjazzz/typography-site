import type { Metadata } from "next";
import { Oswald, Golos_Text } from "next/font/google";
import "./globals.scss";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  display: "swap",
});

const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Прус Мерч — корпоративный мерч под ключ",
    template: "%s — Прус Мерч",
  },
  description:
    "Производство корпоративного мерча и сувенирной продукции. Тиражи от 10 штук. Придумаем дизайн, напечатаем и доставим по всей России.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${oswald.variable} ${golos.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var m=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=m?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}})()",
          }}
        />
        {children}
      </body>
    </html>
  );
}
