"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { Locale } from "@/data/types";
import { BASE_PATH, TIERS, buildZones, geometry, getModel, seatPoint, type Level, type StadiumModel, type Zone } from "./models";

type Labels = {
  title: string;
  lead: string;
  overview: string;
  hint: string;
  seatHint: string;
  disclaimer: string;
  levels: Record<Level, string>;
  noWebgl: string;
};

const COLORS = {
  bg: 0x0f3a2c,
  concourse: 0x1b2d26,
  foul: 0x2f6b3f,
  fair: 0x3b8248,
  dirt: 0xa0704a,
  line: 0xf3f5f2,
  wall: 0x1a2f5a,
  pole: 0xf5c518,
  tiers: { 1: 0x6f7f8c, 2: 0x637381, 3: 0x586876, 4: 0x4e5d6a } as Record<number, number>,
  premium: 0x9c5a5a,
  grass: 0x4f9a55,
  hover: 0xc9d3db,
  selected: 0x9aa9b4,
};

const FIELD_FOCUS = new THREE.Vector3(0, 1, -22); // 마운드와 홈 사이

/** 관중석 한 구역: 안쪽 가장자리에서 바깥쪽으로 올라가는 경사면 + 앞면 벽 */
function buildZoneGeometry(m: StadiumModel, zone: Zone) {
  const { bowlCenter: BOWL_CENTER, bowlRadius } = geometry(m);
  const tier = zone.ring ?? TIERS[zone.level];
  const back = zone.back ?? (!m.zones && zone.level === m.levels);
  const steps = Math.max(8, Math.round(Math.abs(zone.phi[1] - zone.phi[0]) / 3));
  const pos: number[] = [];
  const idx: number[] = [];
  const front = Math.max(0, tier.y0 - 2.5);
  for (let i = 0; i <= steps; i++) {
    const phi = zone.phi[0] + ((zone.phi[1] - zone.phi[0]) * i) / steps;
    const rad = (phi * Math.PI) / 180;
    const r = bowlRadius(phi);
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    const p = (dr: number, y: number) => pos.push(BOWL_CENTER.x + (r + dr) * s, y, BOWL_CENTER.z + (r + dr) * c);
    p(tier.dr0, front); // 0: 앞면 아래
    p(tier.dr0, tier.y0); // 1: 앞쪽 가장자리
    p(tier.dr1, tier.y1); // 2: 뒤쪽 가장자리
    p(tier.dr1, tier.y1 + (back ? 5 : 0)); // 3: 맨 위층 뒤 벽
    if (i < steps) {
      const a = i * 4;
      const b = (i + 1) * 4;
      idx.push(a + 1, b + 1, a + 2, b + 1, b + 2, a + 2); // 좌석 경사면
      idx.push(a, b, a + 1, b, b + 1, a + 1); // 앞면 벽
      if (back) idx.push(a + 2, b + 2, a + 3, b + 2, b + 3, a + 3); // 뒤 벽
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** 관중석 바깥 정보: 각도별로 가장 바깥 관중석의 깊이와 높이 */
function outerAt(m: StadiumModel, phi: number) {
  let dr = 0;
  let y = 0;
  buildZones(m).forEach((z) => {
    if (phi < z.phi[0] || phi > z.phi[1]) return;
    const r = z.ring ?? TIERS[z.level];
    if (r.dr1 > dr) dr = r.dr1;
    if (r.y1 > y) y = r.y1;
  });
  return { dr, y };
}

/** 외관: 바깥 벽, 윗층 지붕(캐노피), 조명탑 */
function addExterior(scene: THREE.Scene, m: StadiumModel) {
  const { bowlCenter, bowlRadius } = geometry(m);
  const at = (phi: number, dr: number, y: number) => {
    const rad = (phi * Math.PI) / 180;
    const r = bowlRadius(phi) + dr;
    return [bowlCenter.x + r * Math.sin(rad), y, bowlCenter.z + r * Math.cos(rad)] as const;
  };
  const strip = (from: number, to: number, f: (phi: number) => [number, number, number, number] | null, color: number, opacity = 1) => {
    const pos: number[] = [];
    const idx: number[] = [];
    let n = 0;
    let prev = false;
    for (let phi = from; phi <= to + 0.001; phi += 2) {
      const v = f(phi);
      if (!v) {
        prev = false;
        continue;
      }
      const [dr0, y0, dr1, y1] = v;
      pos.push(...at(phi, dr0, y0), ...at(phi, dr1, y1));
      if (prev) idx.push(n - 2, n, n - 1, n, n + 1, n - 1);
      n += 2;
      prev = true;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(
      g,
      new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide, transparent: opacity < 1, opacity }),
    );
    mesh.raycast = () => {};
    scene.add(mesh);
  };

  // 바깥 벽: 관중석 맨 뒤를 따라 바닥부터 세운다
  strip(-180, 180, (phi) => {
    const o = outerAt(m, phi);
    return o.dr ? [o.dr + 0.5, 0, o.dr + 0.5, o.y + 3] : null;
  }, m.dome ? 0x8a949c : 0xb9c1c7);

  // 윗층을 덮는 흰 지붕: 바깥에서 안쪽으로 살짝 들린 판
  if (m.canopy) {
    const [a, b] = m.canopy;
    strip(a, b, (phi) => {
      const o = outerAt(m, phi);
      if (!o.dr) return null;
      return [o.dr + 1, o.y + 9, Math.max(0, o.dr - 13), o.y + 11];
    }, 0xf2f4f5, 0.55);
  }

  // 조명탑
  (m.lightTowers ?? []).forEach((phi) => {
    const o = outerAt(m, phi);
    const [x, , z] = at(phi, o.dr + 3, 0);
    const h = Math.max(o.y, 15) + 22;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.2, h, 8), new THREE.MeshLambertMaterial({ color: 0xc7cdd2 }));
    pole.position.set(x, h / 2, z);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(8, 5, 1.5), new THREE.MeshBasicMaterial({ color: 0xfff3c4 }));
    lamp.position.set(x, h, z);
    lamp.lookAt(0, h - 10, -40);
    [pole, lamp].forEach((o3) => {
      o3.raycast = () => {};
      scene.add(o3);
    });
  });
}

