import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import "./preloader.css";

const STATUS_LINES = [
  "INITIALIZING SYSTEMS",
  "CALIBRATING SENSORS",
  "ESTABLISHING TELEMETRY LINK",
  "COMPILING SUBSYSTEMS",
  "DESCENDING TO OPERATING DEPTH",
  "SYSTEMS NOMINAL",
];

function Rings() {
  const g1 = useRef();
  const g2 = useRef();
  useFrame((_, dt) => {
    g1.current.rotation.z += dt * 0.15;
    g2.current.rotation.z -= dt * 0.09;
  });
  return (
    <group>
      {[1.4, 1.8, 2.2].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r, r + 0.006, 128]} />
          <meshBasicMaterial color="#1e2733" transparent opacity={0.9 - i * 0.15} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <group ref={g1} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[1.8, 1.808, 128, 1, 0, Math.PI * 0.35]} />
          <meshBasicMaterial color="#4fd8e0" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group ref={g2} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[2.2, 2.206, 128, 1, 0, Math.PI * 0.2]} />
          <meshBasicMaterial color="#f2a65a" transparent opacity={0.7} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function Sweep({ progress }) {
  const ref = useRef();
  useFrame((_, dt) => {
    ref.current.rotation.z -= dt * 1.1;
  });
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.absarc(0, 0, 1.35, 0, Math.PI * 0.22, false);
    s.lineTo(0, 0);
    return s;
  }, []);
  return (
    <group ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <shapeGeometry args={[shape]} />
        <meshBasicMaterial color="#4fd8e0" transparent opacity={0.14} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Core({ progress }) {
  const mesh = useRef();
  const mat = useRef();
  useFrame((_, dt) => {
    mesh.current.rotation.y += dt * 0.35;
    mesh.current.rotation.x = Math.sin(Date.now() * 0.0004) * 0.15;
    const s = 0.55 + (progress / 100) * 0.15;
    mesh.current.scale.setScalar(s);
    if (mat.current) mat.current.opacity = 0.35 + (progress / 100) * 0.5;
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial ref={mat} color="#4fd8e0" wireframe transparent opacity={0.5} />
    </mesh>
  );
}

function Particles({ progress }) {
  const ref = useRef();
  const count = 90;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 2.2;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r;
    }
    return arr;
  }, []);
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.04;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#4fd8e0" size={0.02} transparent opacity={0.5} />
    </points>
  );
}

function Scene({ progress }) {
  return (
    <>
      <Rings />
      <Sweep progress={progress} />
      <Core progress={progress} />
      <Particles progress={progress} />
    </>
  );
}

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(1);
  const [statusIdx, setStatusIdx] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = 2600;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.max(1, Math.round(eased * 100));
      setProgress(val);
      setStatusIdx(Math.min(STATUS_LINES.length - 1, Math.floor(t * STATUS_LINES.length)));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 320);
        setTimeout(() => onDone?.(), 1050);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <motion.div
            className="preloader-curtain"
            initial={{ scaleY: 1 }}
            animate={exiting ? { scaleY: 0 } : { scaleY: 1 }}
          />
          <div className="preloader-canvas">
            <Canvas camera={{ position: [0, 0.6, 4.4], fov: 42 }} dpr={[1, 1.6]}>
              <Scene progress={progress} />
            </Canvas>
          </div>

          <div className="preloader-hud">
            <div className="preloader-hud-top mono">
              <span>AQUA&nbsp;EXPLORER // BOOT SEQUENCE</span>
              <span>COORD 11.0168°N, 76.9558°E</span>
            </div>

            <div className="preloader-count">
              <span className="preloader-count-num">{progress}</span>
              <span className="preloader-count-unit mono">%</span>
            </div>

            <div className="preloader-status mono">{STATUS_LINES[statusIdx]}</div>

            <div className="preloader-bar">
              <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="preloader-hud-bottom mono">
              <span>DEPTH {Math.round((progress / 100) * 4000)}m</span>
              <span>THIRUMURUGAN S — PORTFOLIO</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
