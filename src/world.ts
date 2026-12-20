import { makeCache } from "./Cache";
import { stations } from "./Corridor";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
type Paint = number | T.Material;
type Point = [number, number, number];
export function buildWorld() {
  const room = new T.Scene(),
    chip = new T.Scene(),
    V = T.Vector3;
  let parent: T.Object3D = room;
  function put<O extends T.Object3D>(o: O, x: number, y: number, z: number) {
    parent.add(o);
    o.position.set(x, y, z);
    return o;
  }
  function mesh(g: T.BufferGeometry, c: Paint, ...p: Point) {
    return put(
      new T.Mesh(
        g,
        typeof c !== "number" ? c : new T.MeshStandardMaterial({ color: c }),
      ),
      ...p,
    );
  }
  const box = (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      c: Paint,
      f = 0,
    ) =>
      mesh(
        f ? new RoundedBoxGeometry(w, h, d, 3, f) : new T.BoxGeometry(w, h, d),
        c,
        x,
        y,
        z,
      ),
    ball = (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      c: Paint,
    ) => {
      let o = mesh(new T.SphereGeometry(1, 24, 18), c, x, y, z);
      o.scale.set(w, h, d);
      return o;
    },
    glow = (color: number) => new T.MeshBasicMaterial({ color }),
    bar = (a: Point, b: Point, w: number, c: Paint) => {
      let v = new V(...a),
        u2 = new V(...b),
        o = mesh(
          new T.CylinderGeometry(w, w, v.distanceTo(u2), 16),
          c,
          ...v.clone().lerp(u2, 0.5).toArray(),
        );
      o.quaternion.setFromUnitVectors(new V(0, 1, 0), u2.sub(v).normalize());
      return o;
    },
    light = (x: number, y: number, z: number, c: number, p: number) =>
      put(new T.PointLight(c, p), x, y, z);
  let ink = 1053469,
    wood = 8667430,
    blue = 3229288,
    skin = 12084804,
    gold = glow(16756552),
    rand = Math.random;
  room.background = new T.Color(2117750);
  put(new T.HemisphereLight(11984127, 6769238, 1.3), 0, 5, 0);
  light(-0.4, 2.55, 0.7, 16749109, 9);
  light(1, 2.4, 1, 4643583, 5);
  light(4, 4, 1, 16750399, 17);
  function texture(
    w: number,
    h: number,
    draw: (ctx: CanvasRenderingContext2D) => void,
  ) {
    let c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d")!);
    let t2 = new T.CanvasTexture(c);
    t2.colorSpace = T.SRGBColorSpace;
    return new T.MeshBasicMaterial({ map: t2 });
  }
  let skyline = texture(2048, 1024, (g) => {
    let gr = g.createLinearGradient(0, 0, 0, 1024);
    gr.addColorStop(0, "#061532");
    gr.addColorStop(0.6, "#327ba2");
    gr.addColorStop(1, "#ee8764");
    g.fillStyle = gr;
    g.fillRect(0, 0, 2048, 1024);
    for (let j = 0; j < 3; j++)
      for (let x = 0; x < 2048; x += 72) {
        let y = 180 + rand() * 360 + j * 145;
        g.fillStyle = ["#225173", "#143453", "#071829"][j];
        g.fillRect(x, y, 70, 900);
        for (let i = y + 8; i < 1024; i += 14)
          for (let a = 5; a < 65; a += 11)
            if (rand() < 0.38) {
              g.fillStyle = rand() < 0.38 ? "#ffc47a" : "#70c7e3";
              g.fillRect(x + a, i, 6, 5);
            }
      }
  });
  box(0, 2, -6, 24, 12, 0.1, skyline).userData.action = "weather";
  for (let x = -8; x < 5; x += 3) box(x, 3, -2, 0.12, 12, 0.2, ink);
  box(0, 1, -2, 20, 0.16, 0.24, ink);
  box(5, 3, -2, 4, 10, 0.3, 3483194);
  let rain = new Float32Array(900 * 6);
  for (let i = 0; i < rain.length; i += 6) {
    rain[i] = rain[i + 3] = rand() * 10.8 - 8;
    rain[i + 1] = rand() * 10;
    rain[i + 4] = rain[i + 1] - 0.03 - rand() * 0.16;
    rain[i + 2] = rain[i + 5] = -2.5;
  }
  let geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(rain, 3));
  let drops = put(
    new T.LineSegments(
      geo,
      new T.LineBasicMaterial({
        color: 10152447,
        transparent: true,
        opacity: 0.62,
      }),
    ),
    0,
    0,
    0,
  );
  box(2, 1.15, 0.1, 8, 0.16, 2.8, wood, 0.05);
  for (let y of [2.95, 4.15]) {
    box(4.5, y, -1.47, 3, 0.1, 0.8, wood);
    box(4.5, y - 0.06, -1.22, 3, 0.035, 0.04, gold);
    for (let i = 0; i < 11; i++) {
      let h = 0.45 + rand() * 0.44;
      box(
        3.25 + i * 0.17,
        y + 0.05 + h / 2,
        -1.5,
        0.145,
        h,
        0.4,
        [blue, wood, 12230777, ink][i % 4],
      );
    }
  }
  let code = texture(960, 580, (g) => {
    g.fillStyle = "#07182a";
    g.fillRect(0, 0, 960, 580);
    for (let j = 0; j < 30; j++)
      for (let i = 0, x = 95 + (j % 5) * 24; i < 2 + rand() * 5; i++) {
        g.fillStyle = ["#60caff", "#ff937c", "#d997ff", "#6bffbf"][
          Math.floor(rand() * 4)
        ];
        let w = 20 + rand() * 112;
        g.fillRect(x, 25 + j * 18, w, 7);
        x += w + 11;
      }
  });
  function zone(action: string) {
    const group = new T.Group();
    group.userData.action = action;
    room.add(group);
    parent = group;
    return group;
  }
  for (let x of [1, 3.36]) {
    zone(x === 1 ? "go" : "work");
    box(x, 1.6, 0, 0.15, 0.7, 0.16, ink);
    box(x, 2.37, 0, 2.32, 1.48, 0.13, ink, 0.055);
    box(x, 2.37, 0.07, 2.21, 1.35, 0.01, code);
  }
  zone("terminal");
  box(1.52, 1.26, 1, 1.64, 0.07, 0.52, ink);
  for (let i = 0; i < 15; i++)
    for (let j = 0; j < 4; j++)
      box(
        0.79 + i * 0.104,
        1.31,
        0.82 + j * 0.12,
        0.093,
        0.05,
        0.095,
        j == 0 ? gold : blue,
      );
  zone("light");
  bar([-0.9, 1.23, 0], [-1.14, 2.35, 0], 0.044, ink);
  bar([-1.14, 2.35, 0], [-0.49, 2.89, 0.25], 0.045, ink);
  mesh(new T.CylinderGeometry(0.12, 0.35, 0.36, 32), ink, -0.49, 2.76, 0.25);
  ball(-0.49, 2.56, 0.25, 0.26, 0.07, 0.26, gold);
  zone("shake");
  bar([0.2, 1.24, 1], [0.2, 1.76, 1], 0.14, 0x319096);
  bar([0.2, 1.74, 1], [0.2, 1.83, 1], 0.155, ink);
  box(0.2, 1.85, 1, 0.15, 0.07, 0.12, gold, 0.02);
  bar([0.2, 1.48, 1], [0.2, 1.51, 1], 0.145, gold);
  const plant = zone("water");
  plant.position.y = 1.68;
  for (let i = 0; i < 14; i++)
    ball(
      -1.38 + rand() * 0.48,
      0.07 + rand() * 0.43,
      1,
      0.085,
      0.35,
      0.095,
      3174997,
    ).rotation.z = rand() * 2 - 1;
  zone("water");
  bar([-1.15, 1.23, 1], [-1.15, 1.68, 1], 0.25, 11627076);
  zone("interrupt");
  ball(2.52, 1.47, 1.89, 0.69, 0.99, 0.5, blue);
  ball(2.5, 2, 1.98, 0.68, 0.34, 0.52, 2505046);
  bar([2.42, 2, 1.75], [2.33, 2.55, 1.65], 0.24, skin);
  let head = put(new T.Group(), 2.24, 2.76, 1.67);
  parent = head;
  head.userData.action = "interrupt";
  head.rotation.y = 0.76;
  ball(0, 0, 0, 0.48, 0.57, 0.5, skin);
  ball(0, 0.17, 0.06, 0.54, 0.55, 0.53, ink);
  for (let i = 0; i < 32; i++) {
    let a = i * 2.4;
    ball(
      0.41 * Math.sin(a),
      0.39 + rand() * 0.16,
      0.39 * Math.cos(a),
      0.17,
      0.18,
      0.17,
      ink,
    );
  }
  for (let s of [-1, 1]) {
    ball(s * 0.51, 0.02, 0, 0.11, 0.26, 0.22, 2303287).userData.action =
      "music";
    ball(s * 0.6, 0.02, 0, 0.035, 0.17, 0.15, gold).userData.action = "music";
  }
  parent = room;
  box(2.85, 1.05, 2.5, 1.48, 1.94, 0.34, 1645870, 0.16);
  let fingers: T.Mesh[] = [];
  for (let s of [-1, 1]) {
    let elbow: Point = [2.45 + s * 0.68, 1.32, 1.87 - s * 0.25],
      x = 1.58 + s * 0.44;
    bar([2.45 + s * 0.48, 1.84, 1.83 - s * 0.18], elbow, 0.205, blue);
    ball(...elbow, 0.2, 0.2, 0.2, blue);
    bar(elbow, [x, 1.42, 1.14], 0.155, blue);
    ball(x, 1.43, 1.1, 0.164, 0.1, 0.165, skin);
    for (let i = 0; i < 4; i++)
      fingers.push(
        ball(x - 0.1 + i * 0.066, 1.39, 0.956, 0.032, 0.044, 0.112, skin),
      );
  }
  const cat = makeCache();
  room.add(cat.root);
  parent = chip;
  chip.background = new T.Color(264215);
  chip.fog = new T.FogExp2(594729, 0.057);
  put(new T.HemisphereLight(9616639, 2167828, 2), 0, 4, 0);
  box(0, -0.2, -25, 50, 0.4, 80, ink);
  let packets: T.Mesh[] = [];
  for (let i = 0; i < 18; i++) {
    let x = (i - 9) * 0.24;
    box(x, 0.012, -25, 0.022, 0.02, 80, gold);
    packets.push(ball(x, 0.09, 0, 0.06, 0.06, 0.44, glow(16774852)));
  }
  for (let j = 0; j < 30; j++)
    for (let s of [-1, 1]) {
      let x = s * (3.5 + rand() * 2),
        z = 5 - j * 2,
        h = 1 + rand() * 6;
      box(x, h / 2, z, 2, h, 1.85, blue, 0.06);
      for (let i = 0; i < 5; i++)
        box(x - s * 1.01, h * 0.8 - i * 0.12, z, 0.03, 0.04, 1, gold);
    }
  stations.forEach(({ color, symbol }, i) => {
    const z = -5 - i * 12;
    const neon = glow(new T.Color(color).getHex());
    box(0, 0.22, z, 4, 0.42, 4, neon);
    box(0, 0.46, z, 3.8, 0.2, 3.8, ink);
    light(0, 2, z, new T.Color(color).getHex(), 40);
    for (const side of [-1, 1]) box(2.1 * side, 2.6, z, 0.08, 5.2, 0.08, neon);
    box(0, 5.2, z, 4.28, 0.08, 0.08, neon);
    const badge = texture(256, 256, (ctx) => {
      ctx.fillStyle = "#091426";
      ctx.fillRect(0, 0, 256, 256);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 138px monospace";
      ctx.fillStyle = color;
      ctx.fillText(symbol, 128, 128);
    });
    mesh(new T.CircleGeometry(1, 64), badge, 0, 2.6, z);
    mesh(new T.TorusGeometry(1, 0.035, 10, 64), neon, 0, 2.6, z + 0.01);
  });
  const beach = new T.Scene();
  parent = beach;
  const sky = texture(1024, 1024, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 0, 1024);
    g.addColorStop(0, "#392557");
    g.addColorStop(0.31, "#ec727f");
    g.addColorStop(0.56, "#ffc383");
    g.addColorStop(1, "#ff996b");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 1024);
  });
  box(0, 2, -23, 90, 30, 0.1, sky);
  ball(3.9, 3, -13, 1.45, 1.45, 0.6, glow(0xffedaa));
  box(0, -0.12, -8, 65, 0.2, 30, glow(0x37607b));
  const waves = [];
  for (let i = 0; i < 190; i++) {
    const z = -15 + rand() * 18,
      x = (rand() - 0.5) * 17;
    waves.push(
      box(
        x,
        0.01,
        z,
        0.12 + rand() * 0.9,
        0.015,
        0.035,
        glow(Math.abs(x - (7 - z) * 0.195) < 1.5 ? 0xffbd87 : 0x6897a0),
      ),
    );
  }
  ball(0, -0.48, 5, 12, 0.78, 4.5, glow(0xbe7771));
  const dark = glow(0x201831);
  for (const side of [-1, 1]) {
    const x = side * 3.2;
    bar([side * 4, -0.5, 1], [x, 3.85, 1], 0.12, dark);
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 5;
      let last: Point = [x, 3.85, 1];
      for (let n = 1; n <= 8; n++) {
        const r = n * 0.26,
          point: Point = [
            x + Math.sin(a) * r,
            3.85 + r * (1.1 - 0.12 * (j % 3)) - 0.65 * r * r,
            1 + Math.cos(a) * r,
          ];
        bar(last, point, 0.025 + 0.089 * Math.sin(n * 0.38), dark);
        last = point;
      }
    }
  }
  return {
    beach,
    waves,
    room,
    cat,
    plant,
    chip,
    head,
    drops,
    fingers,
    packets,
    dispose() {
      for (const scene of [room, chip, beach])
        scene.traverse((o) => {
          if (o instanceof T.Mesh || o instanceof T.LineSegments) {
            o.geometry.dispose();
            o.material.map?.dispose();
            o.material.dispose();
          }
        });
    },
  };
}
