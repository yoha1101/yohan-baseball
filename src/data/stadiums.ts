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
        ko: "잠실종합운동장 주차장은 프로야구 경기 날 선불제로 운영됐고, 소형차는 6,000원이었어요.\n다만 2023년부터 종합운동장 일대 공사로 주차장 일부가 막혀 주차면이 1,556면에서 876면으로 줄었고, 2027년부터는 운동장 전체 공사가 이어질 예정이라 주차는 더 어려워요.",
        en: "The Jamsil Sports Complex lots charged a flat prepaid fee on game days (6,000 won for a car).\nSince 2023, construction has closed part of the parking, cutting spaces from 1,556 to 876, and more construction across the complex is planned from 2027.",
      },
      seats: {
        ko: "LG와 두산 모두 홈경기 때는 1루 쪽이 홈 응원석이고, 원정팀 팬은 3루 쪽에 앉아요. LG와 두산이 맞붙는 잠실 더비는 양쪽 응원석이 마주 보고 응원해요.\n오렌지석은 응원단상 앞 구역이고, 네이비석은 2·3층 구역이에요.",
        en: "For both LG and Doosan home games, home fans sit on the first-base side and visiting fans on the third-base side. In the LG vs Doosan \"Jamsil derby\", the two cheering sections face each other across the field.\nThe Orange seats are in front of the cheerleading stage. The Navy seats are on the 2nd and 3rd levels.",
      },
      rules: {
        ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n서울 야구장에서는 플라스틱 응원도구 판매와 반입이 금지돼 있어요.",
        en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nPlastic cheering sticks are banned at Seoul ballparks.",
      },
      food: {
        ko: "잠실은 치킨, 버거부터 삼겹살 정식까지 먹거리가 다양했어요. 음식은 다회용기에 담아 주니까 다 먹고 반납함에 넣으면 돼요.\n1·2층 매장과 같은 브랜드 매장이 3층에도 있었어요.\n대체구장 매장 구성은 아직 발표되지 않았어요.",
        en: "Jamsil had a wide food choice, from fried chicken and burgers to a grilled pork belly set. Food comes in reusable containers. Drop them in the return bins when you're done.\nMany brands on the 1st and 2nd levels also had stands on the 3rd level.\nThe food lineup at the temporary ballpark hasn't been announced yet.",
      },
      nearby: {
        ko: "2호선 잠실새내역 3번 출구 쪽에 새마을전통시장(송파구 석촌호수로12길 24)이 있어요. 족발집과 곱창집이 모인 골목이 있고, 만두·닭강정·떡볶이 같은 포장 먹거리를 파는 가게가 많아요.\n잠실새내역 주변에는 식당과 술집이 모인 먹자골목이 있고, 늦게까지 여는 곳이 많아요.\n2호선으로 두 정거장인 잠실역 쪽에는 석촌호수와 롯데월드타워가 있어요.",
        en: "Saemaeul Traditional Market (24 Seokchonhosu-ro 12-gil) is near Exit 3 of Jamsilsaenae Station on Line 2. It has an alley of pork-feet (jokbal) and beef-tripe (gopchang) restaurants, plus many takeout stalls selling dumplings, sweet-and-sour fried chicken and tteokbokki.\nThe streets around Jamsilsaenae Station are packed with restaurants and bars, many open late.\nTwo stops away on Line 2, Jamsil Station has Seokchon Lake and Lotte World Tower.",
      },
      tips: {
        ko: "잠실 경기는 평일에도 매진되는 경우가 많았어요.\n잠실 더비 날에는 경기 2시간 전부터 구장 주변이 붐볐어요.",
        en: "Jamsil games often sold out, even on weekdays.\nOn Jamsil derby days, the area filled up about two hours before the game.",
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
        ko: "야구 경기가 있는 날에는 일반 관람객이 돔 주차장을 쓸 수 없어요. 경기 관계자와 휠체어를 이용하는 장애인 관람객만 주차할 수 있어요.\n주변 도로는 경기 전후에 많이 막혀요.",
        en: "On game days, the dome's parking lot is closed to general spectators. Only event staff and wheelchair users can park there.\nThe roads around the dome get congested before and after games.",
      },
      seats: {
        ko: "관람석은 약 1만 6,600석이에요. 홈팀 키움 응원석은 1루 쪽, 원정팀 응원석은 3루 쪽이에요.\n관람석 경사가 가파른 편이에요. 4층이 가장 저렴한 구역이에요.",
        en: "The dome seats about 16,600 fans. Kiwoom Heroes fans sit on the first-base side, and visiting fans on the third-base side.\nThe stands are fairly steep. The 4th level is the cheapest.",
      },
      rules: {
        ko: "가방은 1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n서울 야구장에서는 플라스틱 응원도구 판매와 반입이 금지돼 있어요.\n음식 반입은 행사에 따라 제한될 수 있어요.\n돔 안은 금연이고, 흡연은 밖에 있는 흡연 부스에서만 할 수 있어요.",
        en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nPlastic cheering sticks are banned at Seoul ballparks.\nOutside food may be restricted depending on the event.\nThe dome is non-smoking. Use the smoking booths outside.",
      },
      food: {
        ko: "돔 안에는 식음료 매장이 15곳 있어요. 음식은 다회용기에 담아 주니까 다 먹고 구장 곳곳의 반납함에 넣으면 돼요.\n요기요 앱으로 미리 포장 주문하고, 픽업 알림이 오면 받을 수 있어요.\n대표 메뉴는 크림새우예요.",
        en: "There are 15 food and drink stands inside the dome. Food comes in reusable containers. Drop them in the return bins around the stands when you're done.\nYou can order ahead in the Yogiyo app and pick up when you get a notification.\nCream shrimp is Gocheok's signature ballpark snack.",
      },
      nearby: {
        ko: "돔 앞 거리에 식당이 모인 '고척 그라운드' 먹자골목이 있어요.\n돔 지하 1층에는 아트북 복합문화공간 '서울아트책보고'가 있고, 지하 2층에는 수영장이 있는 고척체육센터가 있어요.\n돔 바로 옆으로 안양천 산책로가 이어져요. 근처에 고척 아이파크몰도 있어요.",
        en: "The street in front of the dome is lined with restaurants, known as \"Gocheok Ground\".\nThe dome's B1 level has Seoul Art Bookbogo, an art-book library and gallery, and B2 has a sports center with a pool.\nThe Anyangcheon stream walking path runs right beside the dome, and Gocheok IPARK Mall is nearby.",
      },
      tips: {
        ko: "국내 유일의 돔구장이라 비가 와도 경기가 열려요.\n돔 안은 냉방을 해서 서늘할 수 있어요.\n구일역에서 오면 외야 쪽이 가깝고, 1·3루 내야석이라면 조금 더 걸어야 해요.",
        en: "It's Korea's only domed ballpark, so games go ahead even when it rains.\nThe dome is air-conditioned and can feel cool.\nComing from Guil Station, the outfield gates are closest. Infield seats on the first- or third-base side are a bit farther.",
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
    notice: {
      ko: "SSG는 2027 시즌까지 이 구장을 쓰고, 2028 시즌부터 인천 서구 청라국제도시의 청라 돔구장(스타필드 청라)으로 홈구장을 옮길 예정이에요. 개장 일정이 바뀌면 업데이트합니다.",
      en: "SSG plays here through the 2027 season and plans to move to the new Cheongna Dome (Starfield Cheongna) in Cheongna, Seo-gu, Incheon, from 2028. We'll update this if the opening date changes.",
    },
    lastVerified: null,
    // 초안 (2026-12-03): 공개 자료 정리, 요한 검수 전
    sections: {
      access: {
        ko: "인천 1호선 문학경기장역 2번 출구로 나오면 걸어서 3~5분이에요.\n서울에서 온다면 1호선 부평역에서 인천 1호선으로 갈아타면 돼요.",
        en: "Take Incheon Subway Line 1 to Munhak Sports Complex Station, Exit 2. It's a 3 to 5-minute walk.\nFrom Seoul, take Line 1 to Bupyeong Station and transfer to Incheon Line 1.",
      },
      parking: {
        ko: "문학경기장 지상·지하 주차장은 약 4,000대를 댈 수 있어요.\n프로야구 날에는 선불제로 승용차 하루 2,000원이고, 경기 시작 3시간 전부터 끝나고 1시간 후까지 선불로 받아요.",
        en: "The Munhak Sports Complex lots hold about 4,000 cars.\nOn game days it's a flat prepaid 2,000 won per car, charged from 3 hours before the game until 1 hour after.",
      },
      seats: {
        ko: "관람석은 약 2만 3천 석이에요. 홈팀 SSG 응원석은 1루 쪽, 원정팀은 3루 쪽이에요.\n내야와 외야 통로가 이어져 있어서 구장 안을 한 바퀴 돌 수 있어요. 4층 SKY뷰석은 가장 저렴한 좌석이에요.",
        en: "The ballpark seats about 23,000. SSG fans sit on the first-base side, visiting fans on the third-base side.\nThe infield and outfield concourses connect, so you can walk all the way around. The 4th-level SKY View seats are the cheapest.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "크림새우를 파는 매장이 여러 곳 있을 만큼 크림새우가 명물이에요. 회·초밥 매장, 4층 3루 쪽 피자 매장 등 먹거리 선택지가 넓어요.",
        en: "Cream shrimp is the local favorite, sold at several stands. There's also a sushi stand and a pizza stand on the 4th level, third-base side.",
      },
      nearby: {
        ko: "인천역(1호선) 앞에 차이나타운이 있고, 짜장면을 처음 판 곳으로 알려진 공화춘 자리에 짜장면박물관이 있어요.\n차이나타운 근처 신포국제시장은 닭강정으로 알려져 있어요.\n문학경기장에서 인천역까지는 지하철로 환승 포함 40분 안팎 걸려요.",
        en: "Incheon's Chinatown is in front of Incheon Station (Line 1), with the Jajangmyeon Museum in the old Gonghwachun building, said to be where jajangmyeon (black-bean noodles) was first sold.\nSinpo International Market near Chinatown is known for dakgangjeong (sweet crispy fried chicken).\nIncheon Station is about 40 minutes from the ballpark by subway, including a transfer.",
      },
      tips: {
        ko: "외야에 국내에서 가장 큰 전광판인 빅보드가 있어요.",
        en: "The outfield has the Big Board, the largest scoreboard in Korea.",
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
      nearby: {
        ko: "유네스코 세계유산인 수원 화성이 구장에서 남쪽으로 가까워요. 장안문, 화서문 등 성곽을 따라 걸을 수 있어요.\n팔달문 근처에는 통닭집이 모인 '수원 통닭거리'가 있어요.",
        en: "Suwon Hwaseong Fortress, a UNESCO World Heritage Site, is just south of the ballpark. You can walk along the walls past gates like Janganmun and Hwaseomun.\nNear Paldalmun gate, \"Suwon Chicken Street\" is lined with fried chicken restaurants.",
      },
      tips: {
        ko: "여름에는 응원석에 물을 뿌리는 워터 페스티벌이 열려요.\n장내 방송을 AI로 번역해주는 서비스가 있어요.",
        en: "In summer, the Water Festival soaks the cheering sections.\nStadium announcements are translated by AI.",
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
        ko: "구장 바로 앞 지하철역은 없어요. 대전 도시철도 1호선 중앙로역이나 대전역에서 택시나 시내버스로 10분 안팎이에요.\n경기 날에는 구장 주변 도로가 많이 막혀요.",
        en: "There's no subway station right at the ballpark. From Jungangno or Daejeon Station on Daejeon Metro Line 1, it's about 10 minutes by taxi or city bus.\nRoads around the ballpark get congested on game days.",
      },
      parking: {
        ko: "주차장은 약 1,700대 규모예요.",
        en: "The ballpark has parking for about 1,700 cars.",
      },
      seats: {
        ko: "2025년 문을 연 새 구장이에요. 좌우가 비대칭인 국내 첫 구장이고, 우측에 높이 8m의 '몬스터월', 4층에 인피니티풀이 있어요. 홈팀 한화 응원단상은 1루 쪽이에요.\n외야 잔디석에서 돗자리를 펴고 볼 수도 있어요. 실제 판매 좌석은 약 1만 7천 석이에요.",
        en: "Opened in 2025, it's Korea's first ballpark with an asymmetric field, with an 8 m \"Monster Wall\" in right field and an infinity pool on the 4th level. Hanwha's cheering stage is on the first-base side.\nYou can spread a mat on the outfield grass. About 17,000 seats are sold per game.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "더본코리아와 함께 만든 푸드 거리가 있어서 대표 메뉴는 스테이크 플레이트예요.",
        en: "There's a food street built with The Born Korea. The steak plate is the signature dish.",
      },
      nearby: {
        ko: "대전 대표 빵집 성심당 본점이 중구 은행동에 있어요. 본점 주변에 케익부띠끄, 옛맛솜씨, 성심당문화원 같은 매장이 모여 있고, 대전역 안에도 매장이 있어요. 대표 메뉴는 튀김소보로예요.\n성심당 본점 근처에 대전중앙시장과 으능정이 문화의 거리가 있어요.",
        en: "Sungsimdang, Daejeon's best-known bakery, has its main store in Eunhaeng-dong. Its cake shop, traditional sweets shop and culture center are nearby, and there's also a branch inside Daejeon Station. The signature item is the fried soboro bread (twigim soboro).\nDaejeon Central Market and Eunhaengjeong-i Culture Street are near the main store.",
      },
      tips: {
        ko: "2026 시즌 좌석 점유율은 98%를 넘었어요.",
        en: "Seats were over 98% full in 2026.",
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
        ko: "구장 주차장은 약 1,100대 규모이고 요금은 2,000원 수준이에요. 주변 도로 불법 주차는 단속해요.",
        en: "The ballpark lot holds about 1,100 cars and costs around 2,000 won. Illegal street parking nearby is enforced.",
      },
      seats: {
        ko: "관람석은 약 2만 4천 석으로 KBO 구장 중 가장 커요. 국내 첫 팔각형 구장이에요.\n다른 구장과 달리 홈팀 삼성이 3루 쪽을 써요. 삼성 응원석은 3루 쪽, 원정팀은 1루 쪽이에요.",
        en: "With about 24,000 seats, it's the largest KBO ballpark, and Korea's first octagonal one.\nUnlike most parks, the home team Samsung uses the third-base side. Samsung fans sit on the third-base side and visiting fans on the first-base side.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.\n짐을 맡길 수 있는 물품보관대를 무료로 운영해요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules.\nFree lockers are available for items you can't take in." },
      food: {
        ko: "치킨, 분식, 버거 등 매장이 다양하고, 3루 쪽에 짬뽕만두 매장이 있어요.",
        en: "There's chicken, street food and burgers, and a jjamppong dumpling stand on the third-base side.",
      },
      nearby: {
        ko: "대구는 막창(구운 소·돼지 곱창)으로 알려진 도시예요. 2호선 대공원역에서 가까운 수성구와 안지랑 곱창골목에 막창·곱창집이 많아요.\n도심에는 대구 최대 전통시장인 서문시장이 있고, 야시장이 열려요.",
        en: "Daegu is known for makchang (grilled intestines). There are many makchang and gopchang places in Suseong-gu near the ballpark and in the Anjirang Gopchang Alley.\nDowntown, Seomun Market is Daegu's largest traditional market and hosts a night market.",
      },
      tips: {
        ko: "경기 중에 구장 외벽 조명이 삼성이 이기면 파란색, 지면 빨간색으로 바뀌어요.\n2026 시즌 초반 홈경기 45경기 중 36경기가 매진됐어요.",
        en: "During games, the ballpark's exterior lights turn blue when Samsung is winning and red when it's losing.\nIn 2026, 36 of the first 45 home games sold out.",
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
        ko: "주차장은 종합운동장과 같이 써서, 다른 행사가 겹치는 날에는 자리가 부족해요.",
        en: "Parking is shared with the sports complex and runs short when other events are on.",
      },
      seats: {
        ko: "2019년 문을 연 구장이에요. 홈팀 NC 응원석은 1루 쪽, 원정팀은 3루 쪽이에요.\n내야석 첫 줄이 그라운드와 같은 높이에서 시작해서 선수들과 거리가 가까워요.\n외야 잔디석, 바비큐존, 스카이박스가 있어요.",
        en: "Opened in 2019. NC fans sit on the first-base side, visiting fans on the third-base side.\nThe first infield row sits level with the field, close to the players.\nThere's outfield grass seating, a barbecue zone and sky boxes.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "구장 앞 '마산 야구의 거리'에 식당과 가게가 모여 있어요.",
        en: "\"Masan Baseball Street\" in front of the ballpark is lined with restaurants and shops.",
      },
      nearby: {
        ko: "구장 앞에 '마산 야구의 거리'가 있어요. NC 창단 이후 식당, 카페, 술집이 모였어요.\n마산합포구 오동동에는 아귀찜 가게 약 20곳이 모인 '오동동 아구찜거리'가 있어요. 아귀찜은 1960년대 마산에서 시작된 음식이에요. 근처에 마산어시장도 있어요.",
        en: "\"Masan Baseball Street\" in front of the ballpark has filled with restaurants, cafés and bars since NC was founded.\nIn Odong-dong, Masanhappo-gu, about 20 restaurants make up \"Odong-dong Agujjim Street\". Agujjim (spicy braised monkfish) started in Masan in the 1960s. Masan Fish Market is nearby.",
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
        ko: "관람석은 약 2만 4,500석이에요. 홈팀 롯데 응원석은 1루 쪽, 원정팀은 3루 쪽이에요.\n내야와 외야 통로가 이어져 있어 한 바퀴 돌 수 있어요.\n외야석과 중앙 상단석은 가격이 저렴한 편이고, 1루 테이블석도 있어요. 햇빛을 가리는 지붕이 적어요.",
        en: "The ballpark seats about 24,500. Lotte fans sit on the first-base side, visiting fans on the third-base side.\nThe infield and outfield concourses connect all the way around.\nOutfield and upper center seats are the cheapest, and there are table seats on the first-base side. There's little shade.",
      },
      rules: { ko: "1인당 가방 1개와 쇼핑백 1개까지 가지고 들어갈 수 있고, 입장할 때 간단한 소지품 검사를 해요.\n음료는 1리터 이하 페트병만 가능하고, 캔과 유리병은 안 돼요.\n구장별 세부 규정은 구단 공지를 확인하세요.", en: "Each person can bring one bag and one shopping bag. There is a quick bag check at the entrance.\nDrinks must be in plastic bottles of 1 liter or less. Cans and glass bottles are not allowed.\nCheck the team's notices for ballpark-specific rules." },
      food: {
        ko: "소떡소떡 같은 간식과, 야구 배트 모양 탭으로 따라주는 생맥주 '동래라거'를 팔아요. 스마트폰으로 주문하는 매장도 있어요.",
        en: "Snacks like sotteok-sotteok (sausage and rice cake skewers) and Dongnae Lager, poured from bat-shaped taps, are sold here. Some stands take orders by smartphone.",
      },
      nearby: {
        ko: "부산의 대표 음식으로는 돼지국밥과 밀면이 있어요.\n사직야구장 북쪽 동래구에는 동래온천과 동래파전으로 알려진 동래 일대가 있어요.\n자갈치시장과 국제시장은 남포동(1호선 자갈치역·남포역)에 있어요.",
        en: "Busan's signature dishes include dwaeji-gukbap (pork and rice soup) and milmyeon (cold wheat noodles).\nJust north of the ballpark, Dongnae is known for its hot springs and Dongnae pajeon (scallion pancake).\nJagalchi Fish Market and Gukje Market are in Nampo-dong (Jagalchi and Nampo stations on Line 1).",
      },
      tips: {
        ko: "사직은 '세계에서 가장 큰 노래방'이라는 별명이 있어요. '부산 갈매기', '돌아와요 부산항에' 떼창과 주황색 비닐봉지 응원이 대표적이에요.",
        en: "Sajik is nicknamed \"the world's biggest karaoke room\". Fans sing \"Busan Galmaegi\" and \"Dorawayo Busanhang-e\" together and wave orange plastic bags.",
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
        ko: "구장 안 카페에서 야구공 모양 빵을 팔아요.",
        en: "The in-park café sells baseball-shaped bread.",
      },
      nearby: {
        ko: "KTX 광주송정역 바로 앞에 '1913 송정역시장'이 있고, 근처에 떡갈비 식당이 모인 송정 떡갈비 거리가 있어요.\n광주 남구에는 근대 건축물이 남아 있는 양림동 역사문화마을이 있어요.",
        en: "Right outside Gwangju Songjeong KTX Station is the \"1913 Songjeong Station Market\", and nearby is Songjeong Tteokgalbi Street, lined with grilled short-rib patty restaurants.\nYangnim-dong in Nam-gu is a historic neighborhood with preserved early-modern buildings.",
      },
    },
  },
];

export const getStadium = (slug: string) => stadiums.find((s) => s.slug === slug);
export const stadiumsInCity = (cityId: string) =>
  stadiums.filter((s) => s.cityId === cityId);
