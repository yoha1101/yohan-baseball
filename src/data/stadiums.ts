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
    // 초안 (2026-12-03): 서울시설공단·서울시 공개 자료 기준. 요한 검수 후 lastVerified 입력
    sections: {
      access: {
        ko: "지하철 1호선 구일역 2번 출구로 나와 약 150m, 걸어서 3분이면 도착해요.\n경기 전후에는 구일역이 많이 붐벼요. 서울·수원 방면에서 온다면 구로역, 인천·부천 방면이라면 개봉역에서 내려 걸어가면 덜 붐벼요. 구로역 2번 출구에서 약 20분, 개봉역 2번 출구에서 약 15분 걸려요.\n1·2호선 신도림역에서 내리면 1번이나 5번 출구 앞에서 버스로 3정거장이에요.",
        en: "Take Seoul Subway Line 1 to Guil Station and leave by Exit 2. The dome is about 150 m away, a 3-minute walk.\nGuil Station gets very crowded before and after games. Coming from central Seoul or Suwon, you can get off at Guro Station instead (about 20 minutes on foot from Exit 2). Coming from Incheon or Bucheon, try Gaebong Station (about 15 minutes from Exit 2).\nFrom Sindorim Station (Lines 1 and 2), take a bus from Exit 1 or 5. It's 3 stops.",
      },
      parking: {
        ko: "야구 경기가 있는 날에는 일반 관람객이 돔 주차장을 쓸 수 없어요. 경기 관계자와 휠체어를 이용하는 장애인 관람객만 주차할 수 있어요.\n주변 도로도 경기 전후에 많이 막히니 대중교통을 이용하는 게 가장 좋아요. 차를 가져온다면 인근 공영주차장을 미리 찾아두세요.",
        en: "On game days, the dome's parking lot is closed to general spectators. Only event staff and wheelchair users can park there.\nThe roads around the dome also get congested before and after games, so public transport is your best option. If you must drive, find a public parking lot nearby in advance.",
      },
      seats: {
        ko: "관람석은 약 1만 6,600석이에요. 홈팀 키움 응원석은 1루 쪽, 원정팀 응원석은 3루 쪽이에요.\n돔 관람석은 경사가 가파른 편이라 계단이 부담되면 1·2층이 편해요. 4층은 높지만 가격이 저렴한 편이에요.",
        en: "The dome seats about 16,600 fans. Kiwoom Heroes fans sit on the first-base side, and visiting fans on the third-base side.\nThe stands are fairly steep. If stairs are hard for you, choose the 1st or 2nd level. The 4th level is high up but usually cheaper.",
      },
      rules: {
        ko: "가방은 1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n서울 야구장에서는 플라스틱 응원도구 판매와 반입이 금지돼 있어요.\n음식 반입은 행사에 따라 제한될 수 있어요.\n돔 안은 금연이고, 흡연은 밖에 있는 흡연 부스에서만 할 수 있어요.",
        en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nPlastic cheering sticks are banned at Seoul ballparks.\nOutside food may be restricted depending on the event.\nThe dome is non-smoking. Use the smoking booths outside.",
      },
      food: {
        ko: "돔 안에는 식음료 매장이 15곳 있어요. 음식은 다회용기에 담아 주니까 다 먹고 구장 곳곳의 반납함에 넣으면 돼요.\n줄 서기 싫다면 요기요 앱으로 미리 포장 주문하고 픽업 알림이 오면 받으러 가세요.\n고척의 명물 메뉴로는 크림새우가 유명해요. 구장 밖 구일역 쪽에도 포장해 갈 만한 맛집이 많지만 경기 직전에는 웨이팅이 길어요.",
        en: "There are 15 food and drink stands inside the dome. Food comes in reusable containers. Drop them in the return bins around the stands when you're done.\nTo skip the lines, order ahead in the Yogiyo app and pick up when you get a notification.\nCream shrimp is Gocheok's signature ballpark snack. There are also takeout spots near Guil Station, but lines get long right before the game.",
      },
      tips: {
        ko: "국내 유일의 돔구장이라 비가 와도 경기가 열려요.\n안이 생각보다 서늘할 수 있으니 얇은 겉옷을 챙기세요.\n구일역에서 오면 외야 쪽이 가깝고, 1·3루 내야석이라면 조금 더 걸어야 해요.",
        en: "It's Korea's only domed ballpark, so games go ahead even when it rains.\nIt can feel cool inside, so bring a light jacket.\nComing from Guil Station, the outfield gates are closest. Infield seats on the first- or third-base side are a bit farther.",
      },
    },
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
