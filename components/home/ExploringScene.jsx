"use client";

// Background of "Engineering Focus": a double helix of particles and a few wireframe shapes.
// Uses createRoot instead of <Canvas>, so only the three.js parts named in extend() are bundled.
import { useEffect, useMemo, useRef } from "react";
import { createRoot, extend, useFrame } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial, Points, PointsMaterial } from "three";

extend({ BufferAttribute, BufferGeometry, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial, Points, PointsMaterial });

const shapes = [
  { position: [-6, 2.4, -3], size: 0.9, color: "#ff7722" },
  { position: [6.2, -1.6, -2], size: 0.7, color: "#7c6cff" },
  { position: [4.4, 3, -5], size: 0.5, color: "#34d399" },
  { position: [-4.8, -3, -4], size: 0.6, color: "#38bdf8" },
];

function Helix({ motionState, amount }) {
  const group = useRef(null);
  const spin = useRef(null);

  const points = useMemo(() => {
    const data = new Float32Array(amount * 3);
    for (let i = 0; i < amount; i++) {
      const t = (i / amount) * 26 - 13; // height
      const angle = t * 0.9 + (i % 2) * Math.PI; // two strands
      const radius = 3.6 + Math.sin(i * 12.9898) * 0.5; // a little scatter
      data.set([Math.cos(angle) * radius, t, Math.sin(angle) * radius - 2], i * 3);
    }
    return data;
  }, [amount]);

  useFrame(({ camera, clock }) => {
    const { pos, x, y, open } = motionState.current;
    const time = clock.elapsedTime;
    group.current.rotation.y = time * 0.06 + pos * 0.7;
    group.current.position.y = -pos * 0.7 + 2;
    group.current.scale.setScalar(0.6 + open * 0.4);
    camera.position.x += (x * 1.6 - camera.position.x) * 0.05;
    camera.position.y += (-y * 1.2 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
    spin.current.children.forEach((mesh, i) => {
      mesh.rotation.x = time * 0.2 + i;
      mesh.rotation.y = time * 0.3 + i + pos * 0.5;
      mesh.position.y = shapes[i].position[1] + Math.sin(time * 0.7 + i) * 0.3;
    });
  });

  return (
    <>
      <group ref={group}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[points, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.045} color="#d9c9b8" transparent opacity={0.55} depthWrite={false} />
        </points>
      </group>
      <group ref={spin}>
        {shapes.map((shape) => (
          <mesh key={shape.color} position={shape.position}>
            <icosahedronGeometry args={[shape.size, 0]} />
            <meshBasicMaterial color={shape.color} wireframe transparent opacity={0.45} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function ExploringScene({ motionState, active }) {
  const holder = useRef(null);
  const update = useRef(null);
  const running = useRef(active);

  useEffect(() => {
    const box = holder.current;
    const canvas = document.createElement("canvas");
    box.append(canvas);
    const root = createRoot(canvas);
    let alive = true;

    update.current = async () => {
      const { clientWidth: width, clientHeight: height } = box;
      const small = width <= 900;
      try {
        await root.configure({
          size: { width, height, top: 0, left: 0 },
          camera: { position: [0, 0, 9], fov: 50 },
          dpr: small ? 1 : [1, 1.5],
          gl: { alpha: true, antialias: !small, powerPreference: "low-power" },
          // "demand" still draws one frame, so the shaders are ready before you scroll here
          frameloop: running.current ? "always" : "demand",
        });
        if (alive) root.render(<Helix motionState={motionState} amount={small ? 450 : 900} />);
      } catch {
        canvas.remove(); // no WebGL: the cards work without the background
      }
    };
    update.current();

    const observer = new ResizeObserver(() => update.current());
    observer.observe(box);
    return () => {
      alive = false;
      observer.disconnect();
      root.unmount();
      canvas.remove();
    };
  }, [motionState]);

  useEffect(() => {
    running.current = active;
    update.current?.();
  }, [active]);

  return <div ref={holder} className="xp-scene" />;
}
