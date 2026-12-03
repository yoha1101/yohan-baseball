import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type City } from "@/data/types";
import { cities } from "@/data/cities";
import { stadiumsInCity } from "@/data/stadiums";
import { teams, teamsAtStadium } from "@/data/teams";
import { getDictionary } from "@/i18n/dictionaries";
import TeamDot from "@/components/TeamDot";
import KoreaMap from "@/components/KoreaMap";

const regionOrder: City["region"][] = ["capital", "chungcheong", "yeongnam", "honam"];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto max-w-5xl px-5">
      <section className="pt-10 pb-6 sm:pt-14">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{t.home.title}</h1>
        <p className="mt-3 max-w-xl text-lg text-muted">{t.home.lead}</p>
      </section>

      {/* 전광판: 왼쪽은 대한민국 지도, 오른쪽은 같은 내용의 목록 */}
      <section id="cities" aria-label={t.home.boardCaption} className="scroll-mt-6 overflow-hidden rounded-lg bg-board text-white shadow-[inset_0_0_0_6px_#0b2c21]">
        <div className="flex items-center justify-between border-b border-board-line px-5 py-3 text-sm text-white/60">
          <span>{t.home.boardCaption}</span>
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2 rounded-full bg-lamp" />
            <span className="size-2 rounded-full bg-lamp/40" />
            <span className="size-2 rounded-full bg-lamp/40" />
          </span>
        </div>

        <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="border-b border-board-line md:border-r md:border-b-0">
            <KoreaMap lang={lang} label={t.home.mapLabel} />
          </div>

          <div>
            {regionOrder.map((region) => {
              const regionCities = cities.filter((c) => c.region === region);
              return (
                <div key={region}>
                  <p className="border-b border-board-line px-5 pt-3 pb-1 text-xs text-white/50">{t.regions[region]}</p>
                  <ul>
                    {regionCities.map((city) =>
                      stadiumsInCity(city.id).map((stadium, i) => {
                        const home = teamsAtStadium(stadium.slug);
                        return (
                          <li key={stadium.slug} className="border-b border-board-line last:border-b-0">
                            <Link
                              href={`/${lang}/stadiums/${stadium.slug}/`}
                              className="grid grid-cols-[4.5rem_1fr] gap-x-3 px-5 py-3 hover:bg-board-line"
                            >
                              <span className={`text-lg font-extrabold text-lamp ${i > 0 ? "invisible" : ""}`}>{city.name[lang]}</span>
                              <span>
                                <span className="block font-semibold">{stadium.name[lang]}</span>
                                <span className="mt-0.5 flex flex-wrap gap-x-3 text-sm text-white/75">
                                  {home.map((team) => (
                                    <span key={team.slug} className="inline-flex items-center gap-1.5">
                                      <TeamDot color={team.color} />
                                      {team.name[lang]}
                                    </span>
                                  ))}
                                </span>
                              </span>
                            </Link>
                          </li>
                        );
                      }),
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold">{t.home.teamsTitle}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {teams.map((team) => (
            <li key={team.slug}>
              <Link
                href={`/${lang}/teams/${team.slug}/`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium hover:border-ink"
              >
                <TeamDot color={team.color} />
                {team.name[lang]}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 border-l-4 border-lamp pl-5">
        <h2 className="text-2xl font-bold">{t.home.guideTitle}</h2>
        <p className="mt-2 text-muted">{t.home.guideBody}</p>
        <Link href={`/${lang}/guide/`} className="mt-4 inline-block font-semibold underline decoration-lamp decoration-4 underline-offset-4">
          {t.home.guideCta}
        </Link>
      </section>
    </main>
  );
}
