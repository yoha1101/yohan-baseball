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
  /** 관중석 외곽 모양. 숫자면 그 변 수의 각진 다각형 */
  outline?: "round" | "octagon" | number;
  /** 윗층을 덮는 지붕(캐노피)이 이어지는 각도 범위 */
  canopy?: [number, number];
  /** 지붕 없는 구장의 조명탑 위치 (각도) */
  lightTowers?: number[];
  /** 외야 전광판 가로 길이 (m) */
  board?: number;
  /** 실제 좌석 배치도를 보고 그린 구역. 없으면 기본 구역을 만든다 */
  zones?: Zone[];
  /** 버튼 줄 이름을 실제 층 이름으로 바꿀 때 (광주 5층 등) */
  levelNames?: Partial<Record<Level, L10n>>;
};

export const BASE_PATH = 27.43;

// 펜스 거리·층수는 공개 자료 기준의 대략값. 요한 검수 전
export const MODELS: Record<string, StadiumModel> = {
  jamsil: { left: 100, right: 100, center: 125, wall: [2.6, 2.6], levels: 3, homeSide: "1b", homeTeam: { ko: "LG·두산", en: "LG and Doosan" }, upperSpan: 135, lightTowers: [-150, -100, -40, 40, 100, 150] },
  gocheok: { left: 99, right: 99, center: 122, wall: [4, 4], levels: 4, homeSide: "1b", homeTeam: { ko: "키움", en: "Kiwoom" }, dome: true },
  incheon: { left: 95, right: 95, center: 120, wall: [2.4, 2.4], levels: 4, homeSide: "1b", homeTeam: { ko: "SSG", en: "SSG" }, upperSpan: 100, board: 63, canopy: [-100, 100] },
  suwon: { left: 98, right: 98, center: 120, wall: [4, 4], levels: 3, homeSide: "1b", homeTeam: { ko: "KT", en: "KT" }, canopy: [-112, 112] },
  daejeon: { left: 99, right: 95, center: 122, wall: [3.2, 8], levels: 3, homeSide: "1b", homeTeam: { ko: "한화", en: "Hanwha" }, canopy: [-104, 104], outline: 10 },
  daegu: { left: 99.5, right: 99.5, center: 122.5, wall: [3.2, 3.2], levels: 3, homeSide: "3b", homeTeam: { ko: "삼성", en: "Samsung" }, outline: "octagon", canopy: [-110, 110] },
  changwon: { left: 101, right: 101, center: 122, wall: [3.3, 3.3], levels: 3, homeSide: "1b", homeTeam: { ko: "NC", en: "NC" }, canopy: [-92, 92], outline: 10 },
  sajik: { left: 95.8, right: 95.8, center: 118, wall: [6, 6], levels: 2, homeSide: "1b", homeTeam: { ko: "롯데", en: "Lotte" }, upperSpan: 95, lightTowers: [-150, -95, -35, 35, 95, 150] },
  gwangju: { left: 99, right: 99, center: 121, wall: [3, 3], levels: 3, homeSide: "3b", homeTeam: { ko: "KIA", en: "KIA" }, canopy: [-118, 118] },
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
  // 각진 구장(대구 팔각형, 창원·대전)은 일정 각도마다 꺾이는 다각형으로 만든다
  const sides = m.outline === "octagon" ? 8 : typeof m.outline === "number" ? m.outline : 0;
  const step = sides ? 360 / sides : 0;
  const polygon = (phiDeg: number) => {
    const a = ((((phiDeg + step / 2) % step) + step) % step) - step / 2;
    return (round(phiDeg) * Math.cos(((step / 2) * Math.PI) / 180)) / Math.cos((a * Math.PI) / 180);
  };
  const bowlRadius = sides ? polygon : round;
  return { scale, bowlCenter, bowlRadius };
};

export type Ring = { dr0: number; dr1: number; y0: number; y1: number };

export type Zone = {
  id: string;
  /** 버튼을 묶어 보여줄 층 */
  level: Level;
  /** 각도 범위 [시작, 끝] (도). 0°=홈 뒤, ±110° 부근=파울 폴, 180°=중앙 펜스 뒤 */
  phi: [number, number];
  name: L10n;
  note?: L10n;
  /** 관중석 깊이·높이. 없으면 층 기본값 */
  ring?: Ring;
  kind?: "seat" | "premium" | "grass";
  /** 맨 바깥 관중석이면 뒤 벽을 세운다 */
  back?: boolean;
};

