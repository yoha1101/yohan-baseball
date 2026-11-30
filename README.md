# 요한의 야구웹 (가제)

KBO 10개 구단·9개 구장 가이드 + 팀 위키. 한국어/영어 지원.

## 처음 실행하기

1. [Node.js](https://nodejs.org) LTS 버전 설치
2. 이 폴더에서 터미널을 열고:

```bash
npm install
npm run dev
```

3. 브라우저에서 http://localhost:3000/ko/ (영어는 /en/)

## 배포용 빌드

```bash
npm run build
```

`out` 폴더가 만들어지고, 이 폴더를 그대로 Cloudflare Pages에 올리면 된다.

## 어디를 고치면 되나

| 하고 싶은 것 | 파일 |
| --- | --- |
| 사이트 이름 바꾸기 | `src/config/site.ts` |
| 구장 내용 채우기 (가는 법, 주차 등) | `src/data/stadiums.ts` 의 `sections` |
| 팀 위키 채우기 | `src/data/teams.ts` 의 `sections` |
| 검수 날짜 표시 | 각 구장·팀의 `lastVerified` 에 `"2027-01-15"` 형식으로 |
| 메뉴·버튼 문구 (한/영) | `src/i18n/dictionaries.ts` |
| 외국인 가이드 | `src/app/[lang]/guide/page.tsx` |
| 색상 | `src/app/globals.css` 맨 위 |

섹션 내용 예시:

```ts
sections: {
  access: {
    ko: "2호선·9호선 종합운동장역 ...",
    en: "Take Line 2 or 9 to Sports Complex Station ...",
  },
},
```

비어 있는 섹션은 화면에 자동으로 "준비 중"으로 나온다.