/** 좌우 폴 위치와, 중앙 펜스를 지나는 외야 곡선의 조절점 */
function fence(m: StadiumModel) {
  const r = m.right / Math.SQRT2;
  const l = m.left / Math.SQRT2;
  const rp = new THREE.Vector2(r, r);
  const lp = new THREE.Vector2(-l, l);
  // 2차 베지어의 가운데(t=0.5)가 중앙 펜스 (0, center)를 지나도록
  const ctrl = new THREE.Vector2(-0.5 * (rp.x + lp.x), 2 * m.center - 0.5 * (rp.y + lp.y));
  return { rp, lp, ctrl };
}

/** 페어 지역 모양 (홈 → 우측 폴 → 중앙 → 좌측 폴) */
function fairShape(m: StadiumModel) {
  const { rp, lp, ctrl } = fence(m);
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(rp.x, rp.y);
  s.quadraticCurveTo(ctrl.x, ctrl.y, lp.x, lp.y);
  s.lineTo(0, 0);
  return s;
}

function flat(geometry: THREE.BufferGeometry, color: number, y: number) {
  const m = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  return m;
}

function buildScene(scene: THREE.Scene, m: StadiumModel) {
  const { bowlCenter: BOWL_CENTER, bowlRadius } = geometry(m);
  scene.background = new THREE.Color(COLORS.bg);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334433, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.2);
  sun.position.set(60, 120, 40);
  scene.add(sun);

  // 바닥과 파울 지역
  const concourse = flat(new THREE.CircleGeometry(220, 64), COLORS.concourse, -0.05);
  concourse.position.set(BOWL_CENTER.x, -0.05, BOWL_CENTER.z);
  scene.add(concourse);
  const foulShape = new THREE.Shape();
  for (let i = 0; i <= 72; i++) {
    const phi = (i / 72) * 360;
    const rad = (phi * Math.PI) / 180;
    const r = bowlRadius(phi);
    const x = BOWL_CENTER.x + r * Math.sin(rad);
    const y = -(BOWL_CENTER.z + r * Math.cos(rad)); // 도형의 y는 화면의 -z
    if (i === 0) foulShape.moveTo(x, y);
    else foulShape.lineTo(x, y);
  }
  scene.add(flat(new THREE.ShapeGeometry(foulShape), COLORS.foul, 0));
  scene.add(flat(new THREE.ShapeGeometry(fairShape(m), 48), COLORS.fair, 0.02));

  // 마운드·베이스·홈 주변 흙
  const b = BASE_PATH / Math.SQRT2;
  const dirt: [number, number, number][] = [
    [0, 0, 4.2],
    [b, b, 2],
    [0, 2 * b, 2],
    [-b, b, 2],
    [0, 18.44, 2.7],
  ];
  dirt.forEach(([x, y, r]) => {
    const d = flat(new THREE.CircleGeometry(r, 32), COLORS.dirt, 0.04);
    d.position.set(x, 0.04, -y);
    scene.add(d);
  });

  // 파울 라인과 베이스 라인
  const { rp, lp, ctrl } = fence(m);
  const lineMat = new THREE.LineBasicMaterial({ color: COLORS.line });
  const addLine = (pts: [number, number][]) => {
    const g = new THREE.BufferGeometry().setFromPoints(pts.map(([x, y]) => new THREE.Vector3(x, 0.07, -y)));
    scene.add(new THREE.Line(g, lineMat));
  };
  addLine([[rp.x, rp.y], [0, 0], [lp.x, lp.y]]);
  addLine([[b, b], [0, 2 * b], [-b, b]]);

  // 외야 펜스
  const wallPts: THREE.Vector3[] = [];
  const curve = new THREE.QuadraticBezierCurve(rp, ctrl, lp);
  curve.getPoints(40).forEach((p) => wallPts.push(new THREE.Vector3(p.x, 0, -p.y)));
  const wallPos: number[] = [];
  const wallIdx: number[] = [];
  wallPts.forEach((p, i) => {
    // 우측에서 좌측으로 갈수록 펜스 높이를 이어서 바꾼다 (대전 몬스터월 같은 비대칭 구장)
    const k = i / (wallPts.length - 1);
    const h = k < 0.35 ? m.wall[1] : k > 0.65 ? m.wall[0] : m.wall[1] + ((k - 0.35) / 0.3) * (m.wall[0] - m.wall[1]);
    wallPos.push(p.x, 0, p.z, p.x, h, p.z);
    if (i < wallPts.length - 1) {
      const a = i * 2;
      wallIdx.push(a, a + 2, a + 1, a + 2, a + 3, a + 1);
    }
  });
  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute("position", new THREE.Float32BufferAttribute(wallPos, 3));
  wallGeo.setIndex(wallIdx);
  wallGeo.computeVertexNormals();
  scene.add(new THREE.Mesh(wallGeo, new THREE.MeshLambertMaterial({ color: COLORS.wall, side: THREE.DoubleSide })));

  // 파울 폴
  [rp, lp].forEach((p) => {
    const pm = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 22, 8), new THREE.MeshLambertMaterial({ color: COLORS.pole }));
    pm.position.set(p.x, 11, -p.y);
    scene.add(pm);
  });

  // 외야 전광판
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(m.board ?? 40, 12, 1.5),
    new THREE.MeshBasicMaterial({ color: 0x0b0f0d }),
  );
  const br = bowlRadius(180) + 26;
  board.position.set(BOWL_CENTER.x, 24, BOWL_CENTER.z - br);
  scene.add(board);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry((m.board ?? 40) - 4, 9), new THREE.MeshBasicMaterial({ color: 0x1f5442 }));
  glow.position.set(BOWL_CENTER.x, 24, BOWL_CENTER.z - br + 0.8);
  scene.add(glow);

  addExterior(scene, m);
  if (!m.dome) return;
  // 돔 지붕 (높이 약 67m, 뼈대만 흐리게)
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(150, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0xe8ecef, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }),
  );
  dome.scale.y = 0.45;
  dome.position.set(BOWL_CENTER.x, 0, BOWL_CENTER.z);
  dome.raycast = () => {};
  scene.add(dome);
}

