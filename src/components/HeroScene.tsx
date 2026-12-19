'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroSceneProps {
  theme: 'dark' | 'light';
}

export function HeroScene({ theme }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  const materialsRef = useRef<{
    wire?: THREE.LineBasicMaterial;
    inner?: THREE.MeshStandardMaterial;
    ring?: THREE.LineBasicMaterial;
    accentLight?: THREE.PointLight;
    particles?: THREE.PointsMaterial;
  }>({});

  useEffect(() => {
    const mats = materialsRef.current;
    if (theme === 'dark') {
      mats.wire?.color.set('#e6d3b3');
      if (mats.wire) mats.wire.opacity = 0.28;
      mats.inner?.color.set('#1a1714');
      mats.inner?.emissive.set('#ff4d29');
      if (mats.inner) mats.inner.emissiveIntensity = 0.14;
      mats.ring?.color.set('#ff4d29');
      if (mats.ring) mats.ring.opacity = 0.5;
      mats.particles?.color.set('#f3efe6');
      if (mats.particles) mats.particles.opacity = 0.5;
    } else {
      mats.wire?.color.set('#181614');
      if (mats.wire) mats.wire.opacity = 0.22;
      mats.inner?.color.set('#e5dfd0');
      mats.inner?.emissive.set('#d9381e');
      if (mats.inner) mats.inner.emissiveIntensity = 0.08;
      mats.ring?.color.set('#d9381e');
      if (mats.ring) mats.ring.opacity = 0.48;
      mats.particles?.color.set('#181614');
      if (mats.particles) mats.particles.opacity = 0.35;
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.3);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(0xff4d29, 3.2, 16);
    accentLight.position.set(-3.2, -1.6, 3.5);
    scene.add(accentLight);

    // Central sculpted architectural group
    const group = new THREE.Group();
    scene.add(group);

    // 1. Inner faceted icosahedron core
    const innerGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: theme === 'dark' ? '#1a1714' : '#e5dfd0',
      emissive: theme === 'dark' ? '#ff4d29' : '#d9381e',
      emissiveIntensity: theme === 'dark' ? 0.14 : 0.08,
      metalness: 0.72,
      roughness: 0.28,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // 2. Sculpted outer torus-knot wireframe shell
    const knotGeo = new THREE.TorusKnotGeometry(1.62, 0.34, 140, 18, 2, 3);
    const wireGeo = new THREE.WireframeGeometry(knotGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: theme === 'dark' ? '#e6d3b3' : '#181614',
      transparent: true,
      opacity: theme === 'dark' ? 0.28 : 0.22,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireMesh);

    // 3. Two thin vermilion orbital gyroscope rings
    const ringMat = new THREE.LineBasicMaterial({
      color: theme === 'dark' ? '#ff4d29' : '#d9381e',
      transparent: true,
      opacity: 0.5,
    });

    const createOrbitRing = (radius: number, tiltX: number, tiltY: number) => {
      const pts: THREE.Vector3[] = [];
      const segments = 128;
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geo, ringMat);
      line.rotation.x = tiltX;
      line.rotation.y = tiltY;
      return line;
    };

    const ring1 = createOrbitRing(2.38, Math.PI * 0.38, Math.PI * 0.14);
    const ring2 = createOrbitRing(2.68, -Math.PI * 0.3, Math.PI * 0.42);
    group.add(ring1);
    group.add(ring2);

    // 4. Minimalist constellation dust vertices
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: theme === 'dark' ? '#f3efe6' : '#181614',
      size: 0.032,
      transparent: true,
      opacity: theme === 'dark' ? 0.5 : 0.35,
    });
    const particles = new THREE.Points(pGeo, pMat);
    group.add(particles);

    materialsRef.current = { wire: wireMat, inner: innerMat, ring: ringMat, accentLight, particles: pMat };

    // Mouse parallax targets
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        pointer.x += (pointer.tx - pointer.x) * 0.045;
        pointer.y += (pointer.ty - pointer.y) * 0.045;

        group.rotation.y = t * 0.14 + pointer.x * 0.55;
        group.rotation.x = Math.sin(t * 0.25) * 0.16 + pointer.y * 0.35;
        innerMesh.rotation.z = -t * 0.22;
        ring1.rotation.z = t * 0.18;
        ring2.rotation.z = -t * 0.13;
        particles.rotation.y = -t * 0.05;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      innerGeo.dispose();
      innerMat.dispose();
      knotGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (fallback) {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="animate-slow-spin h-72 w-72 rounded-full border border-dashed border-[var(--accent)] opacity-45" />
        <div className="absolute h-52 w-52 rounded-full border border-[var(--hairline-strong)]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full select-none pointer-events-none"
    />
  );
}

