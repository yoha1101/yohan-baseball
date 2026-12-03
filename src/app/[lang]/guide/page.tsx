import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type L10n } from "@/data/types";
import { getDictionary } from "@/i18n/dictionaries";
import GuideSection from "@/components/GuideSection";

export async function generateMetadata({ params }: PageProps<"/[lang]/guide">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: getDictionary(lang).guide.title };
}

// 초안: 공개 자료 기준으로 작성. 오픈 전 검수 필요
const sections: { id: string; title: L10n; body: L10n | null }[] = [
  {
    id: "tickets",
    title: { ko: "티켓 예매", en: "Buying tickets" },
    body: {
      ko: "예매처는 구단마다 달라요. LG·한화·삼성·KT·KIA는 티켓링크, 두산·키움은 NOL 티켓, SSG는 SSG닷컴, NC·롯데는 구단 앱과 홈페이지에서 팔아요. 구단별 오픈 시간은 각 팀 페이지에 있어요.\n대부분 경기 7일 전에 일반 예매가 열리고, 남은 표는 경기 당일 현장에서 팔아요.",
      en: "Each team uses its own ticket seller. LG, Hanwha, Samsung, KT and KIA sell on Ticketlink, Doosan and Kiwoom on NOL Ticket, SSG on SSG.com, and NC and Lotte through their own apps and websites. Each team page lists its opening time.\nMost teams open general sales 7 days before the game, and leftover tickets are sold at the ballpark on game day.",
    },
  },
  {
    id: "basics",
    title: { ko: "KBO 처음 보는 법", en: "KBO basics" },
    body: {
      ko: "KBO 리그는 10개 구단이 참가하고, 정규시즌은 보통 3월 말에 개막해 가을까지 이어져요.\n월요일은 선수 휴식일이라 경기가 없어요.",
      en: "The KBO League has 10 teams. The regular season usually opens in late March and runs into the fall.\nThere are no games on Mondays, which is the players' day off.",
    },
  },
  {
    id: "maps",
    title: { ko: "필수 앱", en: "Apps you'll need" },
    body: {
      ko: "한국에서 구글 지도는 대중교통 길찾기만 돼요. 걷거나 운전할 때는 네이버 지도나 카카오맵을 쓰세요.",
      en: "In Korea, Google Maps only gives public transit directions. For walking or driving, use Naver Map or KakaoMap.",
    },
  },
  { id: "cheering", title: { ko: "응원 문화 입문", en: "How Koreans cheer" }, body: null },
];

export default async function GuidePage({ params }: PageProps<"/[lang]/guide">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto max-w-5xl px-5">
      <header className="pt-10 pb-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{t.guide.title}</h1>
        <p className="mt-3 text-lg text-muted">{t.guide.lead}</p>
      </header>
      {sections.map((s) => (
        <GuideSection key={s.id} id={s.id} lang={lang} title={s.title[lang]} body={s.body} />
      ))}
    </main>
  );
}