/** 자주 쓰는 관중석 단면 */
export const RINGS = {
  premium: { dr0: 0, dr1: 11, y0: 0.8, y1: 4.5 },
  low: { dr0: 0, dr1: 23, y0: 1.2, y1: 9.5 },
  lowBehind: { dr0: 11, dr1: 26, y0: 4.5, y1: 11 },
  mid: { dr0: 23, dr1: 35, y0: 12, y1: 20.5 },
  upper: { dr0: 35, dr1: 47, y0: 23, y1: 31.5 },
  top: { dr0: 47, dr1: 60, y0: 34, y1: 43 },
  outfield: { dr0: 0, dr1: 28, y0: 1.5, y1: 13 },
  grass: { dr0: 0, dr1: 22, y0: 0.6, y1: 5 },
} satisfies Record<string, Ring>;

const L = (ko: string, en: string): L10n => ({ ko, en });
/** 1루 쪽 구역을 3루 쪽으로 뒤집은 짝을 만든다 */
const pair = (z: Zone, ko3: string, en3: string, note3?: L10n): Zone[] => [
  z,
  { ...z, id: z.id.replace("1b", "3b"), phi: [-z.phi[1], -z.phi[0]], name: L(ko3, en3), note: note3 },
];

const sideName = (side: "1b" | "3b"): L10n => (side === "1b" ? { ko: "1루 쪽", en: "first-base side" } : { ko: "3루 쪽", en: "third-base side" });

export const buildZones = (m: StadiumModel): Zone[] => {
  if (m.zones) return m.zones;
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
  const tier = zone.ring ?? TIERS[zone.level];
  const mid = (zone.phi[0] + zone.phi[1]) / 2;
  // 넓은 내야 구역은 가운데보다 홈 쪽으로 조금 당겨서 대표 좌석을 잡는다
  const phi = Math.abs(mid) < 110 ? mid * 0.8 : mid;
  const t = 0.45;
  const r = bowlRadius(phi) + tier.dr0 + (tier.dr1 - tier.dr0) * t;
  const y = tier.y0 + (tier.y1 - tier.y0) * t + 1.2;
  const rad = (phi * Math.PI) / 180;
  return { x: bowlCenter.x + r * Math.sin(rad), y, z: bowlCenter.z + r * Math.cos(rad) };
};

const homeNote = (team: L10n): L10n => ({ ko: `홈팀(${team.ko}) 응원석`, en: `Home team (${team.en}) cheering section` });
const awayNote: L10n = { ko: "원정팀 응원석", en: "Visiting team cheering section" };

