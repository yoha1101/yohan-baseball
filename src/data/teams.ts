import type { Team } from "./types";

const base = { sport: "baseball", league: "kbo", lastVerified: null, sections: {} } as const;

export const teams: Team[] = [
  { ...base, slug: "lg-twins", name: { ko: "LG 트윈스", en: "LG Twins" }, cityId: "seoul", stadiumSlug: "jamsil", color: "#C30452" },
  { ...base, slug: "doosan-bears", name: { ko: "두산 베어스", en: "Doosan Bears" }, cityId: "seoul", stadiumSlug: "jamsil", color: "#1A1748" },
  { ...base, slug: "kiwoom-heroes", name: { ko: "키움 히어로즈", en: "Kiwoom Heroes" }, cityId: "seoul", stadiumSlug: "gocheok", color: "#820024" },
  { ...base, slug: "ssg-landers", name: { ko: "SSG 랜더스", en: "SSG Landers" }, cityId: "incheon", stadiumSlug: "incheon", color: "#CE0E2D" },
  { ...base, slug: "kt-wiz", name: { ko: "KT 위즈", en: "KT Wiz" }, cityId: "suwon", stadiumSlug: "suwon", color: "#222222" },
  { ...base, slug: "hanwha-eagles", name: { ko: "한화 이글스", en: "Hanwha Eagles" }, cityId: "daejeon", stadiumSlug: "daejeon", color: "#F37321" },
  { ...base, slug: "samsung-lions", name: { ko: "삼성 라이온즈", en: "Samsung Lions" }, cityId: "daegu", stadiumSlug: "daegu", color: "#074CA1" },
  { ...base, slug: "nc-dinos", name: { ko: "NC 다이노스", en: "NC Dinos" }, cityId: "changwon", stadiumSlug: "changwon", color: "#315288" },
  { ...base, slug: "lotte-giants", name: { ko: "롯데 자이언츠", en: "Lotte Giants" }, cityId: "busan", stadiumSlug: "sajik", color: "#041E42" },
  { ...base, slug: "kia-tigers", name: { ko: "KIA 타이거즈", en: "KIA Tigers" }, cityId: "gwangju", stadiumSlug: "gwangju", color: "#EA0029" },
];

export const getTeam = (slug: string) => teams.find((t) => t.slug === slug);
export const teamsAtStadium = (stadiumSlug: string) =>
  teams.filter((t) => t.stadiumSlug === stadiumSlug);
