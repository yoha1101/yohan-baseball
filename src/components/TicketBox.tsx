import type { Locale, Team } from "@/data/types";
import { getDictionary } from "@/i18n/dictionaries";
import TeamDot from "./TeamDot";

/** 구단별 예매처와 일반 예매 오픈 시간. 구장 페이지에서는 홈팀 수만큼 줄이 생긴다 */
export default function TicketBox({ teams, lang, showTeam }: { teams: Team[]; lang: Locale; showTeam?: boolean }) {
  const t = getDictionary(lang).tickets;
  return (
    <section id="tickets" aria-labelledby="tickets-title" className="mb-4 scroll-mt-6 rounded-lg bg-board p-5 text-white">
      <h2 id="tickets-title" className="text-lg font-bold">{t.title}</h2>
      <ul className="mt-3 divide-y divide-board-line">
        {teams.map((team) => (
          <li key={team.slug} className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
              {showTeam && (
                <>
                  <dt className="sr-only">Team</dt>
                  <dd className="col-span-2 flex items-center gap-2 font-bold">
                    <TeamDot color={team.color} />
                    {team.name[lang]}
                  </dd>
                </>
              )}
              <dt className="text-white/70">{t.vendor}</dt>
              <dd className="font-semibold">{team.tickets.vendor[lang]}</dd>
              <dt className="text-white/70">{t.open}</dt>
              <dd className={team.tickets.open ? "font-semibold text-lamp" : "text-white/70"}>
                {team.tickets.open ? team.tickets.open[lang] : t.openUnknown}
              </dd>
            </dl>
            <a
              href={team.tickets.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 self-start rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-lamp sm:self-center"
            >
              {t.book}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-white/70">{t.note}</p>
    </section>
  );
}
