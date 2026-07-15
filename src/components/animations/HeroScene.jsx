import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function Orb() {
  const group = useRef();
  useFrame((state, delta) => {
    group.current.rotation.y += delta * .12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * .35) * .12;
    group.current.position.y = Math.sin(state.clock.elapsedTime * .5) * .08;
  });
  return <group ref={group}>
    <mesh><icosahedronGeometry args={[1.5, 2]} /><meshBasicMaterial color="#5b8cff" wireframe transparent opacity={.25} /></mesh>
    <mesh scale={.78}><icosahedronGeometry args={[1.5, 1]} /><meshBasicMaterial color="#41e6d2" wireframe transparent opacity={.14} /></mesh>
    {Array.from({ length: 26 }, (_, i) => {
      const phi = Math.acos(-1 + (2 * i) / 26); const theta = Math.sqrt(26 * Math.PI) * phi;
      return <mesh key={i} position={[1.65 * Math.cos(theta) * Math.sin(phi), 1.65 * Math.sin(theta) * Math.sin(phi), 1.65 * Math.cos(phi)]}><sphereGeometry args={[.025, 6, 6]} /><meshBasicMaterial color={i % 3 ? '#5b8cff' : '#41e6d2'} toneMapped={false} /></mesh>;
    })}
  </group>;
}

export default function HeroScene() {
  const container = useRef(null); const [active, setActive] = useState(true);
  useEffect(() => { const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '100px' }); if (container.current) observer.observe(container.current); return () => observer.disconnect(); }, []);
  return <div ref={container} className="hero-scene" aria-hidden="true"><Canvas frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}><Orb /><fog attach="fog" args={['#05080d', 4, 9]} /></Canvas></div>;
}
