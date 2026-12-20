import { layout } from "./anchors";
import { enablePicking } from "./picking";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { useEffect, useState, useRef } from "react";
import { Vector3, MathUtils } from "three";
import { buildWorld } from "./world";
import { useMotion } from "./motion";

function Journey({ page }: { page: number }) {
  const [world] = useState(buildWorld);
  const activeCamera = useThree((s) => s.camera);
  useEffect(
    () => enablePicking(world.room, activeCamera),
    [world, activeCamera],
  );
  useEffect(() => () => world.dispose(), [world]);
  const state = useRef({ time: 0, progress: 0, distance: 0 });
  const [position] = useState(() => new Vector3());
  const [screen] = useState(() => new Vector3(1, 2.37, 0));
  const [destination] = useState(() => new Vector3(1, 2.37, 0.26));
  // Own the render loop so only one scene is drawn during the camera handoff.
  useFrame(({ gl, camera, size, pointer }, delta) => {
    const { paused, clear, boost } = useMotion.getState();
    const { room, chip, head, drops, fingers, packets } = world;
    const s = state.current,
      dt = Math.min(delta, 0.2);
    if (!paused) s.time += dt;
    s.progress = MathUtils.clamp(
      s.progress + (page >= 0 ? 1 : -1) * (paused ? 1 : dt * 0.83),
      0,
      1,
    );
    const t = s.time,
      k = MathUtils.smoothstep(s.progress, 0, 1),
      mobile = size.width < size.height;
    if (page === -2) {
      camera.position.set(mobile ? 2.25 : 0, 2.1, 7);
      camera.lookAt(mobile ? 2.25 : 0, mobile ? -0.25 : 1.6, 0);
      world.waves.forEach(
        (wave, i) => (wave.scale.x = 1 + 0.45 * Math.sin(i + t * 1.7)),
      );
      gl.render(world.beach, camera);
      return;
    }
    const store = useMotion.getState();
    const blocked = world.cat.update(t, store.pets, paused) && page === -1;
    if (blocked !== store.blocked) useMotion.setState({ blocked });
    world.plant.scale.y = 1 + store.water * 0.07;
    drops.visible = !clear;
    if (s.progress < 1) {
      head.rotation.x = -0.15 + 0.04 * Math.sin(t * 2);
      fingers.forEach(
        (o, i) =>
          (o.position.y = blocked
            ? 1.48
            : 1.395 + 0.024 * Math.sin((boost ? 34 : 15) * t + i * 4)),
      );
      drops.position.y = -((t * 2) % 5);
      camera.position
        .set(
          mobile ? 1.44 : paused ? 0 : pointer.x * 0.21,
          mobile ? 4.6 : 3.25,
          mobile ? 8 : 7,
        )
        .lerp(destination, k);
      camera.lookAt(
        position.set(mobile ? 1.44 : 0, mobile ? 3.06 : 2.1, 0).lerp(screen, k),
      );
      gl.render(room, camera);
      if (page === -1) layout(camera, position, world.cat.root.position);
    } else {
      s.distance +=
        (page * 12 - s.distance) * (paused ? 1 : 1 - Math.exp(-dt * 4));
      packets.forEach((o, i) => (o.position.z = 7 - ((t * 8 + i * 7) % 64)));
      camera.position.set(0, 2.4, 5 - s.distance);
      camera.lookAt(mobile ? 0 : -2.5, mobile ? 0 : 1.4, -6 - s.distance);
      gl.render(chip, camera);
    }
  }, 1);
  return <PerspectiveCamera makeDefault fov={45} near={0.1} far={90} />;
}
export default function Stage({ page }: { page: number }) {
  const [available, setAvailable] = useState(() =>
    Boolean(document.createElement("canvas").getContext("webgl2")),
  );
  if (!available) return null;
  return (
    <div className="stage" aria-hidden>
      <Canvas
        flat
        dpr={[1, 1.6]}
        eventSource={document.body}
        eventPrefix="client"
        onCreated={({ gl }) =>
          gl.domElement.addEventListener(
            "webglcontextlost",
            () => setAvailable(false),
            { once: true },
          )
        }
      >
        <Journey page={page} />
      </Canvas>
    </div>
  );
}
