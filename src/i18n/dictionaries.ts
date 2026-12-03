import type { Locale } from "@/data/types";

const ko = {
  nav: { stadiums: "구장", teams: "팀", guide: "외국인 가이드" },
  langSwitch: "English",
  home: {
    title: "어느 도시로 가세요?",
    lead: "도시를 고르면 그 도시 야구장 가는 법, 주차, 좌석, 먹거리를 볼 수 있어요.",
    boardCaption: "KBO 9개 구장",
    mapLabel: "KBO 구장 위치 지도. 점을 누르면 구장 가이드로 이동해요.",
    homeTeams: "홈팀",
    teamsTitle: "응원하는 팀이 있다면",
    guideTitle: "한국 야구가 처음인 외국인이라면",
    guideBody: "티켓 예매부터 응원 문화까지 영어로 정리했어요.",
    guideCta: "외국인 가이드 보기",
  },
  regions: {
    capital: "수도권",
    chungcheong: "충청",
    yeongnam: "영남",
    honam: "호남",
  },
  stadium: {
    homeTeams: "홈팀",
    directions: "길찾기",
    google: "구글 지도",
    naver: "네이버 지도",
    kakao: "카카오맵",
    mapsNote: "구글 지도는 한국에서 대중교통 길찾기만 지원해요. 도보·자동차 길찾기는 네이버 지도나 카카오맵을 쓰세요.",
    sections: {
      access: "가는 법",
      parking: "주차",
      seats: "좌석",
      rules: "반입 규정",
      food: "먹거리",
      nearby: "주변 명소·먹거리",
      tips: "직관 꿀팁",
    },
  },
  seatView: {
    title: "좌석 시야 미리보기 (베타)",
    lead: "구역을 누르면 그 자리에 앉았을 때 보이는 모습으로 이동해요.",
    overview: "전체 보기",
    hint: "드래그해서 돌려보고, 관중석을 눌러보세요",
    seatHint: "드래그해서 고개를 돌려보세요",
    disclaimer: "실제 도면이 아닌 단순화한 모형이에요. 좌석 위치와 시야는 실제와 다를 수 있어요.",
    levels: { 1: "1층", 2: "2층", 3: "3층", 4: "4층" },
    noWebgl: "이 브라우저에서는 3D 화면을 표시할 수 없어요.",
  },
  team: {
    city: "연고지",
    homeStadium: "홈구장",
    official: "구단 공식 홈페이지",
    sections: {
      history: "역사",
      highlights: "자랑거리",
      mascot: "마스코트",
      cheering: "응원 문화",
    },
    youtube: "공식 유튜브",
    cheeringNote: "응원가 영상은 구단 공식 유튜브에서 볼 수 있어요. 가사는 저작권 때문에 싣지 않아요.",
  },
  aerial: {
    title: "위성 지도",
    lead: "구장과 주변 모습을 위성 사진으로 볼 수 있어요.",
    photos: "구글 지도에서 사진 보기",
  },
  tickets: {
    title: "티켓 예매",
    vendor: "예매처",
    open: "일반 예매 오픈",
    openUnknown: "확인 중 (예매처 공지 참고)",
    book: "예매처 바로가기",
    note: "선예매·오픈 시간은 시즌마다 바뀔 수 있어요. 예매 전에 예매처 공지를 확인하세요.",
  },
  city: { stadiums: "이 도시의 야구장" },
  teams: { title: "10개 구단", lead: "팀을 고르면 역사, 마스코트, 응원 문화를 볼 수 있어요." },
  status: {
    pending: "준비 중",
    pendingBody: "검수가 끝나면 이곳에 올라와요.",
    verified: "최종 확인일",
    notVerified: "아직 검수 전인 페이지예요.",
  },
  guide: {
    title: "외국인을 위한 KBO 가이드",
    lead: "한국 야구장에 처음 가는 외국인 방문객을 위한 안내예요.",
  },
  footer: {
    disclaimer: "이 사이트는 KBO 및 각 구단과 관련 없는 비공식 팬 가이드입니다. 최신 정보는 구단 공식 채널에서 꼭 확인하세요.",
  },
};

export type Dictionary = typeof ko;

const en: Dictionary = {
  nav: { stadiums: "Ballparks", teams: "Teams", guide: "First-timer guide" },
  langSwitch: "한국어",
  home: {
    title: "Which city are you visiting?",
    lead: "Pick a city to see how to get to its ballpark, where to park, where to sit and what to eat.",
    boardCaption: "9 KBO ballparks",
    mapLabel: "Map of KBO ballparks. Select a dot to open its guide.",
    homeTeams: "Home team",
    teamsTitle: "Already have a team?",
    guideTitle: "New to Korean baseball?",
    guideBody: "Tickets, cheering culture and the apps you need, in plain English.",
    guideCta: "Read the first-timer guide",
  },
  regions: {
    capital: "Seoul area",
    chungcheong: "Chungcheong",
    yeongnam: "Gyeongsang",
    honam: "Jeolla",
  },
  stadium: {
    homeTeams: "Home team",
    directions: "Get directions",
    google: "Google Maps",
    naver: "Naver Map",
    kakao: "KakaoMap",
    mapsNote: "In Korea, Google Maps only gives public transit directions. For walking or driving, use Naver Map or KakaoMap.",
    sections: {
      access: "Getting there",
      parking: "Parking",
      seats: "Seats",
      rules: "What you can bring",
      food: "Food",
      nearby: "Around the ballpark",
      tips: "Tips",
    },
  },
  seatView: {
    title: "Seat view preview (beta)",
    lead: "Pick a section to see roughly what the field looks like from there.",
    overview: "Full view",
    hint: "Drag to rotate, then tap a section",
    seatHint: "Drag to look around",
    disclaimer: "This is a simplified model, not an official seating chart. Actual seat positions and views may differ.",
    levels: { 1: "Level 1", 2: "Level 2", 3: "Level 3", 4: "Level 4" },
    noWebgl: "Your browser can't show the 3D view.",
  },
  team: {
    city: "Home city",
    homeStadium: "Home ballpark",
    official: "Official team website",
    sections: {
      history: "History",
      highlights: "Highlights",
      mascot: "Mascot",
      cheering: "Cheering culture",
    },
    youtube: "Official YouTube",
    cheeringNote: "Cheer song videos are on the team's official YouTube channel. We don't reprint lyrics for copyright reasons.",
  },
  aerial: {
    title: "Satellite map",
    lead: "See the ballpark and its surroundings from above.",
    photos: "See photos on Google Maps",
  },
  tickets: {
    title: "Tickets",
    vendor: "Sold on",
    open: "General sale opens",
    openUnknown: "Being confirmed (check the seller's notice)",
    book: "Go to ticket site",
    note: "Presale and opening times can change each season. Check the seller's notice before booking.",
  },
  city: { stadiums: "Ballparks in this city" },
  teams: { title: "10 KBO teams", lead: "Pick a team to see its history, mascot and cheering culture." },
  status: {
    pending: "Coming soon",
    pendingBody: "We'll add this once it has been checked.",
    verified: "Last checked",
    notVerified: "This page hasn't been checked yet.",
  },
  guide: {
    title: "KBO guide for international visitors",
    lead: "Everything you need for your first game at a Korean ballpark.",
  },
  footer: {
    disclaimer: "This is an unofficial fan guide with no connection to the KBO or any team. Always check the team's official channels for the latest information.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { ko, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];
