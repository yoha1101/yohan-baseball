import type { L10n } from "@/data/types";

/**
 * 고척스카이돔 단순화 모델 설정.
 * 실제 도면이 아니라 "어느 쪽, 몇 층에 앉으면 대략 이렇게 보인다"를 보여주기 위한 모형이다.
 *
 * 좌표: 홈플레이트가 (0,0,0), 중견수 방향이 -z, 1루 방향이 +x (단위 m).
 * 관중석 각도 φ: 그라운드 중심점 C에서 홈플레이트 쪽이 0°, 1루 쪽이 +, 3루 쪽이 -.
 */

export const FIELD = {
  foulLine: 99, // 좌우 펜스 거리 (서울시 공개 자료)
  center: 122, // 중앙 펜스 거리
  basePath: 27.43,
};

/** 관중석 고리의 중심 (그라운드 한가운데쯤) */
export const BOWL_CENTER = { x: 0, z: -45 };

/** 각도별로 관중석이 시작되는 거리: 홈 뒤쪽은 가깝고 외야는 멀다 */
export const bowlRadius = (phiDeg: number) => 76 - 12 * Math.cos((phiDeg * Math.PI) / 180);

export type Tier = { level: 1 | 2 | 3 | 4; dr0: number; dr1: number; y0: number; y1: number };

export const TIERS: Record<Tier["level"], Tier> = {
  // 층끼리 이어 붙여서 하나의 계단식 관중석처럼 보이게 한다
  1: { level: 1, dr0: 0, dr1: 23, y0: 1.2, y1: 9.5 },
  2: { level: 2, dr0: 23, dr1: 35, y0: 12, y1: 20.5 },
  3: { level: 3, dr0: 35, dr1: 47, y0: 23, y1: 31.5 },
  4: { level: 4, dr0: 47, dr1: 60, y0: 34, y1: 43 },
};

export type Zone = {
  id: string;
  level: Tier["level"];
  /** 각도 범위 [시작, 끝] (도) */
  phi: [number, number];
  name: L10n;
  note?: L10n;
};

export const ZONES: Zone[] = [
  { id: "l1-home", level: 1, phi: [-24, 24], name: { ko: "1층 포수 뒤", en: "Level 1, behind home plate" }, note: { ko: "투구와 타격이 가장 잘 보이는 자리", en: "Best view of pitches and swings" } },
  { id: "l1-1b", level: 1, phi: [24, 105], name: { ko: "1층 1루 쪽 내야", en: "Level 1, first-base side" }, note: { ko: "홈팀(키움) 응원석 쪽", en: "Home team (Kiwoom) cheering side" } },
  { id: "l1-3b", level: 1, phi: [-105, -24], name: { ko: "1층 3루 쪽 내야", en: "Level 1, third-base side" }, note: { ko: "원정팀 응원석 쪽", en: "Visiting team cheering side" } },
  { id: "l1-rf", level: 1, phi: [105, 150], name: { ko: "1층 1루 쪽 외야", en: "Level 1, right field" } },
  { id: "l1-lf", level: 1, phi: [-150, -105], name: { ko: "1층 3루 쪽 외야", en: "Level 1, left field" } },
  { id: "l1-cf", level: 1, phi: [150, 210], name: { ko: "외야 중앙", en: "Center field" }, note: { ko: "투수와 포수를 정면에서 보는 방향", en: "Faces the pitcher and catcher head-on" } },
  { id: "l2-1b", level: 2, phi: [0, 115], name: { ko: "2층 1루 쪽", en: "Level 2, first-base side" } },
  { id: "l2-3b", level: 2, phi: [-115, 0], name: { ko: "2층 3루 쪽", en: "Level 2, third-base side" } },
  { id: "l3-1b", level: 3, phi: [0, 115], name: { ko: "3층 1루 쪽", en: "Level 3, first-base side" } },
  { id: "l3-3b", level: 3, phi: [-115, 0], name: { ko: "3층 3루 쪽", en: "Level 3, third-base side" } },
  { id: "l4-1b", level: 4, phi: [0, 115], name: { ko: "4층 1루 쪽", en: "Level 4, first-base side" }, note: { ko: "높지만 그라운드 전체가 한눈에 보임", en: "High up, but you see the whole field" } },
  { id: "l4-3b", level: 4, phi: [-115, 0], name: { ko: "4층 3루 쪽", en: "Level 4, third-base side" } },
];

/** 구역 가운데 좌석의 눈높이 위치 */
export const seatPoint = (zone: Zone) => {
  const tier = TIERS[zone.level];
  const mid = (zone.phi[0] + zone.phi[1]) / 2;
  // 넓은 구역은 가운데보다 홈 쪽으로 조금 당겨서 대표 좌석을 잡는다
  const phi = Math.abs(mid) > 0 && zone.id !== "l1-cf" ? mid * 0.8 : mid;
  const t = 0.45;
  const r = bowlRadius(phi) + tier.dr0 + (tier.dr1 - tier.dr0) * t;
  const y = tier.y0 + (tier.y1 - tier.y0) * t + 1.2;
  const rad = (phi * Math.PI) / 180;
  return { x: BOWL_CENTER.x + r * Math.sin(rad), y, z: BOWL_CENTER.z + r * Math.cos(rad) };
};
