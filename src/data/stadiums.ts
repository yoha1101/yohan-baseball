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
        ko: "관람석은 약 1만 8,700석이에요. 홈팀 KT 응원석은 1루 쪽, 원정팀은 3루 쪽이에요.\n익사이팅석, 커플석, 패밀리석, 외야 잔디 자유석, 5층 캠핑존처럼 독특한 좌석이 많아요.",
        en: "The ballpark seats about 18,700. KT fans sit on the first-base side, visiting fans on the third-base side.\nLook out for unusual options like the Exciting seats, couple and family seats, the outfield grass area and the 5th-level camping zone.",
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
    // 초안 (2026-12-03): 공개 자료 정리, 요한 검수 전
    sections: {
      access: {
        ko: "구장 바로 앞 지하철역은 없어요. 대전 도시철도 1호선 중앙로역이나 대전역에서 택시나 시내버스로 10분 안팎이에요.\n경기 날에는 구장 주변 도로가 많이 막히니 일찍 출발하세요.",
        en: "There's no subway station right at the ballpark. From Jungangno or Daejeon Station on Daejeon Metro Line 1, it's about 10 minutes by taxi or city bus.\nRoads around the ballpark get congested on game days, so leave early.",
      },
      parking: {
        ko: "주차장은 약 1,700대 규모예요. 경기 날에는 빨리 차니 대중교통을 추천해요.",
        en: "The ballpark has parking for about 1,700 cars, but it fills fast on game days. Public transport is recommended.",
      },
      seats: {
        ko: "2025년 문을 연 새 구장이에요. 좌우가 비대칭인 국내 첫 구장이고, 우측에 높이 8m의 '몬스터월', 4층에 인피니티풀이 있어요. 홈팀 한화 응원단상은 1루 쪽이에요.\n좌석 간격이 다른 구장보다 넓고, 외야 잔디석에서 돗자리를 펴고 볼 수도 있어요. 실제 판매 좌석은 약 1만 7천 석이에요.",
        en: "Opened in 2025, it's Korea's first ballpark with an asymmetric field, with an 8 m \"Monster Wall\" in right field and an infinity pool on the 4th level. Hanwha's cheering stage is on the first-base side.\nSeats are roomier than at older ballparks, and you can spread a mat on the outfield grass. About 17,000 seats are sold per game.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "더본코리아와 함께 만든 푸드 거리가 있어서 먹거리 선택지가 넓어요. 스테이크 플레이트가 대표 메뉴로 꼽혀요.",
        en: "A food street built with The Born Korea offers plenty of choice. The steak plate is the ballpark's signature dish.",
      },
      tips: {
        ko: "2026 시즌 좌석 점유율이 98%를 넘을 만큼 매진이 잦으니 미리 예매하세요.\n경기 전에 대전의 유명 빵집인 성심당 본점에 들르는 코스가 원정 팬들에게 인기예요.",
        en: "Seats were over 98% full in 2026, so book early.\nVisiting fans love stopping at Sungsimdang, Daejeon's famous bakery, before the game.",
      },
    },
  },
  {
    slug: "daegu",
    sport: "baseball",
    cityId: "daegu",
    name: { ko: "대구 삼성라이온즈파크", en: "Daegu Samsung Lions Park" },
    mapQuery: "대구삼성라이온즈파크",
    coords: [128.6814, 35.8411],
    lastVerified: null,
    // 초안 (2026-12-03): 공개 자료 정리, 요한 검수 전
    sections: {
      access: {
        ko: "대구 도시철도 2호선 대공원역에서 나와 계단을 오르면 바로 구장이에요.\nKTX로 온다면 동대구역에서 지하철 1호선을 타고 반월당역에서 2호선으로 갈아타면 돼요.",
        en: "Get off at Daegongwon Station on Daegu Metro Line 2. Climb the stairs from the exit and you're at the ballpark.\nArriving by KTX? From Dongdaegu Station, take Line 1 and transfer to Line 2 at Banwoldang.",
      },
      parking: {
        ko: "구장 주차장은 약 1,100대 규모라 관중 수에 비해 많이 부족해요. 요금은 2,000원 수준이고, 주변 도로 불법 주차는 단속이 심해요. 지하철을 추천해요.",
        en: "The ballpark lot holds only about 1,100 cars, far fewer than the crowd. It costs around 2,000 won, and street parking nearby is strictly enforced. Take the subway.",
      },
      seats: {
        ko: "관람석은 약 2만 4천 석으로 KBO 구장 중 가장 커요. 국내 첫 팔각형 구장이에요.\n다른 구장과 달리 홈팀 삼성이 3루 쪽을 써요. 삼성 응원석은 3루 쪽, 원정팀은 1루 쪽이에요.",
        en: "With about 24,000 seats, it's the largest KBO ballpark, and Korea's first octagonal one.\nUnlike most parks, the home team Samsung uses the third-base side. Samsung fans sit on the third-base side and visiting fans on the first-base side.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.\n짐을 맡길 수 있는 물품보관대를 무료로 운영해요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules.\nFree lockers are available for items you can't take in." },
      food: {
        ko: "치킨, 분식, 버거 등 매장이 다양하고, 3루 쪽 짬뽕만두가 인기 메뉴예요. 경기가 끝나면 대구 명물 막창을 먹으러 가는 팬이 많아요.",
        en: "There's chicken, street food and burgers, and the jjamppong dumplings on the third-base side are a fan favorite. After the game, many fans head out for Daegu's famous grilled intestines (makchang).",
      },
      tips: {
        ko: "경기 중에 구장 외벽 조명이 삼성이 이기면 파란색, 지면 빨간색으로 바뀌어요.\n2026 시즌 홈경기 45경기 중 36번 매진될 만큼 표 구하기가 어려우니 일찍 예매하세요.",
        en: "During games, the ballpark's exterior lights turn blue when Samsung is winning and red when it's losing.\nIn 2026, 36 of the first 45 home games sold out, so book early.",
      },
    },
  },
  {
    slug: "changwon",
    sport: "baseball",
    cityId: "changwon",
    name: { ko: "창원NC파크", en: "Changwon NC Park" },
    mapQuery: "창원NC파크",
    coords: [128.5823, 35.2225],
    lastVerified: null,
    // 초안 (2026-12-03): 공개 자료 정리, 요한 검수 전
    sections: {
      access: {
        ko: "구장 바로 앞 지하철은 없고, 시내버스나 택시로 가야 해요. KTX를 탄다면 마산역이 가장 가까워요.\n2026 시즌에는 평일(화~금)에 창원 시내버스를 타고 오면 입장료를 2,000원 할인해줬어요. 시즌마다 혜택이 바뀔 수 있으니 구단 공지를 확인하세요.",
        en: "There's no subway here, so take a city bus or taxi. Masan Station is the nearest KTX stop.\nIn 2026, fans who arrived by Changwon city bus on weekdays (Tuesday to Friday) got 2,000 won off their ticket. Check the team's notices, as offers change by season.",
      },
      parking: {
        ko: "종합운동장에 다른 행사가 겹치는 날에는 주차가 매우 어려워요. 대중교통을 추천해요.",
        en: "Parking gets very tight when other events are on at the sports complex. Public transport is recommended.",
      },
      seats: {
        ko: "2019년 문을 연 구장이에요. 홈팀 NC 응원석은 1루 쪽, 원정팀은 3루 쪽이에요.\n내야석 첫 줄이 그라운드와 같은 높이에서 시작해서 선수들을 아주 가까이 볼 수 있어요.\n주말에는 돗자리를 펴고 보는 외야 잔디석, 평일에는 바비큐존과 스카이박스가 인기예요.",
        en: "Opened in 2019. NC fans sit on the first-base side, visiting fans on the third-base side.\nThe first infield row sits level with the field, so you're very close to the players.\nThe outfield grass (bring a mat) is popular on weekends, and the barbecue zone and sky boxes on weekdays.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "구장 앞 '마산 야구의 거리'에 NC 팬들이 즐겨 찾는 식당과 가게가 모여 있어요.",
        en: "\"Masan Baseball Street\" in front of the ballpark is lined with restaurants and shops that NC fans love.",
      },
    },
  },
  {
    slug: "sajik",
    sport: "baseball",
    cityId: "busan",
    name: { ko: "사직야구장", en: "Sajik Baseball Stadium" },
    mapQuery: "사직야구장",
    coords: [129.0615, 35.194],
    lastVerified: null,
    // 초안 (2026-12-03): 공개 자료 정리, 요한 검수 전
    sections: {
      access: {
        ko: "부산 도시철도 3호선 사직역이나 종합운동장역에서 내려 걸어갈 수 있어요.",
        en: "Take Busan Metro Line 3 to Sajik or Sports Complex Station and walk from there.",
      },
      seats: {
        ko: "관람석은 약 2만 4,500석이에요. 홈팀 롯데 응원석은 1루 쪽, 원정팀은 3루 쪽이에요.\n내야와 외야 통로가 이어져 있어 이동이 편해요.\n외야석과 중앙 상단석은 가격이 저렴한 편이고, 1루 테이블석도 있어요. 햇빛을 가릴 곳이 적어서 낮 경기는 꽤 더워요.",
        en: "The ballpark seats about 24,500. Lotte fans sit on the first-base side, visiting fans on the third-base side.\nThe infield and outfield concourses connect.\nOutfield and upper center seats are the cheapest, and there are table seats on the first-base side. There's little shade, so day games get hot.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "소떡소떡 같은 간식이 유명하고, 야구 배트 모양 탭으로 따라주는 생맥주 '동래라거'도 인기예요. 스마트폰으로 주문하는 매장도 있어요.",
        en: "Snacks like sotteok-sotteok (sausage and rice cake skewers) are famous, and Dongnae Lager, poured from bat-shaped taps, is a hit. Some stands take orders by smartphone.",
      },
      tips: {
        ko: "사직은 '세계에서 가장 큰 노래방'이라고 불릴 만큼 응원이 뜨거워요. '부산 갈매기', '돌아와요 부산항에' 떼창과 주황색 비닐봉지 응원이 유명해요.\n여름에는 선크림, 모자나 양산, 휴대용 선풍기를 챙기세요.",
        en: "Sajik is nicknamed \"the world's biggest karaoke room\". Fans sing \"Busan Galmaegi\" and \"Dorawayo Busanhang-e\" together and wave orange plastic bags.\nIn summer, bring sunscreen, a hat or parasol, and a handheld fan.",
      },
    },
  },
  {
    slug: "gwangju",
    sport: "baseball",
    cityId: "gwangju",
    name: { ko: "광주-기아 챔피언스필드", en: "Gwangju-Kia Champions Field" },
    mapQuery: "광주기아챔피언스필드",
    coords: [126.8889, 35.1682],
    lastVerified: null,
    // 초안 (2026-12-03): 공개 자료 정리, 요한 검수 전
    sections: {
      access: {
        ko: "구장 바로 앞 지하철은 없고, 시내버스(매월16, 운림51, 첨단95 등)가 구장 앞을 지나요. KTX로 온다면 광주송정역에서 버스나 택시로 이동하세요.",
        en: "There's no subway at the ballpark. City buses such as Maewol 16, Unlim 51 and Cheomdan 95 stop outside. Coming by KTX, take a bus or taxi from Gwangju Songjeong Station.",
      },
      seats: {
        ko: "관람석은 약 2만 500석이에요. 대구와 함께 홈팀이 3루 쪽을 쓰는 구장이라, KIA 응원석은 3루 쪽, 원정팀은 1루 쪽이에요.\n국내 첫 개방형 구장이라 매점에 줄 서 있는 동안에도 경기를 볼 수 있어요.\n홈플레이트와 중앙 관람석 맨 앞줄 사이가 18.5m로 국내에서 가장 가까워요. 좌석 이름이 K9, K8, K5처럼 KIA 차 이름으로 돼 있어요.",
        en: "The ballpark seats about 20,500. Like Daegu, the home team uses the third-base side here: KIA fans sit on the third-base side, visiting fans on the first-base side.\nAs Korea's first open-concourse ballpark, you can keep watching the game while you queue for food.\nThe front row behind home plate is just 18.5 m from the plate, the closest in Korea. Seat sections are named after KIA cars, like K9, K8 and K5.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "구장 안 카페의 야구공 모양 빵이 인기예요. 광주에 왔다면 경기 전후로 떡갈비 같은 지역 음식을 맛보는 것도 좋아요.",
        en: "The baseball-shaped bread at the in-park café is a favorite. While you're in Gwangju, try local dishes like tteokgalbi (grilled short-rib patties) before or after the game.",
      },
      tips: {
        ko: "티켓은 티켓링크에서 경기 7일 전 오전 11시에 열려요. 인기 경기는 금방 매진되니 시간 맞춰 예매하세요.",
        en: "Tickets go on sale on Ticketlink at 11 a.m., seven days before the game. Popular games sell out fast.",
      },
    },
  },
];

export const getStadium = (slug: string) => stadiums.find((s) => s.slug === slug);
export const stadiumsInCity = (cityId: string) =>
  stadiums.filter((s) => s.cityId === cityId);
