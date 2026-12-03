import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type TeamSectionKey } from "@/data/types";
import { getTeam, teams } from "@/data/teams";
import { getStadium } from "@/data/stadiums";
import { getCity } from "@/data/cities";
import { getDictionary } from "@/i18n/dictionaries";
import GuideSection from "@/components/GuideSection";
import VerifiedNote from "@/components/VerifiedNote";
import TicketBox from "@/components/TicketBox";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => teams.map((t) => ({ lang, slug: t.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/teams/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const team = getTeam(slug);
  if (!isLocale(lang) || !team) return {};
  return { title: team.name[lang] };
}

const sectionOrder: TeamSectionKey[] = ["history", "highlights", "mascot", "cheering"];

export default async function TeamPage({ params }: PageProps<"/[lang]/teams/[slug]">) {
  const { lang, slug } = await params;
  const team = getTeam(slug);
  if (!isLocale(lang) || !team) notFound();
  const t = getDictionary(lang);
  const stadium = getStadium(team.stadiumSlug);
  const city = getCity(team.cityId);

  return (
    <main className="mx-auto max-w-5xl px-5">
      <header className="pt-10 pb-6">
        <div aria-hidden className="h-2 w-16 rounded-full" style={{ backgroundColor: team.color }} />
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{team.name[lang]}</h1>
        <dl className="mt-5 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2">
          <dt className="text-muted">{t.team.city}</dt>
          <dd className="font-medium">{city?.name[lang]}</dd>
          <dt className="text-muted">{t.team.homeStadium}</dt>
          <dd>
            {stadium && (
              <Link href={`/${lang}/stadiums/${stadium.slug}/`} className="font-medium underline decoration-lamp decoration-2 underline-offset-4">
                {stadium.name[lang]}
              </Link>
            )}
          </dd>
        </dl>
        {team.officialUrl && (
          <a
            href={team.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-ink"
          >
            {t.team.official}
          </a>
        )}
        <div className="mt-4">
          <VerifiedNote date={team.lastVerified} lang={lang} />
        </div>
      </header>

      <TicketBox teams={[team]} lang={lang} />

      {sectionOrder.map((key) => (
        <GuideSection key={key} id={key} lang={lang} title={t.team.sections[key]} body={team.sections[key]}>
          {key === "cheering" && (
            <div className="mt-4">
              <a
                href={team.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-board"
              >
                {t.team.youtube}
              </a>
              <p className="mt-2 text-sm text-muted">{t.team.cheeringNote}</p>
            </div>
          )}
        </GuideSection>
      ))}
    </main>
  );
}