// 고척: 구단 좌석 배치도 기준 (내야 100~400번대, 외야 1~4층 초록 구역, 중앙은 전광판 뒤 빈 곳)
MODELS.gocheok.zones = [
  { id: "g-t", level: 1, phi: [-32, 32], ring: RINGS.premium, kind: "premium", name: L("1층 포수 뒤 테이블석(T·S·D)", "Level 1, table seats behind home (T, S, D)"), note: L("그라운드와 가장 가까운 구역", "Closest seats to the field") },
  ...pair({ id: "g-1b-100", level: 1, phi: [32, 106], ring: RINGS.low, name: L("1루 내야 100번대", "First-base infield, 100s"), note: homeNote(L("키움", "Kiwoom")) }, "3루 내야 100번대", "Third-base infield, 100s", awayNote),
  ...pair({ id: "g-1b-200", level: 2, phi: [36, 96], ring: RINGS.mid, name: L("1루 200번대", "First-base side, 200s") }, "3루 200번대", "Third-base side, 200s"),
  { id: "g-home", level: 3, phi: [-32, 32], ring: { dr0: 11, dr1: 35, y0: 5, y1: 21 }, name: L("포수 뒤 300번대 (310~315)", "Behind home, 300s (310–315)") },
  { id: "g-300", level: 3, phi: [-104, 104], ring: RINGS.upper, name: L("300번대 (내야)", "300s, infield") },
  { id: "g-400", level: 4, phi: [-98, 98], ring: RINGS.top, back: true, name: L("400번대 (맨 위층)", "400s, top level"), note: L("높지만 그라운드 전체가 한눈에 보임", "High up, but you see the whole field") },
  ...pair({ id: "g-1b-of1", level: 1, phi: [114, 172], ring: RINGS.low, name: L("외야 1층 1루 쪽 (101~132)", "Outfield level 1, right (101–132)") }, "외야 1층 3루 쪽 (111~118)", "Outfield level 1, left (111–118)"),
  ...pair({ id: "g-1b-of2", level: 2, phi: [126, 172], ring: RINGS.mid, name: L("외야 2층 1루 쪽 (217~222)", "Outfield level 2, right (217–222)") }, "외야 2층 3루 쪽 (211~216)", "Outfield level 2, left (211–216)"),
  ...pair({ id: "g-1b-of3", level: 3, phi: [138, 173], ring: RINGS.upper, name: L("외야 3층 1루 쪽 (330~334)", "Outfield level 3, right (330–334)") }, "외야 3층 3루 쪽 (323~329)", "Outfield level 3, left (323–329)"),
  ...pair({ id: "g-1b-of4", level: 4, phi: [146, 173], ring: RINGS.top, back: true, name: L("외야 4층 1루 쪽 (431~435)", "Outfield level 4, right (431–435)") }, "외야 4층 3루 쪽 (425~429)", "Outfield level 4, left (425–429)"),
];

// 잠실: 1·2층 내야(100·200번대), 3층 네이비석(300번대), 외야 그린석(400번대) 한 덩어리, 중앙 전광판
MODELS.jamsil.levels = 3;
MODELS.jamsil.zones = [
  { id: "j-tera", level: 1, phi: [-20, 20], ring: RINGS.premium, kind: "premium", name: L("테라존 (프리미엄석)", "Terra Zone (premium)"), note: L("포수 바로 뒤", "Right behind the catcher") },
  ...pair({ id: "j-1b-100", level: 1, phi: [20, 108], ring: { dr0: 0, dr1: 11, y0: 1, y1: 5 }, name: L("1루 100번대 (레드·오렌지석, 익사이팅존)", "First-base 100s (Red, Orange, Exciting Zone)"), note: homeNote(L("LG·두산", "LG and Doosan")) }, "3루 100번대 (레드·오렌지석, 익사이팅존)", "Third-base 100s (Red, Orange, Exciting Zone)", awayNote),
  ...pair({ id: "j-1b-200", level: 2, phi: [0, 104], ring: { dr0: 11, dr1: 33, y0: 5, y1: 19 }, name: L("1루 200번대 (블루·오렌지석)", "First-base 200s (Blue, Orange)") }, "3루 200번대 (블루·오렌지석)", "Third-base 200s (Blue, Orange)"),
  { id: "j-navy", level: 3, phi: [-110, 110], ring: { dr0: 33, dr1: 50, y0: 21, y1: 33 }, back: true, name: L("네이비석 (300번대)", "Navy seats (300s)"), note: L("가장 저렴한 내야석, 그라운드 전체가 보임", "Cheapest infield seats, with a view of the whole field") },
  ...pair({ id: "j-1b-of", level: 1, phi: [112, 175], ring: RINGS.outfield, back: true, name: L("외야 그린석 1루 쪽 (401~411)", "Outfield Green seats, right (401–411)") }, "외야 그린석 3루 쪽 (412~422)", "Outfield Green seats, left (412–422)"),
];

