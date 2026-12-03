import Link from "next/link";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-10m.json";
import type { Locale } from "@/data/types";
import { cities } from "@/data/cities";
import { stadiumsInCity } from "@/data/stadiums";
import { teamsAtStadium } from "@/data/teams";

// 지도 데이터: Natural Earth (퍼블릭 도메인), world-atlas 패키지
const W = 520;
const H = 640;

const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
const countries = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
const byId = (id: string) => countries.features.find((f) => f.id === id) as Feature<Geometry>;
const south = byId("410");
const neighbors = ["408", "392", "156"].map(byId).filter(Boolean);

// 본토와 제주까지만 화면에 꽉 차게 (먼 섬까지 맞추면 지도가 너무 작아진다)
const frame: Feature<Geometry> = {
  type: "Feature",
  properties: {},
  geometry: {
    type: "MultiPoint",
    coordinates: [
      [125.95, 33.15],
      [129.6, 38.65],
    ],
  },
};
const projection = geoMercator().fitExtent(
  [
    [30, 20],
    [W - 30, H - 20],
  ],
  frame,
);
const path = geoPath(projection);

/** 도시 이름표 위치 (핀 기준 오프셋). 수도권은 핀이 몰려 있어서 하나씩 손으로 잡았다 */
const labelPlacement: Record<string, { dx: number; dy: number; anchor: "start" | "end" }> = {
  seoul: { dx: 16, dy: -14, anchor: "start" },
  incheon: { dx: -14, dy: -4, anchor: "end" },
  suwon: { dx: 14, dy: 16, anchor: "start" },
  daejeon: { dx: 14, dy: 5, anchor: "start" },
  daegu: { dx: 14, dy: 5, anchor: "start" },
  changwon: { dx: -14, dy: 18, anchor: "end" },
  busan: { dx: 14, dy: 14, anchor: "start" },
  gwangju: { dx: -14, dy: 5, anchor: "end" },
};

export default function KoreaMap({ lang, label }: { lang: Locale; label: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={label} className="h-auto w-full">
      <rect width={W} height={H} fill="var(--board)" />
      {neighbors.map((f, i) => (
        <path key={i} d={path(f) ?? ""} fill="#164a39" stroke="#1f5442" strokeWidth={0.8} />
      ))}
      <path d={path(south) ?? ""} fill="#2a6a52" stroke="#3f8068" strokeWidth={1} />

      {cities.map((city) => {
        const stadiums = stadiumsInCity(city.id);
        const points = stadiums.map((s) => projection(s.coords) ?? [0, 0]);
        const [ax, ay] = points[0];
        const place = labelPlacement[city.id] ?? { dx: 14, dy: 5, anchor: "start" as const };
        const teamNames = stadiums
          .flatMap((s) => teamsAtStadium(s.slug))
          .map((t) => t.name[lang].replace(/^(\S+)\s.*$/, "$1"))
          .join(", ");
        const lx = ax + place.dx;
        const ly = ay + place.dy;

        return (
          <g key={city.id}>
            {stadiums.map((s, i) => {
              const [x, y] = points[i];
              return (
                <Link key={s.slug} href={`/${lang}/stadiums/${s.slug}/`} aria-label={s.name[lang]} className="group">
                  <circle cx={x} cy={y} r={16} fill="transparent" />
                  <circle cx={x} cy={y} r={6.5} fill="var(--lamp)" stroke="var(--board)" strokeWidth={2} className="transition-[r] group-hover:[r:9px]" />
                </Link>
              );
            })}
            <Link href={`/${lang}/stadiums/${stadiums[0].slug}/`} tabIndex={-1} aria-hidden>
              <text x={lx} y={ly} textAnchor={place.anchor} fill="var(--lamp)" fontSize={22} fontWeight={800}>
                {city.name[lang]}
              </text>
              <text x={lx} y={ly + 18} textAnchor={place.anchor} fill="rgba(255,255,255,0.75)" fontSize={12.5}>
                {teamNames}
              </text>
            </Link>
          </g>
        );
      })}
    </svg>
  );
}
