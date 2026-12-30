import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function PageSheet({
  side,
  pageCount = 6,
}: {
  side: 1 | -1;
  pageCount?: number;
}) {
  const sheets = useMemo(() => Array.from({ length: pageCount }, (_, i) => i), [pageCount]);
  return (
    <>
      {sheets.map((i) => {
        const t = i / (pageCount - 1);
        const z = t * 0.14;
        const rot = side * (0.05 + t * 0.28);
        return (
          <mesh
            key={i}
            position={[side * 1.15, 0.02 + t * 0.05, z]}
            rotation={[0, rot, side * -0.06]}
          >
            <planeGeometry args={[2.2, 2.8]} />
            <meshStandardMaterial
              color={i === pageCount - 1 ? "#F7F7F7" : "#EADFC9"}
              roughness={0.85}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </>
  );
}

function OpenBook() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.35) * 0.38;
    group.current.rotation.x = Math.sin(t * 0.22) * 0.06 - 0.12;
  });

  return (
    <group ref={group} position={[0, -0.35, 0]} scale={0.85}>
      {/* الغلاف الخلفي */}
      <mesh position={[0, -0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.7, 2.9]} />
        <meshStandardMaterial color="#493127" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>

      {/* صفحات الجهتين */}
      <PageSheet side={1} />
      <PageSheet side={-1} />

      {/* الكعب في المنتصف */}
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.18, 0.18, 2.9]} />
        <meshStandardMaterial color="#8A6A55" roughness={0.6} />
      </mesh>

      {/* إطار ذهبي خفيف فوق الصفحات */}
      <mesh position={[1.15, 0.14, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.62, 48]} />
        <meshStandardMaterial color="#C08950" roughness={0.35} metalness={0.6} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function GoldParticles({ count = 60 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial color="#C08950" size={0.055} sizeAttenuation transparent opacity={0.85} />
    </points>
  );
}

export default function OpenBook3D() {
  return (
    <div className="h-[380px] w-full" aria-hidden>
      <Canvas
        camera={{ position: [0, 1.4, 6.2], fov: 40 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFF6E5" />
        <directionalLight position={[-4, 2, -3]} intensity={0.5} color="#C08950" />
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.7}>
          <OpenBook />
        </Float>
        <GoldParticles />
      </Canvas>
    </div>
  );
}