// 인천: 내야 1층(1B~32B, 포수 뒤 V석), 2층 400번대, 외야 블루석과 그린존(잔디)
MODELS.incheon.levels = 2;
MODELS.incheon.zones = [
  { id: "i-v", level: 1, phi: [-22, 22], ring: RINGS.premium, kind: "premium", name: L("포수 뒤 V석", "V seats behind home") },
  { id: "i-home", level: 1, phi: [-28, 28], ring: RINGS.lowBehind, name: L("포수 뒤 1층 (13B~22B)", "Behind home, level 1 (13B–22B)") },
  ...pair({ id: "i-1b-low", level: 1, phi: [28, 110], ring: RINGS.low, name: L("1루 1층 (1B~12B, N석)", "First-base level 1 (1B–12B, N)"), note: homeNote(L("SSG", "SSG")) }, "3루 1층 (23B~32B)", "Third-base level 1 (23B–32B)", awayNote),
  { id: "i-400", level: 2, phi: [-108, 108], ring: { dr0: 26, dr1: 44, y0: 14, y1: 28 }, back: true, name: L("2층 400번대", "Level 2, 400s") },
  { id: "i-of-r", level: 1, phi: [114, 162], ring: RINGS.outfield, back: true, name: L("외야 1루 쪽 (200B번대)", "Right field (200Bs)") },
  { id: "i-of-l", level: 1, phi: [-162, -114], ring: RINGS.outfield, back: true, name: L("외야 3루 쪽 (100B번대)", "Left field (100Bs)") },
  { id: "i-green", level: 1, phi: [-180, -162], ring: RINGS.grass, kind: "grass", name: L("외야 그린존 (잔디)", "Outfield Green Zone (grass)") },
  { id: "i-bbq", level: 1, phi: [162, 180], ring: RINGS.outfield, name: L("외야 바비큐·테라스존", "Outfield barbecue and terrace zone") },
];

// 수원: 내야 응원지정석(100~300번대), 포수 뒤 테이블석, 2층 스카이존(400번대), 외야 대부분이 잔디 자유석
MODELS.suwon.levels = 2;
MODELS.suwon.zones = [
  { id: "s-table", level: 1, phi: [-26, 26], ring: { dr0: 0, dr1: 22, y0: 0.8, y1: 9 }, kind: "premium", name: L("포수 뒤 테이블석", "Table seats behind home"), note: L("포수뒤·중앙테이블석", "Behind-home and center table seats") },
  ...pair({ id: "s-1b", level: 1, phi: [26, 112], ring: RINGS.low, name: L("1루 응원지정석 (100~300번대)", "First-base cheering seats (100s–300s)"), note: homeNote(L("KT", "KT")) }, "3루 응원지정석 (100~300번대)", "Third-base cheering seats (100s–300s)", awayNote),
  { id: "s-sky", level: 2, phi: [-116, 116], ring: { dr0: 23, dr1: 40, y0: 12, y1: 25 }, back: true, name: L("스카이존 (400번대)", "Sky Zone (400s)") },
  ...pair({ id: "s-1b-grass", level: 1, phi: [114, 172], ring: RINGS.grass, kind: "grass", name: L("외야 잔디 자유석 1루 쪽", "Outfield grass, right") }, "외야 잔디 자유석 3루 쪽", "Outfield grass, left"),
  { id: "s-terrace", level: 1, phi: [172, 188], ring: RINGS.outfield, name: L("외야 테라스석", "Outfield terrace") },
  { id: "s-camp", level: 2, phi: [100, 118], ring: { dr0: 40, dr1: 52, y0: 24, y1: 30 }, back: true, name: L("캠핑존", "Camping zone") },
];

// 대구: 팔각형, 1층 내야·포수 뒤 테이블석, SKY 상단 지정석이 바깥을 감싸고, 외야는 3루 쪽 지정석과 1루 쪽 잔디 구역
MODELS.daegu.levels = 2;
MODELS.daegu.zones = [
  { id: "d-t", level: 1, phi: [-22, 22], ring: RINGS.premium, kind: "premium", name: L("포수 뒤 테이블석", "Table seats behind home") },
  { id: "d-home", level: 1, phi: [-28, 28], ring: RINGS.lowBehind, name: L("중앙 지정석", "Center reserved seats") },
  ...pair({ id: "d-1b", level: 1, phi: [28, 110], ring: RINGS.low, name: L("1루 내야 1층", "First-base infield, level 1"), note: awayNote }, "3루 내야 1층", "Third-base infield, level 1", homeNote(L("삼성", "Samsung"))),
  { id: "d-sky", level: 2, phi: [-112, 112], ring: { dr0: 26, dr1: 42, y0: 14, y1: 27 }, back: true, name: L("SKY 상단 지정석 (1루·중앙·3루)", "SKY upper seats (first base, center, third base)") },
  { id: "d-lf", level: 1, phi: [-170, -114], ring: RINGS.outfield, back: true, name: L("3루 외야석", "Left-field seats") },
  { id: "d-rf", level: 1, phi: [114, 168], ring: RINGS.grass, kind: "grass", name: L("1루 외야 잔디 구역", "Right-field grass area") },
];

