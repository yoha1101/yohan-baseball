import type { Stadium } from "./types";

// 섹션 내용은 검수가 끝난 것만 채운다. 비어 있으면 화면에 "준비 중"으로 나온다.
export const stadiums: Stadium[] = [
  {
    slug: "jamsil",
    sport: "baseball",
    cityId: "seoul",
    name: { ko: "잠실 야구장", en: "Jamsil Ballpark" },
    mapQuery: "잠실종합운동장",
    notice: {
      ko: "기존 잠실야구장은 2026 시즌을 끝으로 철거되고, 2027년부터 LG·두산 홈경기는 바로 옆 잠실 주경기장(대체구장)에서 열립니다. 대체구장 정보는 공식 발표와 시범경기 현장 확인 후 업데이트합니다.",
      en: "The old Jamsil Baseball Stadium closed after the 2026 season. From 2027, LG and Doosan play home games at the temporary ballpark inside Jamsil Olympic Stadium next door. We will update this guide after the official announcement and our own visit during preseason.",
    },
    lastVerified: null,
    sections: {},
  },
  {
    slug: "gocheok",
    sport: "baseball",
    cityId: "seoul",
    name: { ko: "고척스카이돔", en: "Gocheok Sky Dome" },
    mapQuery: "고척스카이돔",
    lastVerified: null,
    sections: {},
  },
  {
    slug: "incheon",
    sport: "baseball",
    cityId: "incheon",
    name: { ko: "인천 SSG랜더스필드", en: "Incheon SSG Landers Field" },
    mapQuery: "인천SSG랜더스필드",
    lastVerified: null,
    sections: {},
  },
  {
    slug: "suwon",
    sport: "baseball",
    cityId: "suwon",
    name: { ko: "수원 KT위즈파크", en: "Suwon KT Wiz Park" },
    mapQuery: "수원KT위즈파크",
    lastVerified: null,
    sections: {},
  },
  {
    slug: "daejeon",
    sport: "baseball",
    cityId: "daejeon",
    name: { ko: "대전 한화생명볼파크", en: "Daejeon Hanwha Life Ballpark" },
    mapQuery: "대전한화생명볼파크",
    lastVerified: null,
    sections: {},
  },
  {
    slug: "daegu",
    sport: "baseball",
    cityId: "daegu",
    name: { ko: "대구 삼성라이온즈파크", en: "Daegu Samsung Lions Park" },
    mapQuery: "대구삼성라이온즈파크",
    lastVerified: null,
    sections: {},
  },
  {
    slug: "changwon",
    sport: "baseball",
    cityId: "changwon",
    name: { ko: "창원NC파크", en: "Changwon NC Park" },
    mapQuery: "창원NC파크",
    lastVerified: null,
    sections: {},
  },
  {
    slug: "sajik",
    sport: "baseball",
    cityId: "busan",
    name: { ko: "사직야구장", en: "Sajik Baseball Stadium" },
    mapQuery: "사직야구장",
    lastVerified: null,
    sections: {},
  },
  {
    slug: "gwangju",
    sport: "baseball",
    cityId: "gwangju",
    name: { ko: "광주-기아 챔피언스필드", en: "Gwangju-Kia Champions Field" },
    mapQuery: "광주기아챔피언스필드",
    lastVerified: null,
    sections: {},
  },
];

export const getStadium = (slug: string) => stadiums.find((s) => s.slug === slug);
export const stadiumsInCity = (cityId: string) =>
  stadiums.filter((s) => s.cityId === cityId);
