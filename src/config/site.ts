// 사이트 이름·기본 설정은 전부 여기 한 곳에서 관리한다.
// 서비스 이름이 정해지면 name만 바꾸면 전체 사이트에 반영된다.
export const siteConfig = {
  name: {
    ko: "요한의 야구웹",
    en: "Yohan's Baseball",
  },
  tagline: {
    ko: "처음 가는 야구장, 여기서부터",
    en: "Your first trip to a Korean ballpark starts here",
  },
  // 정식 도메인이 생기면 교체
  url: "https://example.com",
} as const;
