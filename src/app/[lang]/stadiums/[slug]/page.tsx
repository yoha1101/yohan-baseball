import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type StadiumSectionKey } from "@/data/types";
import { getStadium, stadiums } from "@/data/stadiums";
import { getCity } from "@/data/cities";
import { teamsAtStadium } from "@/data/teams";
import { getDictionary } from "@/i18n/dictionaries";
import GuideSection from "@/components/GuideSection";
import VerifiedNote from "@/components/VerifiedNote";
import TeamDot from "@/components/TeamDot";
import TicketBox from "@/components/TicketBox";
import SeatViewer from "@/components/stadium3d/SeatViewer";
import { getModel } from "@/components/stadium3d/models";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => stadiums.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/stadiums/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const stadium = getStadium(slug);
  if (!isLocale(lang) || !stadium) return {};
  return { title: stadium.name[lang] };
}

const sectionOrder: StadiumSectionKey[] = ["access", "parking", "seats", "rules", "food", "nearby", "tips"];

const mapLinks = (query: string) => {
  const q = encodeURIComponent(query);
  return {
    google: `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=transit`,
    naver: `https://map.naver.com/p/search/${q}`,
    kakao: `https://map.kakao.com/link/search/${q}`,
  };
};

export default async function StadiumPage({ params }: PageProps<"/[lang]/stadiums/[slug]">) {
  const { lang, slug } = await params;
  const stadium = getStadium(slug);
  if (!isLocale(lang) || !stadium) notFound();
  const t = getDictionary(lang);
  const city = getCity(stadium.cityId);
  const home = teamsAtStadium(stadium.slug);
  const links = mapLinks(stadium.mapQuery);

  return (
    <main className="mx-auto max-w-5xl px-5">
      <header className="pt-10 pb-6">
        <p className="text-lg font-bold text-muted">{city?.name[lang]}</p>
        <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">{stadium.name[lang]}</h1>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.stadium.homeTeams}>
          {home.map((team) => (
            <li key={team.slug}>
              <Link
                href={`/${lang}/teams/${team.slug}/`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-medium hover:border-ink"
              >
                <TeamDot color={team.color} />
                {team.name[lang]}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <VerifiedNote date={stadium.lastVerified} lang={lang} />
        </div>
      </header>

      {stadium.notice && (
        <aside className="mb-6 rounded-md border-l-4 border-lamp bg-white p-4">
          <p className="max-w-prose">{stadium.notice[lang]}</p>
        </aside>
      )}

      {getModel(stadium.slug) && <SeatViewer slug={stadium.slug} lang={lang} labels={t.seatView} />}

      <section aria-labelledby="aerial" className="mb-4 overflow-hidden rounded-lg border border-line bg-white">
        <div className="flex flex-wrap items-end justify-between gap-3 p-5 pb-4">
          <div>
            <h2 id="aerial" className="text-lg font-bold">{t.aerial.title}</h2>
            <p className="mt-1 text-sm text-muted">{t.aerial.lead}</p>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stadium.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-ink"
          >
            {t.aerial.photos}
          </a>
        </div>
        <iframe
          title={`${stadium.name[lang]} ${t.aerial.title}`}
          src={`https://maps.google.com/maps?q=${stadium.coords[1]},${stadium.coords[0]}&t=k&z=17&hl=${lang}&output=embed`}
          className="block h-80 w-full border-0 sm:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>

      <section aria-labelledby="directions" className="mb-4 rounded-lg bg-board p-5 text-white">
        <h2 id="directions" className="text-lg font-bold">{t.stadium.directions}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["naver", "kakao", "google"] as const).map((key) => (
            <a
              key={key}
              href={links[key]}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-lamp"
            >
              {t.stadium[key]}
            </a>
          ))}
        </div>
        <p className="mt-3 text-sm text-white/70">{t.stadium.mapsNote}</p>
      </section>

      {home.length > 0 && <TicketBox teams={home} lang={lang} showTeam />}

      <nav className="flex flex-wrap gap-x-4 gap-y-1 py-4 text-sm text-muted">
        {sectionOrder.map((key) => (
          <a key={key} href={`#${key}`} className="hover:text-ink">
            {t.stadium.sections[key]}
          </a>
        ))}
      </nav>

      {sectionOrder.map((key) => (
        <GuideSection key={key} id={key} lang={lang} title={t.stadium.sections[key]} body={stadium.sections[key]} />
      ))}
    </main>
  );
}
