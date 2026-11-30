import Link from "next/link";
import type { Locale } from "@/data/types";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import LangSwitch from "./LangSwitch";

export default function SiteHeader({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4">
        <Link href={`/${lang}/`} className="text-lg font-extrabold tracking-tight">
          {siteConfig.name[lang]}
        </Link>
        <nav className="flex gap-4 text-sm text-muted">
          <Link href={`/${lang}/#cities`} className="hover:text-ink">{t.nav.stadiums}</Link>
          <Link href={`/${lang}/teams/`} className="hover:text-ink">{t.nav.teams}</Link>
          <Link href={`/${lang}/guide/`} className="hover:text-ink">{t.nav.guide}</Link>
        </nav>
        <div className="ml-auto">
          <LangSwitch lang={lang} label={t.langSwitch} />
        </div>
      </div>
    </header>
  );
}
