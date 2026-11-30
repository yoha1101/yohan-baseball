import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, locales } from "@/data/types";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import SiteHeader from "@/components/SiteHeader";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: { default: siteConfig.name[lang], template: `%s | ${siteConfig.name[lang]}` },
    description: siteConfig.tagline[lang],
    alternates: { languages: { ko: "/ko/", en: "/en/" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang}>
      <body className="min-h-dvh antialiased">
        <SiteHeader lang={lang} />
        {children}
        <footer className="mt-16 border-t border-line">
          <p className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted">{t.footer.disclaimer}</p>
        </footer>
      </body>
    </html>
  );
}