// 광주: 1층 내야(K9·K8·K5, 챔피언석), 3·4층 스카이박스·파티석, 5층 500번대가 바깥을 감싸고, 외야석과 외야 테이블석
MODELS.gwangju.levels = 3;
MODELS.gwangju.levelNames = { 1: { ko: "1층", en: "Level 1" }, 2: { ko: "3·4층", en: "Levels 3–4" }, 3: { ko: "5층", en: "Level 5" } };
MODELS.gwangju.zones = [
  { id: "k-champ", level: 1, phi: [-20, 20], ring: RINGS.premium, kind: "premium", name: L("챔피언석 (포수 뒤)", "Champion seats behind home"), note: L("홈플레이트에서 약 18.5m", "About 18.5 m from home plate") },
  { id: "k-k9", level: 1, phi: [-30, 30], ring: RINGS.lowBehind, name: L("중앙 테이블석·K9", "Center table seats and K9") },
  ...pair({ id: "k-1b", level: 1, phi: [30, 112], ring: RINGS.low, name: L("1루 내야 (101~112)", "First-base infield (101–112)"), note: awayNote }, "3루 내야 (113~127, K8·K5)", "Third-base infield (113–127, K8, K5)", homeNote(L("KIA", "KIA"))),
  { id: "k-sky", level: 2, phi: [-114, 114], ring: RINGS.mid, name: L("스카이박스·파티석", "Suites and party seats") },
  { id: "k-500", level: 3, phi: [-118, 118], ring: { dr0: 35, dr1: 50, y0: 24, y1: 36 }, back: true, name: L("5층 500번대", "Level 5, 500s") },
  ...pair({ id: "k-1b-of", level: 1, phi: [116, 176], ring: RINGS.outfield, name: L("1루 외야석", "Right-field bleachers") }, "3루 외야석", "Left-field bleachers"),
];

// 사직: 1층 필드석(애비뉴엘·중앙탁자·내야필드), 2층 상단석(중앙상단·내야상단), 외야 700·900번대
MODELS.sajik.levels = 2;
MODELS.sajik.zones = [
  { id: "b-ave", level: 1, phi: [-16, 16], ring: RINGS.premium, kind: "premium", name: L("애비뉴엘석 (012·013)", "Avenuel seats (012, 013)"), note: L("포수 바로 뒤 그라운드 높이", "Field level right behind the catcher") },
  { id: "b-table", level: 1, phi: [-34, 34], ring: RINGS.lowBehind, name: L("중앙탁자석 (021~044)", "Center table seats (021–044)") },
  ...pair({ id: "b-1b-field", level: 1, phi: [34, 112], ring: RINGS.low, name: L("1루 내야필드석 (111~127)", "First-base field seats (111–127)"), note: homeNote(L("롯데", "Lotte")) }, "3루 내야필드석 (311~327)", "Third-base field seats (311–327)", awayNote),
  { id: "b-center-up", level: 2, phi: [-34, 34], ring: RINGS.mid, back: true, name: L("중앙상단석 (051~057)", "Center upper seats (051–057)") },
  ...pair({ id: "b-1b-up", level: 2, phi: [34, 110], ring: RINGS.mid, back: true, name: L("1루 내야상단석 (131~143)", "First-base upper seats (131–143)") }, "3루 내야상단석 (331~343)", "Third-base upper seats (331–343)"),
  { id: "b-rf", level: 1, phi: [112, 172], ring: RINGS.outfield, back: true, name: L("1루 외야석 (921~942)", "Right-field seats (921–942)") },
  { id: "b-lf", level: 1, phi: [-172, -126], ring: RINGS.outfield, back: true, name: L("3루 외야석 (721~734)", "Left-field seats (721–734)") },
  { id: "b-rocket", level: 1, phi: [-126, -110], ring: RINGS.outfield, name: L("로케트배터리존", "Rocket Battery Zone") },
];

