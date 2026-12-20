import {
  Group,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  ConeGeometry,
  MathUtils,
} from "three";

// Local +Z points from the hips to the nose.
export function makeCache() {
  const root = new Group();
  root.userData.action = "cache";
  const fur = new MeshStandardMaterial({ color: 0xe88036, emissive: 0x532008 });
  const cream = new MeshStandardMaterial({
    color: 0xffe3b2,
    emissive: 0x422519,
  });
  const stripe = new MeshStandardMaterial({ color: 0x7a341a });
  const black = new MeshStandardMaterial({ color: 0x171526 });
  const pink = new MeshStandardMaterial({ color: 0xe47872 });
  const sphere = new SphereGeometry(1, 16, 12);
  function joint(parent: Group, x: number, y: number, z: number) {
    const node = new Group();
    parent.add(node);
    node.position.set(x, y, z);
    return node;
  }
  function part(
    parent: Group,
    material: MeshStandardMaterial,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    ear = false,
  ) {
    const mesh = new Mesh(ear ? new ConeGeometry(1, 2, 5) : sphere, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    parent.add(mesh);
    return mesh;
  }
  const spine = joint(root, 0, 0.29, 0);
  part(spine, fur, 0, 0, 0, 0.17, 0.175, 0.31);
  part(spine, cream, 0, -0.068, 0.08, 0.15, 0.123, 0.225);
  const neck = joint(spine, 0, 0.165, 0.245);
  part(neck, fur, 0, 0, 0, 0.207, 0.182, 0.178);
  const eyes: Mesh[] = [];
  for (const side of [-1, 1]) {
    part(
      neck,
      fur,
      side * 0.132,
      0.165,
      0,
      0.098,
      0.125,
      0.088,
      true,
    ).rotation.z = -side * 0.22;
    part(neck, pink, side * 0.136, 0.17, 0.043, 0.055, 0.075, 0.055, true);
    part(neck, cream, side * 0.046, -0.056, 0.152, 0.067, 0.054, 0.044);
    eyes.push(
      part(neck, black, side * 0.082, 0.009, 0.161, 0.024, 0.034, 0.017),
    );
    part(neck, cream, side * 0.077, 0.024, 0.174, 0.008, 0.008, 0.006);
    for (const h of [-1, 1])
      part(
        neck,
        cream,
        side * 0.147,
        -0.061 + h * 0.02,
        0.158,
        0.091,
        0.004,
        0.004,
      ).rotation.z = h * side * 0.14;
    for (const z of [-0.12, -0.025, 0.07])
      part(spine, stripe, side * 0.135, 0.059, z, 0.026, 0.069, 0.018);
  }
  part(neck, pink, 0, -0.03, 0.199, 0.022, 0.015, 0.012);
  for (const x of [-0.048, 0, 0.048])
    part(neck, stripe, x, 0.126, 0.111, 0.012, 0.05, 0.018).rotation.x = -0.8;
  const legs = [0, 1, 2, 3].map((i) => {
    const hip = joint(
      root,
      i % 2 ? 0.095 : -0.095,
      0.277,
      i < 2 ? 0.164 : -0.164,
    );
    part(hip, fur, 0, -0.075, 0, 0.067, 0.113, 0.068);
    const knee = joint(hip, 0, -0.144, 0);
    part(knee, fur, 0, -0.056, 0, 0.046, 0.088, 0.046);
    part(knee, cream, 0, -0.119, 0.022, 0.058, 0.045, 0.078);
    return { hip, knee };
  });
  let parent = joint(spine, 0, 0.05, -0.24);
  const tail = Array.from({ length: 10 }, (_, i) => {
    parent = joint(parent, 0, i ? 0.054 : 0, 0);
    part(
      parent,
      i === 9 ? cream : i % 3 === 1 ? stripe : fur,
      0,
      0.025,
      0,
      0.042,
      0.061,
      0.042,
    );
    return parent;
  });
  let lastPet = -10,
    prev = 0;
  function update(time: number, pets: number, paused: boolean) {
    if (prev !== pets) {
      prev = pets;
      lastPet = time;
    }
    const t = time % 26,
      pet = !paused && time - lastPet < 2;
    const smooth = (a: number, b: number) => MathUtils.smoothstep(t, a, b);
    const progress = smooth(5, 10) - smooth(16, 21);
    const walking = (t > 5 && t < 10) || (t > 16 && t < 21);
    const stretch = smooth(2, 3.4) - smooth(4, 5);
    const sit = smooth(10, 11) - smooth(14, 15);
    const stride = walking ? Math.sin(time * 8) : 0;
    root.position.set(
      0.59 + progress * 0.78,
      1.232 + progress * 0.095,
      0.58 + progress * 0.19,
    );
    root.rotation.y =
      1.32 * (smooth(4, 6) - smooth(9, 11) - smooth(15, 17) + smooth(20, 22));
    spine.rotation.x = stretch * 0.47 - sit * 0.3;
    spine.position.y =
      0.295 -
      0.079 * stretch -
      0.089 * sit +
      0.008 * Math.sin(time * 3) +
      0.018 * Math.abs(stride);
    neck.rotation.y = -root.rotation.y * 0.58 + 0.2 * Math.sin(time * 1.5);
    neck.rotation.x =
      -0.18 - spine.rotation.x + (pet ? 0.18 * Math.sin(time * 10) : 0);
    for (const eye of eyes)
      eye.scale.y = pet || time % 4.3 > 4.16 ? 0.004 : 0.034;
    legs.forEach(({ hip, knee }, i) => {
      const phase = (i === 0 || i === 3 ? 1 : -1) * stride;
      hip.rotation.x = 0.45 * phase - (i < 2 ? stretch * 1.1 : sit * 1.1);
      hip.position.y = 0.277 - (i < 2 ? 0.15 * stretch : 0.13 * sit);
      knee.rotation.x = 0.36 * Math.max(0, phase) + (i >= 2 ? sit * 0.55 : 0);
    });
    tail.forEach((node, i) => {
      node.rotation.x = i === 0 ? -1.2 : 0.21;
      node.rotation.z = 0.12 * Math.sin(time * 2 - i * 0.3);
    });
    return t > 10 && t < 15;
  }
  return { root, update };
}
