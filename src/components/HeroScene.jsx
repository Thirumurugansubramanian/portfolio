import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ROVModel({ mouse }) {
  const group = useRef();
  const pod = useRef();

  useFrame((state, dt) => {
    group.current.rotation.y += dt * 0.18;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.12;

    const tx = mouse.current.y * 0.18;
    const ty = mouse.current.x * 0.28;
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.04;
    group.current.rotation.z += (ty * 0.3 - group.current.rotation.z) * 0.04;
  });

  const thrusterPositions = [
    [1.05, 0, 1.05],
    [-1.05, 0, 1.05],
    [1.05, 0, -1.05],
    [-1.05, 0, -1.05],
  ];

  return (
    <group ref={group}>
      {/* central pod */}
      <mesh ref={pod}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color="#4fd8e0" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color="#4fd8e0" transparent opacity={0.04} />
      </mesh>

      {/* dome sensor */}
      <mesh position={[0, 0.95, 0]}>
        <sphereGeometry args={[0.32, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial color="#f2a65a" wireframe transparent opacity={0.6} />
      </mesh>

      {/* connecting struts + thrusters */}
      {thrusterPositions.map((p, i) => (
        <group key={i}>
          <mesh position={[p[0] * 0.5, p[1], p[2] * 0.5]} rotation={[0, Math.atan2(p[0], p[2]), Math.PI / 2]}>
            <cylinderGeometry args={[0.015, 0.015, 1.1, 6]} />
            <meshBasicMaterial color="#2a7c82" transparent opacity={0.6} />
          </mesh>
          <mesh position={p} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.22, 0.03, 8, 24]} />
            <meshBasicMaterial color="#4fd8e0" wireframe transparent opacity={0.7} />
          </mesh>
        </group>
      ))}

      {/* orbit rings */}
      <mesh rotation={[Math.PI / 2.3, 0.3, 0]}>
        <torusGeometry args={[2.1, 0.004, 8, 96]} />
        <meshBasicMaterial color="#1e2733" transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2.6, -0.4, 0]}>
        <torusGeometry args={[2.5, 0.004, 8, 96]} />
        <meshBasicMaterial color="#1e2733" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function Bubbles() {
  const ref = useRef();
  const count = 140;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    return arr;
  }, []);
  useFrame((_, dt) => {
    const pos = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + dt * 0.15;
      if (y > 4) y = -4;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#4fd8e0" size={0.018} transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}

export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const handler = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", handler);
    return () => window.removeEventListener("pointermove", handler);
  }, []);

  if (!ready) return null;

  return (
    <Canvas camera={{ position: [0, 0.4, 6], fov: 45 }} dpr={[1, 1.6]} style={{ pointerEvents: "none" }}>
      <ROVModel mouse={mouse} />
      <Bubbles />
    </Canvas>
  );
}
