import {
  Group,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  ConeGeometry,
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
  const spine = joint(root, 0.075, 0.145, 0);
  part(spine, fur, 0, 0, 0, 0.31, 0.174, 0.22);
  part(spine, cream, 0, -0.068, 0.08, 0.15, 0.123, 0.225);
  const neck = joint(spine, -0.275, 0.064, 0.108);
  part(neck, fur, 0, 0, 0, 0.207, 0.182, 0.178);
  neck.rotation.z = 0.12;
  neck.rotation.y = 0.23;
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
    for (const half of [-1, 1])
      part(
        neck,
        black,
        side * 0.077 + half * 0.019,
        -0.005,
        0.164,
        0.023,
        0.008,
        0.01,
      ).rotation.z = half * 0.29;
    part(root, cream, -0.19 + side * 0.085, 0.04, 0.246, 0.093, 0.044, 0.063);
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
      part(spine, stripe, z + 0.09, 0.145, side * 0.075, 0.021, 0.028, 0.093);
  }
  part(neck, pink, 0, -0.03, 0.199, 0.022, 0.015, 0.012);
  for (const x of [-0.048, 0, 0.048])
    part(neck, stripe, x, 0.126, 0.111, 0.012, 0.05, 0.018).rotation.x = -0.8;
  root.position.set(-0.46, 1.234, 1.08);
  for (let i = 0; i < 18; i++) {
    const a = i * 0.129;
    part(
      root,
      i > 14 ? cream : i % 5 === 2 ? stripe : fur,
      0.104 + 0.25 * Math.cos(a),
      0.067,
      0.226 * Math.sin(a),
      0.063,
      0.055,
      0.059,
    );
  }
  part(
    root,
    new MeshStandardMaterial({
      color: 0x351912,
      transparent: true,
      opacity: 0.45,
    }),
    0,
    0.002,
    0.04,
    0.48,
    0.003,
    0.31,
  );
  return { root };
}
