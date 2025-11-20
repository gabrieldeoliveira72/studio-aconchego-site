import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows, RoundedBox, SoftShadows } from '@react-three/drei';
import * as THREE from 'three';

// --- Components ---

const Room = () => {
  return (
    <group rotation={[0, -Math.PI / 4, 0]}>
      {/* Floor */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[4, 0.2, 4]} />
        <meshStandardMaterial color="#e8dcca" />
      </mesh>

      {/* Walls */}
      <mesh position={[-2, 1.5, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.2, 4, 4]} />
        <meshStandardMaterial color="#f4f1ea" />
      </mesh>
      <mesh position={[0, 1.5, -2]} receiveShadow castShadow>
        <boxGeometry args={[4, 4, 0.2]} />
        <meshStandardMaterial color="#f4f1ea" />
      </mesh>

      {/* Window (Hole in wall simulated or just a frame) */}
      <group position={[0, 2, -1.9]}>
        <mesh>
          <boxGeometry args={[1.5, 1.5, 0.1]} />
          <meshStandardMaterial color="#aaddff" emissive="#aaddff" emissiveIntensity={0.5} />
        </mesh>
        {/* Window Frame */}
        <mesh position={[0, 0, 0.05]} castShadow>
          <boxGeometry args={[1.6, 1.6, 0.05]} />
          <meshStandardMaterial color="#5d4037" />
        </mesh>
      </group>

      {/* Bed */}
      <group position={[-1, 0, -1]}>
        {/* Frame */}
        <mesh position={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[1.8, 0.4, 2.5]} />
          <meshStandardMaterial color="#5d4037" />
        </mesh>
        {/* Mattress */}
        <RoundedBox args={[1.7, 0.3, 2.4]} radius={0.05} smoothness={4} position={[0, 0.55, 0]} castShadow>
          <meshStandardMaterial color="#ffffff" />
        </RoundedBox>
        {/* Blanket */}
        <RoundedBox args={[1.75, 0.35, 1.5]} radius={0.05} smoothness={4} position={[0, 0.6, 0.5]} castShadow>
          <meshStandardMaterial color="#8da399" />
        </RoundedBox>
        {/* Pillows */}
        <RoundedBox args={[0.7, 0.2, 0.4]} radius={0.05} smoothness={4} position={[-0.4, 0.8, -0.9]} castShadow>
          <meshStandardMaterial color="#ffffff" />
        </RoundedBox>
        <RoundedBox args={[0.7, 0.2, 0.4]} radius={0.05} smoothness={4} position={[0.4, 0.8, -0.9]} castShadow>
          <meshStandardMaterial color="#ffffff" />
        </RoundedBox>
      </group>

      {/* Rug */}
      <mesh position={[0.5, -0.39, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1, 32]} />
        <meshStandardMaterial color="#c78665" />
      </mesh>

      {/* Plant */}
      <group position={[1.5, 0, -1.5]}>
        <mesh position={[0, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.15, 0.6]} />
          <meshStandardMaterial color="#c76565" />
        </mesh>
        <mesh position={[0, 0.8, 0]} castShadow>
          <dodecahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color="#6a8a4f" />
        </mesh>
      </group>
    </group>
  );
};

const SceneContent = () => {
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const { x, y } = state.mouse;
    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, x, 0.1);
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, y, 0.1);

    if (groupRef.current) {
      groupRef.current.rotation.y = mouse.current.x * 0.1;
      groupRef.current.rotation.x = -mouse.current.y * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      <Float speed={2} rotationIntensity={0.05} floatIntensity={0.2}>
        <Room />
      </Float>
    </group>
  );
};

const HeroScene = () => {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'absolute', top: 0, left: 0, zIndex: 0 }}>
      <Canvas shadows camera={{ position: [5, 5, 5], fov: 35 }}>
        <color attach="background" args={['#f4f1ea']} />

        <SoftShadows size={10} samples={10} focus={0} />

        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 10, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.001}
        />
        {/* Window Light */}
        <spotLight position={[0, 5, -5]} intensity={2} color="#aaddff" angle={0.5} penumbra={0.5} />

        <SceneContent />

        <ContactShadows resolution={512} scale={20} blur={2} opacity={0.3} far={10} color="#6a5a4a" />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default HeroScene;
