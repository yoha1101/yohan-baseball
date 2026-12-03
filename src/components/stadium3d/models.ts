import type { L10n } from "@/data/types";

/**
 * 구장별 단순화 3D 모형 설정.
 * 실제 도면이 아니라 "어느 쪽, 몇 층에 앉으면 대략 이렇게 보인다"를 보여주기 위한 모형이다.
 *
 * 좌표: 홈플레이트가 (0,0,0), 중견수 방향이 -z, 1루 방향이 +x (단위 m).
 * 관중석 각도 φ: 그라운드 중심점에서 홈플레이트 쪽이 0°, 1루 쪽이 +, 3루 쪽이 -.
 */

export type Level = 1 | 2 | 3 | 4;

export type StadiumModel = {
  /** 좌측(3루 쪽) 펜스 거리 */
  left: number;
  /** 우측(1루 쪽) 펜스 거리 */
  right: number;
  center: number;
  /** 펜스 높이 (좌측, 우측) */
  wall: [number, number];
  levels: Level;
  /** 홈 응원석 방향 */
  homeSide: "1b" | "3b";
  homeTeam: L10n;
  dome?: boolean;
  /** 2층 이상 관중석이 홈에서 몇 도까지 이어지는지 (기본 115°) */
  upperSpan?: number;
  /** 관중석 외곽 모양 */
  outline?: "round" | "octagon";
  /** 외야 전광판 가로 길이 (m) */
  board?: number;
};

export const BASE_PATH = 27.43;

// 펜스 거리·층수는 공개 자료 기준의 대략값. 요한 검수 전
export const MODELS: Record<string, StadiumModel> = {
  jamsil: { left: 100, right: 100, center: 125, wall: [2.6, 2.6], levels: 3, homeSide: "1b", homeTeam: { ko: "LG·두산", en: "LG and Doosan" }, upperSpan: 135 },
  gocheok: { left: 99, right: 99, center: 122, wall: [4, 4], levels: 4, homeSide: "1b", homeTeam: { ko: "키움", en: "Kiwoom" }, dome: true },
  incheon: { left: 95, right: 95, center: 120, wall: [2.4, 2.4], levels: 4, homeSide: "1b", homeTeam: { ko: "SSG", en: "SSG" }, upperSpan: 100, board: 63 },
  suwon: { left: 98, right: 98, center: 120, wall: [4, 4], levels: 3, homeSide: "1b", homeTeam: { ko: "KT", en: "KT" } },
  daejeon: { left: 99, right: 95, center: 122, wall: [3.2, 8], levels: 3, homeSide: "1b", homeTeam: { ko: "한화", en: "Hanwha" } },
  daegu: { left: 99.5, right: 99.5, center: 122.5, wall: [3.2, 3.2], levels: 3, homeSide: "3b", homeTeam: { ko: "삼성", en: "Samsung" }, outline: "octagon" },
  changwon: { left: 101, right: 101, center: 122, wall: [3.3, 3.3], levels: 3, homeSide: "1b", homeTeam: { ko: "NC", en: "NC" } },
  sajik: { left: 95.8, right: 95.8, center: 118, wall: [6, 6], levels: 2, homeSide: "1b", homeTeam: { ko: "롯데", en: "Lotte" }, upperSpan: 95 },
  gwangju: { left: 99, right: 99, center: 121, wall: [3, 3], levels: 3, homeSide: "3b", homeTeam: { ko: "KIA", en: "KIA" } },
};

export const getModel = (slug: string) => MODELS[slug];

export type Tier = { level: Level; dr0: number; dr1: number; y0: number; y1: number };

/** 층끼리 이어 붙여서 하나의 계단식 관중석처럼 보이게 한다 */
export const TIERS: Record<Level, Tier> = {
  1: { level: 1, dr0: 0, dr1: 23, y0: 1.2, y1: 9.5 },
  2: { level: 2, dr0: 23, dr1: 35, y0: 12, y1: 20.5 },
  3: { level: 3, dr0: 35, dr1: 47, y0: 23, y1: 31.5 },
  4: { level: 4, dr0: 47, dr1: 60, y0: 34, y1: 43 },
};