const baseColor = (zone: Zone) =>
  zone.kind === "premium" ? COLORS.premium : zone.kind === "grass" ? COLORS.grass : COLORS.tiers[zone.level];

/** 버튼에는 층 이름을 빼고 보여준다 ("1층 포수 뒤" → "포수 뒤") */
const shortName = (name: string) => {
  const s = name.replace(/^\d층 |^Level \d, /, "");
  return s.charAt(0).toUpperCase() + s.slice(1);
};

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export default function SeatViewer({ slug, lang, labels }: { slug: string; lang: Locale; labels: Labels }) {
  const model = getModel(slug);
  const ZONES = buildZones(model);
  const levels = ([1, 2, 3, 4] as Level[]).filter((l) => ZONES.some((z) => z.level === l));
  const mountRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{ fly: (id: string | null) => void } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const fallbackRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      // WebGL을 못 쓰는 브라우저면 안내 문구만 보여준다
      if (fallbackRef.current) fallbackRef.current.hidden = false;
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "none";

    const m = getModel(slug);
    const zones = buildZones(m);
    const { scale, bowlCenter } = geometry(m);
    const OVERVIEW_POS = new THREE.Vector3(150 * scale, 135 * scale, 95 * scale);
    const OVERVIEW_TARGET = new THREE.Vector3(bowlCenter.x, 0, bowlCenter.z);

    const scene = new THREE.Scene();
    buildScene(scene, m);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 1200);
    camera.position.copy(OVERVIEW_POS);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(OVERVIEW_TARGET);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.minDistance = 30;
    controls.maxDistance = 420;
    controls.update();

    // 구역 메시
    const meshes = new Map<string, THREE.Mesh>();
    zones.forEach((zone) => {
      const mat = new THREE.MeshLambertMaterial({ color: baseColor(zone), side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(buildZoneGeometry(m, zone), mat);
      mesh.userData.zoneId = zone.id;
      meshes.set(zone.id, mesh);
      scene.add(mesh);
    });

    let selectedId: string | null = null;
    let hoverId: string | null = null;
    const paint = () => {
      meshes.forEach((mesh, id) => {
        const zone = zones.find((z) => z.id === id)!;
        const color = id === selectedId ? COLORS.selected : id === hoverId ? COLORS.hover : baseColor(zone);
        (mesh.material as THREE.MeshLambertMaterial).color.setHex(color);
      });
    };

    const resize = () => {
      const w = mount.clientWidth;
      const h = Math.round(w < 640 ? w * 1.05 : w * 0.58);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // 카메라 이동
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let flight: { from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; start: number; seat: boolean } | null = null;

    const fly = (zone: Zone | null) => {
      selectedId = zone?.id ?? null;
      paint();
      let to: THREE.Vector3;
      let tTo: THREE.Vector3;
      if (zone) {
        const s = seatPoint(m, zone);
        to = new THREE.Vector3(s.x, s.y, s.z);
        // 좌석에서 그라운드를 바라보는 방향으로 아주 가까운 점을 중심으로 돌면 "고개 돌리기"처럼 느껴진다
        const dir = FIELD_FOCUS.clone().sub(to).normalize();
        tTo = to.clone().add(dir.multiplyScalar(0.6));
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.rotateSpeed = -0.35;
        controls.minDistance = 0;
        controls.maxPolarAngle = Math.PI;
      } else {
        to = OVERVIEW_POS.clone();
        tTo = OVERVIEW_TARGET.clone();
        controls.enableZoom = true;
        controls.enablePan = true;
        controls.rotateSpeed = 1;
        controls.minDistance = 30;
        controls.maxPolarAngle = Math.PI / 2.05;
      }
      if (reduce) {
        camera.position.copy(to);
        controls.target.copy(tTo);
        controls.update();
        return;
      }
      flight = { from: camera.position.clone(), to, tFrom: controls.target.clone(), tTo, start: performance.now(), seat: !!zone };
    };
    apiRef.current = { fly: (id: string | null) => fly(zones.find((z) => z.id === id) ?? null) };

    // 클릭(드래그가 아닐 때)으로 구역 선택
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const pick = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects([...meshes.values()], false)[0];
      return (hit?.object.userData.zoneId as string | undefined) ?? null;
    };
    let down: { x: number; y: number } | null = null;
    const onDown = (ev: PointerEvent) => (down = { x: ev.clientX, y: ev.clientY });
    const onUp = (ev: PointerEvent) => {
      if (!down) return;
      const moved = Math.hypot(ev.clientX - down.x, ev.clientY - down.y);
      down = null;
      if (moved > 6) return;
      const id = pick(ev);
      if (id) setSelected(id);
    };
    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse" || flight) return;
      const id = pick(ev);
      if (id !== hoverId) {
        hoverId = id;
        renderer.domElement.style.cursor = id ? "pointer" : "grab";
        paint();
      }
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("pointermove", onMove);

    let raf = 0;
    const tick = (now: number) => {
      if (flight) {
        const t = Math.min(1, (now - flight.start) / 1100);
        const k = ease(t);
        camera.position.lerpVectors(flight.from, flight.to, k);
        controls.target.lerpVectors(flight.tFrom, flight.tTo, k);
        if (t >= 1) flight = null;
      }
      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Line) {
          o.geometry.dispose();
          const m = o.material as THREE.Material | THREE.Material[];
          (Array.isArray(m) ? m : [m]).forEach((x) => x.dispose());
        }
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      apiRef.current = null;
    };
  }, [slug]);

  useEffect(() => {
    apiRef.current?.fly(selected);
  }, [selected]);

  const zone = ZONES.find((z) => z.id === selected);

  return (
    <section aria-labelledby="seat-view" className="mb-6 overflow-hidden rounded-lg bg-board text-white">
      <div className="px-5 pt-5">
        <h2 id="seat-view" className="text-lg font-bold">{labels.title}</h2>
        <p className="mt-1 text-sm text-white/70">{labels.lead}</p>
      </div>

      <div className="relative mt-4">
        <div ref={mountRef} className="w-full" />
        <p ref={fallbackRef} hidden className="px-5 py-10 text-white/70">
          {labels.noWebgl}
        </p>
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3">
          <p className="rounded bg-black/40 px-2 py-1 text-xs text-white/85">{zone ? labels.seatHint : labels.hint}</p>
          {zone && (
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="pointer-events-auto rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink hover:bg-lamp"
            >
              {labels.overview}
            </button>
          )}
        </div>
        {zone && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
            <p className="text-lg font-bold">{zone.name[lang]}</p>
            {zone.note && <p className="text-sm text-white/80">{zone.note[lang]}</p>}
          </div>
        )}
      </div>

      <div className="space-y-3 px-5 py-4">
        {levels.map((level) => (
          <div key={level} className="flex flex-wrap items-center gap-2">
            <span className="w-12 shrink-0 text-xs text-white/55">{model.levelNames?.[level]?.[lang] ?? labels.levels[level]}</span>
            {ZONES.filter((z) => z.level === level).map((z) => (
              <button
                key={z.id}
                type="button"
                aria-pressed={selected === z.id}
                onClick={() => setSelected(z.id)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                  selected === z.id ? "bg-lamp text-ink" : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {shortName(z.name[lang])}
              </button>
            ))}
          </div>
        ))}
        <p className="pt-1 text-xs text-white/50">{labels.disclaimer}</p>
      </div>
    </section>
  );
}
