import React, { useEffect, useRef } from 'react';
import THREE from '../utils/threeSetup';

export default function SkillConstellation({
  accentColor = '#a855f7',
  secondaryColor = '#ff6b4a',
  activeLabel = 'Frontend',
}) {
  const mountRef = useRef(null);
  const colorTargetRef = useRef(new THREE.Color(accentColor));
  const secondaryTargetRef = useRef(new THREE.Color(secondaryColor));

  useEffect(() => {
    colorTargetRef.current = new THREE.Color(accentColor);
    secondaryTargetRef.current = new THREE.Color(secondaryColor);
  }, [accentColor, secondaryColor]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.4;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return undefined;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const icoGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const icoWire = new THREE.WireframeGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(accentColor),
      transparent: true,
      opacity: 0.52,
    });
    const icoMesh = new THREE.LineSegments(icoWire, icoMat);
    group.add(icoMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerWire = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(secondaryColor),
      transparent: true,
      opacity: 0.65,
    });
    const innerMesh = new THREE.LineSegments(innerWire, innerMat);
    group.add(innerMesh);

    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + (i % 3) * 0.22;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: new THREE.Color(accentColor),
      size: 0.085,
      transparent: true,
      opacity: 0.92,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    group.add(points);

    const ringGeo = new THREE.TorusGeometry(2.35, 0.012, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(secondaryColor),
      transparent: true,
      opacity: 0.35,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    group.add(ring);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.4;
    };
    container.addEventListener('pointermove', onPointerMove);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      icoMat.color.lerp(colorTargetRef.current, 0.08);
      ptsMat.color.lerp(colorTargetRef.current, 0.08);
      innerMat.color.lerp(secondaryTargetRef.current, 0.08);
      ringMat.color.lerp(secondaryTargetRef.current, 0.08);

      group.rotation.y += (pointerX * 0.8 + elapsed * 0.24 - group.rotation.y) * 0.04;
      group.rotation.x += (pointerY * 0.6 + Math.sin(elapsed * 0.4) * 0.15 - group.rotation.x) * 0.04;
      innerMesh.rotation.y = -elapsed * 0.55;
      innerMesh.rotation.z = elapsed * 0.35;
      ring.rotation.z = elapsed * 0.2;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      icoGeo.dispose();
      icoWire.dispose();
      icoMat.dispose();
      innerGeo.dispose();
      innerWire.dispose();
      innerMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="bg-theme-surface relative flex h-[320px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 backdrop-blur-xl sm:h-[380px]">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3 py-1">
        <span
          className="h-2 w-2 animate-pulse rounded-full"
          style={{ backgroundColor: 'var(--accent-secondary)' }}
        />
        <span className="font-mono-tech text-[11px] tracking-wider text-slate-200 uppercase">
          {activeLabel}
        </span>
      </div>
    </div>
  );
}
