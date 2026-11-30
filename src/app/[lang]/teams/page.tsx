import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/data/types";
import { teams } from "@/data/teams";
import { getStadium } from "@/data/stadiums";
import { getCity } from "@/data/cities";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/teams">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: getDictionary(lang).teams.title };
}

export default async function TeamsPage({ params }: PageProps<"/[lang]/teams">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto max-w-5xl px-5">
      <header className="pt-10 pb-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{t.teams.title}</h1>
        <p className="mt-3 text-lg text-muted">{t.teams.lead}</p>
      </header>
      <ul className="divide-y divide-line border-y border-line">
        {teams.map((team) => (
          <li key={team.slug}>
            <Link
              href={`/${lang}/teams/${team.slug}/`}
              className="grid grid-cols-[0.5rem_1fr] items-center gap-x-4 py-4 hover:bg-white sm:grid-cols-[0.5rem_14rem_1fr]"
            >
              <span aria-hidden className="h-8 w-1.5 rounded-full" style={{ backgroundColor: team.color }} />
              <span className="text-lg font-bold">{team.name[lang]}</span>
              <span className="col-start-2 text-sm text-muted sm:col-start-3">
                {getCity(team.cityId)?.name[lang]} · {getStadium(team.stadiumSlug)?.name[lang]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
