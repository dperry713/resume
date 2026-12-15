import { Stars } from "@react-three/drei/core/Stars";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

type Layer = "security" | "runtime" | "intelligence";

const layerPositions: Record<Layer, [number, number, number]> = {
  security: [-1.4, 0.35, 0],
  runtime: [1.15, 0.82, 0.15],
  intelligence: [0.55, -1.2, 0.2],
};

const layerColors: Record<Layer, string> = {
  security: "#f5a66c",
  runtime: "#81f5ce",
  intelligence: "#9bb6ff",
};

function NetworkCore({ activeLayer, reducedMotion }: { activeLayer: Layer; reducedMotion: boolean }) {
  const assembly = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!assembly.current || reducedMotion) return;
    assembly.current.rotation.y += delta * 0.075;
    assembly.current.rotation.x += (state.pointer.y * 0.12 - assembly.current.rotation.x) * 0.035;
    assembly.current.rotation.z += (state.pointer.x * 0.1 - assembly.current.rotation.z) * 0.035;
  });

  return (
    <group ref={assembly}>
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          color="#17322f"
          emissive="#43c9a0"
          emissiveIntensity={0.14}
          metalness={0.6}
          roughness={0.3}
          wireframe
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial
          color="#8cf6cf"
          emissive="#61edbf"
          emissiveIntensity={0.35}
          metalness={0.35}
          roughness={0.24}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.25, 0.2]}>
        <torusGeometry args={[0.93, 0.009, 8, 96]} />
        <meshBasicMaterial color="#457b70" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[0.8, 0.35, Math.PI / 3]}>
        <torusGeometry args={[1.25, 0.006, 8, 96]} />
        <meshBasicMaterial color="#39576b" transparent opacity={0.4} />
      </mesh>
      {(Object.keys(layerPositions) as Layer[]).map((layer) => {
        const [x, y, z] = layerPositions[layer];
        const isActive = layer === activeLayer;
        const endpoint = new THREE.Vector3(x, y, z);
        const connectorRotation = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          endpoint.clone().normalize(),
        );
        return (
          <group key={layer}>
            <mesh position={[x / 2, y / 2, z / 2]} quaternion={connectorRotation}>
              <cylinderGeometry args={[0.006, 0.006, endpoint.length(), 5]} />
              <meshBasicMaterial
                color={layerColors[layer]}
                transparent
                opacity={isActive ? 0.9 : 0.25}
              />
            </mesh>
            <mesh position={[x, y, z]}>
              <octahedronGeometry args={[isActive ? 0.13 : 0.09, 0]} />
              <meshStandardMaterial
                color={layerColors[layer]}
                emissive={layerColors[layer]}
                emissiveIntensity={isActive ? 0.8 : 0.2}
                metalness={0.45}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[x, y, z]}>
              <sphereGeometry args={[0.25, 16, 16]} />
              <meshBasicMaterial color={layerColors[layer]} transparent opacity={0.06} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function SystemScene({
  activeLayer,
  reducedMotion,
}: {
  activeLayer: Layer;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 36 }}
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.75} />
      <pointLight position={[3, 2, 3]} intensity={10} color="#81f5ce" />
      <pointLight position={[-3, -2, 1]} intensity={5} color="#7796dc" />
      <Stars radius={8} depth={3} count={90} factor={1.2} saturation={0.15} fade speed={0} />
      <NetworkCore activeLayer={activeLayer} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