// 창원: 1층 내야·포수 뒤 프리미엄 테이블석, 2층 200번대, 3·4층 스카이박스·하이뷰, 외야는 3루 쪽 잔디석과 1루 쪽 외야석
MODELS.changwon.levels = 3;
MODELS.changwon.levelNames = { 3: { ko: "3·4층", en: "Levels 3–4" } };
MODELS.changwon.zones = [
  { id: "c-prem", level: 1, phi: [-18, 18], ring: RINGS.premium, kind: "premium", name: L("프리미엄 테이블석 (112~114)", "Premium table seats (112–114)"), note: L("첫 줄이 그라운드와 같은 높이", "First row is level with the field") },
  { id: "c-table", level: 1, phi: [-34, 34], ring: RINGS.lowBehind, name: L("포수 뒤 테이블석", "Table seats behind home") },
  ...pair({ id: "c-1b", level: 1, phi: [34, 112], ring: RINGS.low, name: L("1루 내야 (101~110)", "First-base infield (101–110)"), note: homeNote(L("NC", "NC")) }, "3루 내야 (115~125)", "Third-base infield (115–125)", awayNote),
  { id: "c-200", level: 2, phi: [-100, 100], ring: RINGS.mid, name: L("2층 200번대", "Level 2, 200s") },
  { id: "c-sky", level: 3, phi: [-92, 92], ring: { dr0: 35, dr1: 46, y0: 23, y1: 31 }, back: true, name: L("3·4층 스카이박스·하이뷰 테이블", "Levels 3–4 suites and high-view tables") },
  { id: "c-bbq", level: 1, phi: [-118, -108], ring: RINGS.lowBehind, name: L("바베큐석 (126·127)", "Barbecue seats (126, 127)") },
  { id: "c-grass", level: 1, phi: [-170, -122], ring: RINGS.grass, kind: "grass", name: L("외야 잔디석 (129)", "Outfield grass (129)") },
  { id: "c-rf", level: 1, phi: [114, 172], ring: RINGS.outfield, back: true, name: L("1루 외야석 (130~138)", "Right-field seats (130–138)") },
];

// 대전: 1층 101~124, 포수 후면석 100A~C, 2층 200번대, 3층 스카이박스, 4층 400번대, 외야 잔디석(500)과 외야지정석(501~509), 우측 몬스터월
MODELS.daejeon.levels = 4;
MODELS.daejeon.zones = [
  { id: "h-100", level: 1, phi: [-26, 26], ring: { dr0: 0, dr1: 18, y0: 0.8, y1: 7 }, kind: "premium", name: L("포수 후면석·중앙탁자석 (100A~C)", "Behind-home and center table seats (100A–C)") },
  ...pair({ id: "h-1b", level: 1, phi: [26, 112], ring: RINGS.low, name: L("1루 1층 (101~112)", "First-base level 1 (101–112)"), note: homeNote(L("한화", "Hanwha")) }, "3루 1층 (113~124)", "Third-base level 1 (113–124)", awayNote),
  { id: "h-200", level: 2, phi: [-104, 104], ring: RINGS.mid, name: L("2층 200번대", "Level 2, 200s") },
  { id: "h-sky", level: 3, phi: [-100, 100], ring: { dr0: 35, dr1: 40, y0: 23, y1: 26 }, name: L("3층 스카이박스", "Level 3, sky boxes") },
  { id: "h-400", level: 4, phi: [-106, 106], ring: { dr0: 40, dr1: 55, y0: 28, y1: 40 }, back: true, name: L("4층 400번대", "Level 4, 400s") },
  { id: "h-grass", level: 1, phi: [-168, -118], ring: RINGS.grass, kind: "grass", name: L("외야 잔디석 (500)", "Outfield grass (500)") },
  { id: "h-of", level: 1, phi: [150, 205], ring: RINGS.outfield, back: true, name: L("외야지정석 (501~509)", "Outfield reserved seats (501–509)"), note: L("1루 쪽 외야는 높이 8m 몬스터월", "Right field has the 8 m Monster Wall") },
];
