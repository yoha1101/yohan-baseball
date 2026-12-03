import type { Stadium } from "./types";

// 섹션 내용은 검수가 끝난 것만 채운다. 비어 있으면 화면에 "준비 중"으로 나온다.
export const stadiums: Stadium[] = [
  {
    slug: "jamsil",
    sport: "baseball",
    cityId: "seoul",
    name: { ko: "잠실 야구장", en: "Jamsil Ballpark" },
    mapQuery: "잠실종합운동장",
    coords: [127.0719, 37.5122],
    notice: {
      ko: "기존 잠실야구장은 2026 시즌을 끝으로 문을 닫았고, 2027년부터 LG·두산 홈경기는 바로 옆 잠실 주경기장(대체구장)에서 열립니다. 아래 내용은 기존 잠실야구장 기준이에요. 지하철역과 주변 정보는 대체구장에서도 대부분 그대로지만, 좌석과 매장은 달라질 수 있어요. 공식 발표와 시범경기 현장 확인 후 업데이트합니다.",
      en: "The old Jamsil Baseball Stadium closed after the 2026 season. From 2027, LG and Doosan play home games at the temporary ballpark inside Jamsil Olympic Stadium next door. The guide below is based on the old stadium. Subway and neighborhood tips mostly still apply, but seats and food stands may change. We will update it after the official announcement and our own visit during preseason.",
    },
    lastVerified: null,
    // 초안 (2026-12-03): 기존 잠실야구장 기준, 공개 자료 정리. 대체구장 정보 나오면 교체
    sections: {
      access: {
        ko: "지하철 2호선·9호선 종합운동장역에서 내리면 바로예요. 기존 야구장은 2호선 5·6번 출구 쪽이었어요.\n경기 전후에는 종합운동장역이 매우 붐벼요. 한 정거장 떨어진 2호선 잠실새내역에서 내려 걸어오면 덜 붐벼요.",
        en: "Get off at Sports Complex Station on Subway Line 2 or Line 9. The old ballpark was right by Exits 5 and 6 on Line 2.\nThe station gets packed before and after games. Getting off one stop away at Jamsilsaenae Station (Line 2) and walking is usually easier.",
      },
      parking: {
        ko: "잠실종합운동장 주차장은 프로야구 경기 날 선불제로 운영됐고, 소형차는 6,000원이었어요.\n다만 2023년부터 종합운동장 일대 공사로 주차장 일부가 막혀 주차면이 1,556면에서 876면으로 줄었고, 2027년부터는 운동장 전체 공사가 이어질 예정이라 주차는 더 어려워요. 대중교통을 이용하세요.",
        en: "The Jamsil Sports Complex lots charged a flat prepaid fee on game days (6,000 won for a car).\nSince 2023, construction has closed part of the parking, cutting spaces from 1,556 to 876, and more construction across the complex is planned from 2027. Take public transport.",
      },
      seats: {
        ko: "LG와 두산 모두 홈경기 때는 1루 쪽이 홈 응원석이고, 원정팀 팬은 3루 쪽에 앉아요. LG와 두산이 맞붙는 잠실 더비는 양쪽 응원석이 마주 보고 응원해요.\n처음이라면 응원단상 앞 오렌지석에서 응원을 같이 해보는 걸 추천해요. 경기 전체를 한눈에 보고 싶다면 2·3층 네이비석, 조용히 보고 싶다면 3루 쪽이나 네이비석 위쪽이 좋아요.",
        en: "For both LG and Doosan home games, home fans sit on the first-base side and visiting fans on the third-base side. In the LG vs Doosan \"Jamsil derby\", the two cheering sections face each other across the field.\nFirst time? Try the Orange seats in front of the cheerleading stage and join in. For a full view of the field, pick the Navy seats on the 2nd and 3rd levels. For a quieter game, sit on the third-base side or high up in the Navy section.",
      },
      rules: {
        ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n서울 야구장에서는 플라스틱 응원도구 판매와 반입이 금지돼 있어요.",
        en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nPlastic cheering sticks are banned at Seoul ballparks.",
      },
      food: {
        ko: "잠실은 치킨, 버거부터 삼겹살 정식까지 먹거리가 다양한 구장으로 유명했어요. 음식은 다회용기에 담아 주니까 다 먹고 반납함에 넣으면 돼요.\n1·2층 매장은 줄이 길어서, 같은 브랜드 매장이 있는 3층에서 사면 기다리는 시간을 줄일 수 있었어요.\n대체구장 매장 구성은 아직 발표되지 않았어요.",
        en: "Jamsil was known for its wide food choice, from fried chicken and burgers to a grilled pork belly set. Food comes in reusable containers. Drop them in the return bins when you're done.\nLines on the 1st and 2nd levels were long, so fans often bought from the same brands' stands on the 3rd level.\nThe food lineup at the temporary ballpark hasn't been announced yet.",
      },
      tips: {
        ko: "잠실 경기는 주말이 아니어도 매진되는 경우가 많아요. 현장 구매만 믿지 말고 미리 예매하세요.\n잠실 더비 날에는 경기 2시간 전부터 구장 주변이 붐비니 여유 있게 도착하세요.",
        en: "Jamsil games often sell out, even on weekdays. Don't count on buying at the gate. Book ahead.\nOn Jamsil derby days, the area fills up about two hours before the game, so arrive early.",
      },
    },
  },
  {
    slug: "gocheok",
    sport: "baseball",
    cityId: "seoul",
    name: { ko: "고척스카이돔", en: "Gocheok Sky Dome" },
    mapQuery: "고척스카이돔",
    coords: [126.867, 37.4982],
    seatView: true,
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
    coords: [126.6932, 37.437],
    lastVerified: null,
    // 초안 (2026-12-03): 공개 자료 정리, 요한 검수 전
    sections: {
      access: {
        ko: "인천 1호선 문학경기장역 2번 출구로 나오면 걸어서 3~5분이에요.\n서울에서 온다면 1호선 부평역에서 인천 1호선으로 갈아타면 돼요.",
        en: "Take Incheon Subway Line 1 to Munhak Sports Complex Station, Exit 2. It's a 3 to 5-minute walk.\nFrom Seoul, take Line 1 to Bupyeong Station and transfer to Incheon Line 1.",
      },
      parking: {
        ko: "문학경기장 지상·지하 주차장은 약 4,000대를 댈 수 있어서 수도권 구장 중 주차가 가장 편한 편이에요.\n프로야구 날에는 선불제로 승용차 하루 2,000원이고, 경기 시작 3시간 전부터 끝나고 1시간 후까지 선불로 받아요. 경기가 끝나면 출차가 몰리니 여유 있게 나오세요.",
        en: "The Munhak Sports Complex lots hold about 4,000 cars, so parking here is easier than at most Seoul-area ballparks.\nOn game days it's a flat prepaid 2,000 won per car, charged from 3 hours before the game until 1 hour after. Expect a queue leaving after the game.",
      },
      seats: {
        ko: "관람석은 약 2만 3천 석이에요. 홈팀 SSG 응원석은 1루 쪽, 원정팀은 3루 쪽이에요.\n내야와 외야 통로가 이어져 있어서 구장 안을 한 바퀴 돌며 구경하기 좋아요. 4층 SKY뷰석은 가장 저렴한 좌석이에요.",
        en: "The ballpark seats about 23,000. SSG fans sit on the first-base side, visiting fans on the third-base side.\nThe infield and outfield concourses connect, so you can walk all the way around. The 4th-level SKY View seats are the cheapest.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "크림새우를 파는 매장이 여러 곳 있을 만큼 크림새우가 명물이에요. 회·초밥 매장, 4층 3루 쪽 피자 매장 등 먹거리 선택지가 넓어요.",
        en: "Cream shrimp is the local favorite, sold at several stands. There's also a sushi stand and a pizza stand on the 4th level, third-base side.",
      },
      tips: {
        ko: "외야에 국내에서 가장 큰 전광판인 빅보드가 있어요.\n2026 시즌부터 티켓은 SSG닷컴과 SSG 랜더스 앱에서 예매해요 (티켓링크에서는 판매하지 않아요).",
        en: "The outfield has the Big Board, the largest scoreboard in Korea.\nFrom the 2026 season, tickets are sold on SSG.com and the SSG Landers app, not Ticketlink.",
      },
    },
  },
  {
    slug: "suwon",
    sport: "baseball",
    cityId: "suwon",
    name: { ko: "수원 KT위즈파크", en: "Suwon KT Wiz Park" },
    mapQuery: "수원KT위즈파크",
    coords: [127.0097, 37.2997],
    lastVerified: null,
    // 초안 (2026-12-03): 공개 자료 정리, 요한 검수 전. 주차는 확인 후 추가
    sections: {
      access: {
        ko: "구장 바로 앞 지하철역은 없어요. 1호선 수원역이나 성균관대역에서 시내버스로 15~20분 걸려요. 가장 가까운 화서역에서는 19번 버스가 다니지만 배차가 길어요.\n서울에서는 사당역 7770번, 강남역 3000번 직행버스가 구장 앞에 서요.",
        en: "There's no subway station right at the ballpark. From Suwon Station or Sungkyunkwan University Station (Line 1), take a city bus for 15 to 20 minutes. Bus 19 runs from the nearest station, Hwaseo, but not often.\nFrom Seoul, express buses 7770 (from Sadang) and 3000 (from Gangnam) stop outside the ballpark.",
      },
      seats: {
        ko: "관람석은 약 1만 8,700석이에요. 익사이팅석, 커플석, 패밀리석, 외야 잔디 자유석, 5층 캠핑존처럼 독특한 좌석이 많아요.",
        en: "The ballpark seats about 18,700. Look out for unusual options like the Exciting seats, couple and family seats, the outfield grass area and the 5th-level camping zone.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "수원 명물 통닭과 만두를 구장 안에서 맛볼 수 있고, 2026 시즌에는 마라꼬치 매장도 새로 들어왔어요.",
        en: "You can try Suwon's famous fried chicken and dumplings inside the ballpark, and a mala skewer stand opened in 2026.",
      },
      tips: {
        ko: "여름에는 응원석에 물을 뿌리는 워터 페스티벌이 열려요. 물에 젖기 싫다면 우비를 챙기거나 위쪽 좌석을 고르세요.\n장내 방송을 AI로 번역해주는 서비스가 있어서 외국인 관람객도 따라가기 쉬워요.",
        en: "In summer, the Water Festival soaks the cheering sections. Bring a raincoat or sit higher up if you'd rather stay dry.\nStadium announcements are translated by AI, which helps international visitors follow along.",
      },
    },
  },
  {
    slug: "daejeon",
    sport: "baseball",
    cityId: "daejeon",
    name: { ko: "대전 한화생명볼파크", en: "Daejeon Hanwha Life Ballpark" },
    mapQuery: "대전한화생명볼파크",
    coords: [127.4291, 36.3165],
    lastVerified: null,
    sections: {},
  },
  {
    slug: "daegu",
    sport: "baseball",
    cityId: "daegu",
    name: { ko: "대구 삼성라이온즈파크", en: "Daegu Samsung Lions Park" },
    mapQuery: "대구삼성라이온즈파크",
    coords: [128.6814, 35.8411],
    lastVerified: null,
    sections: {},
  },
  {
    slug: "changwon",
    sport: "baseball",
    cityId: "changwon",
    name: { ko: "창원NC파크", en: "Changwon NC Park" },
    mapQuery: "창원NC파크",
    coords: [128.5823, 35.2225],
    lastVerified: null,
    sections: {},
  },
  {
    slug: "sajik",
    sport: "baseball",
    cityId: "busan",
    name: { ko: "사직야구장", en: "Sajik Baseball Stadium" },
    mapQuery: "사직야구장",
    coords: [129.0615, 35.194],
    lastVerified: null,
    sections: {},
  },
  {
    slug: "gwangju",
    sport: "baseball",
    cityId: "gwangju",
    name: { ko: "광주-기아 챔피언스필드", en: "Gwangju-Kia Champions Field" },
    mapQuery: "광주기아챔피언스필드",
    coords: [126.8889, 35.1682],
    lastVerified: null,
    sections: {},
  },
];

export const getStadium = (slug: string) => stadiums.find((s) => s.slug === slug);
export const stadiumsInCity = (cityId: string) =>
  stadiums.filter((s) => s.cityId === cityId);
