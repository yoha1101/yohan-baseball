import type { City } from "./types";

export const cities: City[] = [
  { id: "seoul", name: { ko: "서울", en: "Seoul" }, region: "capital" },
  { id: "incheon", name: { ko: "인천", en: "Incheon" }, region: "capital" },
  { id: "suwon", name: { ko: "수원", en: "Suwon" }, region: "capital" },
  { id: "daejeon", name: { ko: "대전", en: "Daejeon" }, region: "chungcheong" },
  { id: "daegu", name: { ko: "대구", en: "Daegu" }, region: "yeongnam" },
  { id: "changwon", name: { ko: "창원", en: "Changwon" }, region: "yeongnam" },
  { id: "busan", name: { ko: "부산", en: "Busan" }, region: "yeongnam" },
  { id: "gwangju", name: { ko: "광주", en: "Gwangju" }, region: "honam" },
];

export const getCity = (id: string) => cities.find((c) => c.id === id);