/** 구장 크기에 맞춘 기하 계산 묶음 */
export const geometry = (m: StadiumModel) => {
  const scale = m.center / 122;
  const bowlCenter = { x: 0, z: -45 * scale };
  /** 각도별로 관중석이 시작되는 거리: 홈 뒤쪽은 가깝고 외야는 멀다 */
  const round = (phiDeg: number) => (76 - 12 * Math.cos((phiDeg * Math.PI) / 180)) * scale;
  // 팔각형 구장(대구)은 45°마다 꺾이는 다각형으로 만든다
  const octagon = (phiDeg: number) => {
    const a = ((((phiDeg + 22.5) % 45) + 45) % 45) - 22.5;
    return (round(phiDeg) * Math.cos((22.5 * Math.PI) / 180)) / Math.cos((a * Math.PI) / 180);
  };
  const bowlRadius = m.outline === "octagon" ? octagon : round;
  return { scale, bowlCenter, bowlRadius };
};

export type Zone = {
  id: string;
  level: Level;
  /** 각도 범위 [시작, 끝] (도) */
  phi: [number, number];
  name: L10n;
  note?: L10n;
};

const sideName = (side: "1b" | "3b"): L10n => (side === "1b" ? { ko: "1루 쪽", en: "first-base side" } : { ko: "3루 쪽", en: "third-base side" });

export const buildZones = (m: StadiumModel): Zone[] => {
  const homeNote = (side: "1b" | "3b"): L10n | undefined =>
    side === m.homeSide
      ? { ko: `홈팀(${m.homeTeam.ko}) 응원석 쪽`, en: `Home team (${m.homeTeam.en}) cheering side` }
      : { ko: "원정팀 응원석 쪽", en: "Visiting team cheering side" };

  const zones: Zone[] = [
    { id: "l1-home", level: 1, phi: [-24, 24], name: { ko: "1층 포수 뒤", en: "Level 1, behind home plate" } },
    { id: "l1-1b", level: 1, phi: [24, 105], name: { ko: "1층 1루 쪽 내야", en: "Level 1, first-base side" }, note: homeNote("1b") },
    { id: "l1-3b", level: 1, phi: [-105, -24], name: { ko: "1층 3루 쪽 내야", en: "Level 1, third-base side" }, note: homeNote("3b") },
    { id: "l1-rf", level: 1, phi: [105, 150], name: { ko: "1층 1루 쪽 외야", en: "Level 1, right field" } },
    { id: "l1-lf", level: 1, phi: [-150, -105], name: { ko: "1층 3루 쪽 외야", en: "Level 1, left field" } },
    { id: "l1-cf", level: 1, phi: [150, 210], name: { ko: "외야 중앙", en: "Center field" } },
  ];
  for (let lv = 2 as Level; lv <= m.levels; lv = (lv + 1) as Level) {
    (["1b", "3b"] as const).forEach((side) => {
      const s = sideName(side);
      zones.push({
        id: `l${lv}-${side}`,
        level: lv,
        phi: side === "1b" ? [0, m.upperSpan ?? 115] : [-(m.upperSpan ?? 115), 0],
        name: { ko: `${lv}층 ${s.ko}`, en: `Level ${lv}, ${s.en}` },
      });
    });
  }
  return zones;
};

/** 구역 가운데 좌석의 눈높이 위치 */
export const seatPoint = (m: StadiumModel, zone: Zone) => {
  const { bowlCenter, bowlRadius } = geometry(m);
  const tier = TIERS[zone.level];
  const mid = (zone.phi[0] + zone.phi[1]) / 2;
  // 넓은 구역은 가운데보다 홈 쪽으로 조금 당겨서 대표 좌석을 잡는다
  const phi = zone.id !== "l1-cf" ? mid * 0.8 : mid;
  const t = 0.45;
  const r = bowlRadius(phi) + tier.dr0 + (tier.dr1 - tier.dr0) * t;
  const y = tier.y0 + (tier.y1 - tier.y0) * t + 1.2;
  const rad = (phi * Math.PI) / 180;
  return { x: bowlCenter.x + r * Math.sin(rad), y, z: bowlCenter.z + r * Math.cos(rad) };
};
