export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** 한국어·영어 두 언어를 항상 같이 갖는 문자열 */
export type L10n = Record<Locale, string>;

/** 나중에 축구·농구·배구 등을 추가할 때 이 값만 늘리면 된다 */
export type Sport = "baseball";
export type League = "kbo";

export type City = {
  id: string;
  name: L10n;
  region: "capital" | "chungcheong" | "yeongnam" | "honam";
};

/** 아직 검수 전인 섹션은 null로 두고 화면에 "준비 중"으로 표시한다 */
export type GuideSections<K extends string> = Partial<Record<K, L10n | null>>;

export type StadiumSectionKey =
  | "access"
  | "parking"
  | "seats"
  | "rules"
  | "food"
  | "nearby"
  | "tips";

export type Stadium = {
  slug: string;
  sport: Sport;
  cityId: string;
  name: L10n;
  /** 지도 앱에서 검색할 때 쓸 키워드 (한국어 장소명이 가장 정확함) */
  mapQuery: string;
  /** 메인 지도에 찍을 위치 [경도, 위도] */
  coords: [number, number];
  /** 3D 좌석 시야 미리보기가 있는 구장 */
  seatView?: boolean;
  notice?: L10n;
  /** 마지막으로 정보를 검수한 날짜 (YYYY-MM-DD). 검수 전이면 null */
  lastVerified: string | null;
  sections: GuideSections<StadiumSectionKey>;
};

export type TeamSectionKey = "history" | "mascot" | "cheering";

export type TicketInfo = {
  /** 예매처 이름 (티켓링크, NOL 티켓, 구단 앱 등) */
  vendor: L10n;
  url: string;
  /** 일반 예매 오픈 시점. 확인 전이면 null */
  open: L10n | null;
};

export type Team = {
  slug: string;
  sport: Sport;
  league: League;
  name: L10n;
  cityId: string;
  stadiumSlug: string;
  /** 작은 점 표시용 색. 로고는 쓰지 않는다 */
  color: string;
  officialUrl?: string;
  /** 공식 유튜브 채널 (응원가 영상 안내용) */
  youtube: string;
  tickets: TicketInfo;
  lastVerified: string | null;
  sections: GuideSections<TeamSectionKey>;
};
