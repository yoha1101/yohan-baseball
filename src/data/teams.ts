import type { L10n, Team, TeamSectionKey, TicketInfo } from "./types";

// 초안 (2026-12-03): 공개 자료와 언론 보도 기준. 요한 검수 후 lastVerified 입력
// 확인되지 않은 항목(마스코트 이름 등)은 비워두고 "준비 중"으로 표시한다

const TICKETLINK = "https://www.ticketlink.co.kr/sports/137";
const ticketlink: L10n = { ko: "티켓링크", en: "Ticketlink" };
const nol: L10n = { ko: "NOL 티켓", en: "NOL Ticket" };

// 채널 주소를 확인한 팀은 채널 링크, 아직인 팀은 유튜브 검색 링크
const ytSearch = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

const make = (
  t: Omit<Team, "sport" | "league" | "lastVerified" | "sections" | "tickets"> & {
    tickets: TicketInfo;
    sections: Partial<Record<TeamSectionKey, L10n>>;
  },
): Team => ({
  ...t,
  sport: "baseball",
  league: "kbo",
  lastVerified: null,
});

export const teams: Team[] = [
  make({
    slug: "doosan-bears",
    name: { ko: "두산 베어스", en: "Doosan Bears" },
    cityId: "seoul",
    stadiumSlug: "jamsil",
    color: "#1A1748",
    officialUrl: "https://www.doosanbears.com",
    youtube: ytSearch("BEARS TV 두산베어스"),
    tickets: { vendor: nol, url: "https://nol.yanolja.com/ticket/genre/sports/bears", open: { ko: "경기 7일 전 오전 11시 (베어스클럽 유료회원 선예매 오전 10시)", en: "11 a.m., 7 days before the game (Bears Club paid members: 10 a.m. presale)" } },
    sections: {
      history: {
        ko: "1982년 KBO 리그 출범과 함께 OB 베어스로 창단했고, 그해 원년 우승을 차지했어요. 1999년부터 두산 베어스라는 이름을 쓰고 있어요.\n한국시리즈 우승은 1982, 1995, 2001, 2015, 2016, 2019년 모두 6번이에요. 2015년부터 7년 연속 한국시리즈에 진출한 기록도 있어요.",
        en: "Founded in 1982 as the OB Bears, the club won the KBO's very first championship that year. It has played as the Doosan Bears since 1999.\nIt has won the Korean Series six times: 1982, 1995, 2001, 2015, 2016 and 2019, and reached seven straight Korean Series from 2015.",
      },
      cheering: {
        ko: "잠실을 LG와 함께 쓰는 '한 지붕 두 가족'이라, 두 팀이 맞붙는 잠실 더비는 1루와 3루 응원석이 마주 보고 응원하는 라이벌전이에요.",
        en: "Doosan shares Jamsil with LG. When the two meet in the \"Jamsil derby\", the cheering sections face each other across the field.",
      },
    },
  }),
  make({
    slug: "lg-twins",
    name: { ko: "LG 트윈스", en: "LG Twins" },
    cityId: "seoul",
    stadiumSlug: "jamsil",
    color: "#C30452",
    officialUrl: "https://www.lgtwins.com",
    youtube: "https://www.youtube.com/LGTwinsTV",
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/59", open: { ko: "경기 7일 전 오전 11시 (연간회원 선예매 8일 전 오후 2시)", en: "11 a.m., 7 days before the game (season members: 2 p.m., 8 days before)" } },
    sections: {
      history: {
        ko: "1982년 창단한 MBC 청룡을 LG가 인수해 1990년 LG 트윈스가 됐어요. 창단 첫해인 1990년에 바로 우승했어요.\n한국시리즈 우승은 1990, 1994, 2023, 2025년 모두 4번이에요. 2023년에는 29년 만에 우승했고, 2025년에는 정규시즌과 한국시리즈를 모두 우승했어요.",
        en: "LG bought the MBC Blue Dragons, a 1982 founding club, and relaunched it as the LG Twins in 1990, winning the title in its very first season.\nIt has won the Korean Series four times: 1990, 1994, 2023 and 2025. The 2023 win ended a 29-year wait, and in 2025 it won both the regular season and the Korean Series.",
      },
      mascot: {
        ko: "쌍둥이 캐릭터 '럭키'가 대표 마스코트예요.",
        en: "The twin character Lucky is the team's best-known mascot.",
      },
      cheering: {
        ko: "홈경기 때는 1루 쪽이 LG 응원석이에요.\n2024 시즌에 국내 프로스포츠 단일 구단 최다 관중 기록(약 139만 명)을 세웠어요.",
        en: "At home games, LG fans sit on the first-base side.\nIn 2024 the club set a Korean pro-sports attendance record for a single team (about 1.39 million fans).",
      },
    },
  }),
  make({
    slug: "kiwoom-heroes",
    name: { ko: "키움 히어로즈", en: "Kiwoom Heroes" },
    cityId: "seoul",
    stadiumSlug: "gocheok",
    color: "#820024",
    officialUrl: "https://www.heroesbaseball.co.kr",
    youtube: ytSearch("키움히어로즈 공식 유튜브"),
    tickets: { vendor: nol, url: "https://nol.yanolja.com/ticket/genre/sports/heroes", open: { ko: "경기 7일 전 오후 2시 (연간회원 선예매 오전 11시, 히어로 멤버십 낮 12시)", en: "2 p.m., 7 days before the game (season members: 11 a.m., Hero membership: noon)" } },
    sections: {
      history: {
        ko: "2008년 현대 유니콘스 선수단을 이어받아 창단한 팀이에요. 넥센 히어로즈(2010~2018)를 거쳐 2019년부터 키움 히어로즈라는 이름을 쓰고 있어요.\n2016년부터 국내 유일의 돔구장인 고척스카이돔을 홈으로 쓰고 있어요. 아직 한국시리즈 우승은 없어요.",
        en: "Founded in 2008, taking over the Hyundai Unicorns' roster. After playing as the Nexen Heroes (2010 to 2018), it became the Kiwoom Heroes in 2019.\nSince 2016 it has played at Gocheok Sky Dome, Korea's only domed ballpark. It has yet to win the Korean Series.",
      },
    },
  }),
  make({
    slug: "ssg-landers",
    name: { ko: "SSG 랜더스", en: "SSG Landers" },
    cityId: "incheon",
    stadiumSlug: "incheon",
    color: "#CE0E2D",
    officialUrl: "https://www.ssglanders.com",
    youtube: ytSearch("SSG랜더스 쓱튜브"),
    tickets: { vendor: { ko: "SSG닷컴 (랜더스 앱)", en: "SSG.com (Landers app)" }, url: "https://ticket.ssg.com", open: null },
    sections: {
      history: {
        ko: "2000년 SK 와이번스로 창단했고, 2021년 신세계그룹이 인수하면서 SSG 랜더스가 됐어요.\n한국시리즈 우승은 SK 시절 2007, 2008, 2010, 2018년과 SSG가 된 뒤 2022년까지 모두 5번이에요.",
        en: "Founded in 2000 as the SK Wyverns, the club became the SSG Landers when Shinsegae Group bought it in 2021.\nIt has won the Korean Series five times: 2007, 2008, 2010 and 2018 as SK, and 2022 as SSG.",
      },
      mascot: {
        ko: "대표 마스코트는 '랜디'예요.",
        en: "The team's main mascot is Landy.",
      },
      cheering: {
        ko: "SSG 팬들은 '쓱'에서 따온 '으쓱이'라는 애칭으로 불려요.",
        en: "SSG fans call themselves \"Eusseugi\", a playful nickname from the way \"SSG\" sounds in Korean.",
      },
    },
  }),
  make({
    slug: "kt-wiz",
    name: { ko: "KT 위즈", en: "KT Wiz" },
    cityId: "suwon",
    stadiumSlug: "suwon",
    color: "#222222",
    officialUrl: "https://www.ktwiz.co.kr",
    youtube: ytSearch("kt wiz 위즈TV"),
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/62", open: null },
    sections: {
      history: {
        ko: "2013년 창단해 2015년부터 1군에 참가한 KBO의 10번째 구단이에요.\n2021년 첫 한국시리즈 우승을 차지했어요. 2026 시즌에는 정규시즌 1위에 올랐고, 한국시리즈에서는 삼성에 져 준우승했어요.",
        en: "Founded in 2013, KT joined the top league in 2015 as the KBO's 10th club.\nIt won its first Korean Series in 2021. In 2026 it finished first in the regular season and lost the Korean Series to Samsung.",
      },
      mascot: {
        ko: "마스코트는 '빅'과 '또리'예요.",
        en: "The mascots are Vic and Ddory.",
      },
      cheering: {
        ko: "여름마다 응원석에 물을 뿌리는 워터 페스티벌이 열려요.",
        en: "Every summer the Water Festival soaks the cheering sections.",
      },
    },
  }),
  make({
    slug: "hanwha-eagles",
    name: { ko: "한화 이글스", en: "Hanwha Eagles" },
    cityId: "daejeon",
    stadiumSlug: "daejeon",
    color: "#F37321",
    officialUrl: "https://www.hanwhaeagles.co.kr",
    youtube: ytSearch("Eagles TV 한화이글스"),
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/63", open: { ko: "경기 7일 전 오전 11시", en: "11 a.m., 7 days before the game" } },
    sections: {
      history: {
        ko: "1986년 빙그레 이글스로 창단했고, 1994년부터 한화 이글스라는 이름을 쓰고 있어요.\n1999년 한국시리즈 우승을 차지했고, 2025년에는 한국시리즈에 올라 준우승했어요. 2025 시즌부터 새 구장인 대전 한화생명볼파크를 쓰고 있어요.",
        en: "Founded in 1986 as the Binggrae Eagles, the club has been the Hanwha Eagles since 1994.\nIt won the Korean Series in 1999 and reached it again in 2025, finishing runner-up. It moved into the new Daejeon Hanwha Life Ballpark in 2025.",
      },
    },
  }),
  make({
    slug: "samsung-lions",
    name: { ko: "삼성 라이온즈", en: "Samsung Lions" },
    cityId: "daegu",
    stadiumSlug: "daegu",
    color: "#074CA1",
    officialUrl: "https://www.samsunglions.com",
    youtube: ytSearch("LionsTV 삼성라이온즈"),
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/57", open: { ko: "경기 7일 전 오전 11시", en: "11 a.m., 7 days before the game" } },
    sections: {
      history: {
        ko: "1982년 KBO 원년부터 한 번도 이름을 바꾸지 않은 팀이에요.\n2011~2014년 한국시리즈 4연패로 '삼성 왕조'를 이뤘고, 2026년에는 정규시즌 1위 KT를 4승 1패로 꺾고 12년 만에 통산 9번째 우승을 차지했어요.",
        en: "A KBO founding club in 1982 that has never changed its name.\nIt built a dynasty with four straight Korean Series titles from 2011 to 2014, and in 2026 beat regular-season winner KT 4 games to 1 for its ninth title and first in 12 years.",
      },
    },
  }),
  make({
    slug: "nc-dinos",
    name: { ko: "NC 다이노스", en: "NC Dinos" },
    cityId: "changwon",
    stadiumSlug: "changwon",
    color: "#315288",
    officialUrl: "https://www.ncdinos.com",
    youtube: ytSearch("NC다이노스 공식 유튜브"),
    tickets: { vendor: { ko: "NC 다이노스 앱·홈페이지", en: "NC Dinos app and website" }, url: "https://www.ncdinos.com", open: null },
    sections: {
      history: {
        ko: "2011년 창단해 2013년부터 1군에 참가한 KBO의 9번째 구단이에요.\n2020년 정규시즌과 한국시리즈를 모두 우승하며 첫 통합 우승을 차지했어요. 2019년부터 창원NC파크를 홈으로 쓰고 있어요.",
        en: "Founded in 2011, NC joined the top league in 2013 as the KBO's 9th club.\nIt won both the regular season and the Korean Series in 2020. Its home since 2019 is Changwon NC Park.",
      },
    },
  }),
  make({
    slug: "lotte-giants",
    name: { ko: "롯데 자이언츠", en: "Lotte Giants" },
    cityId: "busan",
    stadiumSlug: "sajik",
    color: "#041E42",
    officialUrl: "https://www.giantsclub.com",
    youtube: ytSearch("롯데자이언츠 Giants TV"),
    tickets: { vendor: { ko: "롯데 자이언츠 앱·홈페이지", en: "Lotte Giants app and website" }, url: "https://www.giantsclub.com", open: null },
    sections: {
      history: {
        ko: "1982년 KBO 원년부터 롯데 자이언츠라는 이름을 지켜온 팀이에요.\n한국시리즈 우승은 1984년과 1992년 2번이에요. 부산의 열정적인 응원 덕분에 '구도(야구의 도시) 부산'의 상징으로 꼽혀요.",
        en: "A KBO founding club that has played as the Lotte Giants since 1982.\nIt won the Korean Series in 1984 and 1992. Its passionate fans have made Busan known as Korea's baseball city.",
      },
    },
  }),
  make({
    slug: "kia-tigers",
    name: { ko: "KIA 타이거즈", en: "KIA Tigers" },
    cityId: "gwangju",
    stadiumSlug: "gwangju",
    color: "#EA0029",
    officialUrl: "https://www.tigers.co.kr",
    youtube: ytSearch("KIA타이거즈 공식 유튜브"),
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/58", open: { ko: "경기 7일 전 오전 11시", en: "11 a.m., 7 days before the game" } },
    sections: {
      history: {
        ko: "1982년 해태 타이거즈로 창단했고, 2001년 KIA가 인수해 KIA 타이거즈가 됐어요.\n해태 시절 9번, KIA가 된 뒤 2009, 2017, 2024년 3번을 더해 한국시리즈 우승이 모두 12번으로 KBO 최다예요.",
        en: "Founded in 1982 as the Haitai Tigers, the club became the KIA Tigers in 2001.\nIt won nine Korean Series as Haitai and three more as KIA (2009, 2017, 2024), for a KBO-record 12 titles.",
      },
    },
  }),
];

export const getTeam = (slug: string) => teams.find((t) => t.slug === slug);
export const teamsAtStadium = (stadiumSlug: string) =>
  teams.filter((t) => t.stadiumSlug === stadiumSlug);
