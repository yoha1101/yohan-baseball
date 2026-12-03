import type { L10n, Team, TeamSectionKey, TicketInfo } from "./types";

// 초안 (2026-12-03): 공개 자료와 언론 보도 기준. 요한 검수 후 lastVerified 입력
// 확인되지 않은 항목(마스코트 이름 등)은 비워두고 "준비 중"으로 표시한다

const ticketlink: L10n = { ko: "티켓링크", en: "Ticketlink" };
const nol: L10n = { ko: "NOL 티켓", en: "NOL Ticket" };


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
    youtube: "https://www.youtube.com/@bearstv1982",
    tickets: { vendor: nol, url: "https://nol.yanolja.com/ticket/genre/sports/bears", open: { ko: "경기 7일 전 오전 11시 (베어스클럽 유료회원 선예매 오전 10시)", en: "11 a.m., 7 days before the game (Bears Club paid members: 10 a.m. presale)" } },
    sections: {
      history: {
        ko: "1982년 KBO 리그 출범과 함께 OB 베어스로 창단했고, 그해 원년 우승을 차지했어요. 1999년부터 두산 베어스라는 이름을 쓰고 있어요.\n한국시리즈 우승은 1982, 1995, 2001, 2015, 2016, 2019년 모두 6번이에요. 2015년부터 7년 연속 한국시리즈에 진출한 기록도 있어요.",
        en: "Founded in 1982 as the OB Bears, the club won the KBO's very first championship that year. It has played as the Doosan Bears since 1999.\nIt has won the Korean Series six times: 1982, 1995, 2001, 2015, 2016 and 2019, and reached seven straight Korean Series from 2015.",
      },
      highlights: {
        ko: "KBO 원년(1982) 우승팀이에요.\n2015년부터 2021년까지 7년 연속 한국시리즈에 올라 KBO 최장 연속 진출 기록을 세웠어요.\n2군에서 꾸준히 좋은 선수를 길러낸다는 뜻의 '화수분 야구'로 불려요.",
        en: "The KBO's very first champion in 1982.\nReached seven straight Korean Series from 2015 to 2021, a KBO record.\nKnown for a farm system that keeps producing talent, nicknamed \"bottomless-pot baseball\".",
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
      highlights: {
        ko: "1990년, 1994년, 2023년, 2025년 네 번 모두 정규시즌과 한국시리즈를 함께 우승한 통합 우승이에요.\n2024 시즌 약 139만 명으로 국내 프로스포츠 단일 구단 최다 관중 기록을 세웠어요.\n가을야구 때 입는 '유광점퍼'가 팀의 상징이에요.",
        en: "All four of its titles (1990, 1994, 2023, 2025) came with the regular-season crown too.\nDrew about 1.39 million fans in 2024, a Korean pro-sports record for a single team.\nThe shiny \"yugwang\" jacket fans wear in the postseason is the team's icon.",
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
    youtube: "https://www.youtube.com/@heroesbaseballclub",
    tickets: { vendor: nol, url: "https://nol.yanolja.com/ticket/genre/sports/heroes", open: { ko: "경기 7일 전 오후 2시 (연간회원 선예매 오전 11시, 히어로 멤버십 낮 12시)", en: "2 p.m., 7 days before the game (season members: 11 a.m., Hero membership: noon)" } },
    sections: {
      history: {
        ko: "2008년 현대 유니콘스 선수단을 이어받아 창단한 팀이에요. 넥센 히어로즈(2010~2018)를 거쳐 2019년부터 키움 히어로즈라는 이름을 쓰고 있어요.\n2016년부터 국내 유일의 돔구장인 고척스카이돔을 홈으로 쓰고 있어요.",
        en: "Founded in 2008, taking over the Hyundai Unicorns' roster. After playing as the Nexen Heroes (2010 to 2018), it became the Kiwoom Heroes in 2019.\nSince 2016 it has played at Gocheok Sky Dome, Korea's only domed ballpark.",
      },
      highlights: {
        ko: "강정호, 박병호, 김하성, 이정후, 김혜성 등 메이저리그에 진출한 선수를 가장 많이 배출한 KBO 구단 중 하나예요.\n국내 유일의 돔구장을 홈으로 써서 비가 와도 경기가 열려요.",
        en: "One of the KBO clubs that has sent the most players to MLB, including Kang Jung-ho, Park Byung-ho, Kim Ha-seong, Lee Jung-hoo and Kim Hye-seong.\nPlays in Korea's only dome, so rain never stops a home game.",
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
    youtube: "https://www.youtube.com/@SSGLANDERS",
    tickets: { vendor: { ko: "SSG닷컴 (랜더스 앱)", en: "SSG.com (Landers app)" }, url: "https://ticket.ssg.com", open: null },
    sections: {
      history: {
        ko: "2000년 SK 와이번스로 창단했고, 2021년 신세계그룹이 인수하면서 SSG 랜더스가 됐어요.\n한국시리즈 우승은 SK 시절 2007, 2008, 2010, 2018년과 SSG가 된 뒤 2022년까지 모두 5번이에요.",
        en: "Founded in 2000 as the SK Wyverns, the club became the SSG Landers when Shinsegae Group bought it in 2021.\nIt has won the Korean Series five times: 2007, 2008, 2010 and 2018 as SK, and 2022 as SSG.",
      },
      highlights: {
        ko: "2022년 개막일부터 마지막 날까지 한 번도 1위를 놓치지 않고 우승해, KBO 최초의 '와이어 투 와이어' 통합 우승을 차지했어요.\n간판타자 최정은 KBO 통산 홈런 1위예요.",
        en: "In 2022 it led the league from opening day to the last day and then won the Korean Series, the KBO's first wire-to-wire title.\nIts star Choi Jeong holds the KBO career home run record.",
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
    youtube: "https://www.youtube.com/@ktwiztv",
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/62", open: null },
    sections: {
      history: {
        ko: "2013년 창단해 2015년부터 1군에 참가한 KBO의 10번째 구단이에요.\n2021년 첫 한국시리즈 우승을 차지했어요. 2026 시즌에는 정규시즌 1위에 올랐어요.",
        en: "Founded in 2013, KT joined the top league in 2015 as the KBO's 10th club.\nIt won its first Korean Series in 2021, and finished first in the 2026 regular season.",
      },
      highlights: {
        ko: "1군 진입 7년 만인 2021년, 정규시즌 1위에 이어 한국시리즈를 4전 전승으로 끝내며 통합 우승을 차지했어요.\n2026 시즌 정규시즌 1위에 올랐어요.",
        en: "In 2021, just seven seasons after joining the top league, it won the regular season and swept the Korean Series 4–0.\nFinished first in the 2026 regular season.",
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
    youtube: "https://www.youtube.com/@HanwhaEagles_official",
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/63", open: { ko: "경기 7일 전 오전 11시", en: "11 a.m., 7 days before the game" } },
    sections: {
      history: {
        ko: "1986년 빙그레 이글스로 창단했고, 1994년부터 한화 이글스라는 이름을 쓰고 있어요.\n1999년 한국시리즈 우승을 차지했어요. 2025 시즌부터 새 구장인 대전 한화생명볼파크를 쓰고 있어요.",
        en: "Founded in 1986 as the Binggrae Eagles, the club has been the Hanwha Eagles since 1994.\nIt won the Korean Series in 1999. It moved into the new Daejeon Hanwha Life Ballpark in 2025.",
      },
      highlights: {
        ko: "송진우의 KBO 통산 최다승(210승), 장종훈, 류현진 등 KBO를 대표하는 선수들이 거쳐 간 팀이에요. 류현진은 2006년 데뷔 첫해 신인왕과 MVP를 동시에 받았어요.\n2026 시즌 홈경기 매진 횟수와 좌석 점유율 모두 리그 최상위권이에요.",
        en: "Home to KBO legends such as Song Jin-woo (KBO career wins record, 210), Jang Jong-hoon and Ryu Hyun-jin, who won both Rookie of the Year and MVP in his 2006 debut season.\nIn 2026 it ranked at the top of the league in sellouts and seat occupancy.",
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
    youtube: "https://www.youtube.com/@lionstv1982",
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/57", open: { ko: "경기 7일 전 오전 11시", en: "11 a.m., 7 days before the game" } },
    sections: {
      history: {
        ko: "1982년 KBO 원년부터 한 번도 이름을 바꾸지 않은 팀이에요.\n2011~2014년 한국시리즈 4연패로 '삼성 왕조'를 이뤘고, 2026년에는 12년 만에 통산 9번째 우승을 차지했어요.",
        en: "A KBO founding club in 1982 that has never changed its name.\nIt built a dynasty with four straight Korean Series titles from 2011 to 2014, and in 2026 won its ninth title, its first in 12 years.",
      },
      highlights: {
        ko: "2011년부터 2014년까지 한국시리즈 4년 연속 통합 우승을 차지했어요.\n2003년 이승엽이 친 56홈런은 당시 아시아 단일 시즌 최다 홈런 기록이었어요.\n2026년 12년 만에 다시 정상에 올랐어요.",
        en: "Won four straight combined titles from 2011 to 2014.\nLee Seung-yuop's 56 home runs in 2003 were an Asian single-season record at the time.\nBack on top in 2026 for the first time in 12 years.",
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
    youtube: "https://www.youtube.com/@ncdinos",
    tickets: { vendor: { ko: "NC 다이노스 앱·홈페이지", en: "NC Dinos app and website" }, url: "https://www.ncdinos.com", open: null },
    sections: {
      history: {
        ko: "2011년 창단해 2013년부터 1군에 참가한 KBO의 9번째 구단이에요.\n2020년 정규시즌과 한국시리즈를 모두 우승하며 첫 통합 우승을 차지했어요. 2019년부터 창원NC파크를 홈으로 쓰고 있어요.",
        en: "Founded in 2011, NC joined the top league in 2013 as the KBO's 9th club.\nIt won both the regular season and the Korean Series in 2020. Its home since 2019 is Changwon NC Park.",
      },
      highlights: {
        ko: "1군 진입 8년 만인 2020년, 정규시즌과 한국시리즈를 모두 우승하며 첫 통합 우승을 차지했어요.\n2026 시즌권 판매가 전년 대비 158% 늘어 구단 역대 최다를 기록했어요.",
        en: "In 2020, eight seasons after joining the top league, it won both the regular season and the Korean Series.\nSeason-ticket sales for 2026 rose 158% to a club record.",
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
    youtube: "https://www.youtube.com/@giantstv",
    tickets: { vendor: { ko: "롯데 자이언츠 앱·홈페이지", en: "Lotte Giants app and website" }, url: "https://www.giantsclub.com", open: null },
    sections: {
      history: {
        ko: "1982년 KBO 원년부터 롯데 자이언츠라는 이름을 지켜온 팀이에요.\n한국시리즈 우승은 1984년과 1992년 2번이에요. 부산의 열정적인 응원 덕분에 '구도(야구의 도시) 부산'의 상징으로 꼽혀요.",
        en: "A KBO founding club that has played as the Lotte Giants since 1982.\nIt won the Korean Series in 1984 and 1992. Its passionate fans have made Busan known as Korea's baseball city.",
      },
      highlights: {
        ko: "1984년 한국시리즈에서 최동원이 혼자 4승을 거두며 우승을 이끈 이야기는 KBO의 전설로 남아 있어요.\n사직야구장은 '세계에서 가장 큰 노래방'이라고 불릴 만큼 응원 열기가 뜨거워요.",
        en: "In the 1984 Korean Series, Choi Dong-won won four games by himself to deliver the title, a KBO legend.\nSajik is nicknamed \"the world's biggest karaoke room\" for its singing crowds.",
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
    youtube: "https://www.youtube.com/@kiatigerstv",
    tickets: { vendor: ticketlink, url: "https://www.ticketlink.co.kr/sports/137/58", open: { ko: "경기 7일 전 오전 11시", en: "11 a.m., 7 days before the game" } },
    sections: {
      history: {
        ko: "1982년 해태 타이거즈로 창단했고, 2001년 KIA가 인수해 KIA 타이거즈가 됐어요.\n해태 시절 9번, KIA가 된 뒤 2009, 2017, 2024년 3번을 더해 한국시리즈 우승이 모두 12번으로 KBO 최다예요.",
        en: "Founded in 1982 as the Haitai Tigers, the club became the KIA Tigers in 2001.\nIt won nine Korean Series as Haitai and three more as KIA (2009, 2017, 2024), for a KBO-record 12 titles.",
      },
      highlights: {
        ko: "한국시리즈에 12번 올라 12번 모두 우승했어요. KBO 최다 우승 기록이에요.\n선동열, 이종범 같은 KBO 최고의 스타들이 뛴 팀이고, 2024년에는 김도영이 정규시즌 MVP를 받았어요.",
        en: "It has reached the Korean Series 12 times and won all 12, the most titles in the KBO.\nHome to icons like Sun Dong-yeol and Lee Jong-beom, and Kim Do-yeong was the 2024 MVP.",
      },
    },
  }),
];

export const getTeam = (slug: string) => teams.find((t) => t.slug === slug);
export const teamsAtStadium = (stadiumSlug: string) =>
  teams.filter((t) => t.stadiumSlug === stadiumSlug);
