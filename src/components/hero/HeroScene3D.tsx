'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 0.45 + uTime * 0.65) * 0.18 + cos(pos.y * 0.45 + uTime * 0.5) * 0.14;
    pos.z += wave;
    vElevation = wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;

  void main() {
    float gridX = abs(fract(vUv.x * 18.0 - 0.5) - 0.5) / fwidth(vUv.x * 18.0);
    float gridY = abs(fract(vUv.y * 18.0 - 0.5) - 0.5) / fwidth(vUv.y * 18.0);
    float line = 1.0 - min(min(gridX, gridY), 1.0);

    float dist = length(vUv - vec2(0.5));
    float fade = smoothstep(0.52, 0.08, dist);
    float pulse = 0.5 + 0.5 * sin(dist * 14.0 - uTime * 1.4);

    vec3 deepColor = vec3(0.03, 0.49, 0.64);
    vec3 cyanColor = vec3(0.15, 0.79, 0.85);
    vec3 col = mix(deepColor, cyanColor, clamp(vElevation * 2.5 + pulse * 0.45, 0.0, 1.0));

    float alpha = (line * 0.55 + pulse * 0.08) * fade * 0.85;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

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

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 1.6, isMobile ? 9.8 : 8.4);

    // Lighting system inspired by cyan/aqua reflections over deep navy
    const ambient = new THREE.AmbientLight(0x8bdce4, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xc9f3f4, 1.85);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const cyanPoint = new THREE.PointLight(0x27c9d8, 4.2, 18);
    cyanPoint.position.set(-2.5, 2.2, 3.2);
    scene.add(cyanPoint);

    const tealBack = new THREE.PointLight(0x087da2, 3.4, 16);
    tealBack.position.set(3.2, -1.6, -2.5);
    scene.add(tealBack);

    const world = new THREE.Group();
    scene.add(world);

    // Central architectural cluster representing campus blocks & rising innovation
    const cluster = new THREE.Group();
    world.add(cluster);

    const blockMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b4b63,
      emissive: 0x042533,
      emissiveIntensity: 0.45,
      metalness: 0.35,
      roughness: 0.16,
      transmission: 0.35,
      thickness: 0.8,
      transparent: true,
      opacity: 0.88,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: 0x27c9d8,
      emissive: 0x0f8fa0,
      emissiveIntensity: 0.42,
      metalness: 0.2,
      roughness: 0.12,
      transparent: true,
      opacity: 0.84,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x8bdce4,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    // Stepped campus monolith towers (Observe -> Discover -> Innovate -> Solve -> Impact)
    const pillars: { x: number; z: number; h: number; w: number; d: number; accent?: boolean }[] = [
      { x: -1.45, z: -0.6, h: 1.35, w: 0.68, d: 0.68 },
      { x: -0.78, z: 0.55, h: 1.95, w: 0.62, d: 0.62 },
      { x: 0.0, z: 0.0, h: 2.95, w: 0.88, d: 0.88, accent: true },
      { x: 0.92, z: -0.45, h: 2.15, w: 0.64, d: 0.64 },
      { x: 1.35, z: 0.65, h: 1.5, w: 0.58, d: 0.58 },
      { x: -0.35, z: -1.15, h: 1.65, w: 0.56, d: 0.56 },
      { x: 0.52, z: 1.12, h: 1.15, w: 0.54, d: 0.54 },
    ];

    const pillarMeshes: THREE.Mesh[] = [];
    pillars.forEach((p, idx) => {
      const geo = new THREE.BoxGeometry(p.w, p.h, p.d);
      const mesh = new THREE.Mesh(geo, p.accent ? accentMat : blockMat);
      mesh.position.set(p.x, p.h * 0.5 - 1.35, p.z);
      mesh.userData = { baseY: mesh.position.y, phase: idx * 0.85, speed: 0.6 + (idx % 3) * 0.2 };
      cluster.add(mesh);
      pillarMeshes.push(mesh);

      // Architectural glass edge frame
      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: p.accent ? 0xc9f3f4 : 0x27c9d8,
          transparent: true,
          opacity: p.accent ? 0.85 : 0.42,
        })
      );
      mesh.add(line);
    });

    // Floating crystalline core hovering above the central monolith
    const coreGeo = new THREE.OctahedronGeometry(0.46, 0);
    const coreMesh = new THREE.Mesh(
      coreGeo,
      new THREE.MeshPhysicalMaterial({
        color: 0xc9f3f4,
        emissive: 0x27c9d8,
        emissiveIntensity: 0.65,
        metalness: 0.15,
        roughness: 0.08,
        transparent: true,
        opacity: 0.92,
      })
    );
    coreMesh.position.set(0, 2.28, 0);
    cluster.add(coreMesh);

    const coreWire = new THREE.Mesh(new THREE.OctahedronGeometry(0.76, 1), wireMat);
    coreWire.position.set(0, 2.28, 0);
    cluster.add(coreWire);

    // Three tilted orbital glass rings representing connected campus ecosystem
    const rings: THREE.Mesh[] = [];
    const ringConfigs = [
      { r: 2.35, tube: 0.014, rx: Math.PI * 0.36, ry: 0.2, opacity: 0.55 },
      { r: 2.95, tube: 0.011, rx: Math.PI * 0.58, ry: -0.42, opacity: 0.34 },
      { r: 1.72, tube: 0.016, rx: Math.PI * 0.48, ry: 0.85, opacity: 0.42 },
    ];
    ringConfigs.forEach((rc) => {
      const rGeo = new THREE.TorusGeometry(rc.r, rc.tube, 12, 96);
      const rMat = new THREE.MeshBasicMaterial({
        color: 0x27c9d8,
        transparent: true,
        opacity: rc.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.position.set(0, 0.35, 0);
      ring.rotation.set(rc.rx, rc.ry, 0);
      world.add(ring);
      rings.push(ring);
    });

    // 5 orbiting glowing narrative nodes + dynamic connection filaments to core
    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(0, 0.35, 0);
    world.add(nodeGroup);

    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xc9f3f4 });
    const nodes: { mesh: THREE.Mesh; radius: number; angle: number; speed: number; yOff: number }[] = [];
    for (let i = 0; i < 5; i++) {
      const n = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), nodeMat);
      const radius = 2.35;
      const angle = (i / 5) * Math.PI * 2;
      const yOff = Math.sin(i * 1.4) * 0.65;
      nodeGroup.add(n);
      nodes.push({ mesh: n, radius, angle, speed: 0.24 + (i % 2) * 0.05, yOff });
    }

    const filamentPositions = new Float32Array(5 * 2 * 3);
    const filamentGeo = new THREE.BufferGeometry();
    filamentGeo.setAttribute('position', new THREE.BufferAttribute(filamentPositions, 3));
    const filamentMat = new THREE.LineBasicMaterial({
      color: 0x27c9d8,
      transparent: true,
      opacity: 0.48,
    });
    const filaments = new THREE.LineSegments(filamentGeo, filamentMat);
    nodeGroup.add(filaments);

    // Custom GLSL horizon wave plane
    const gridGeo = new THREE.PlaneGeometry(14, 14, 48, 48);
    const gridUniforms = { uTime: { value: 0 } };
    const gridMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: gridUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.rotation.x = -Math.PI * 0.5;
    gridMesh.position.y = -1.6;
    world.add(gridMesh);

    // Subtle adaptive particle constellation
    const particleCount = isMobile ? 90 : 210;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 12;
      pPositions[i * 3 + 1] = (Math.random() - 0.4) * 7;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x8bdce4,
      size: 0.036,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    world.add(particles);

    // Interaction state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollFactor = 0;
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      const h = Math.max(window.innerHeight, 1);
      scrollFactor = Math.min(window.scrollY / h, 1.5);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const resizeObserver = new ResizeObserver(() => {
      onResize();
    });
    resizeObserver.observe(container);

    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    visObserver.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();
      gridUniforms.uTime.value = t;

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      // Smooth architectural rotation + pointer parallax + scroll zoom
      world.rotation.y = t * 0.08 + pointer.x * 0.36;
      world.rotation.x = pointer.y * 0.16 + scrollFactor * 0.24;
      world.position.y = -scrollFactor * 0.55;
      camera.position.z = (isMobile ? 9.8 : 8.4) - scrollFactor * 1.4;

      // Breathing monolith motion
      pillarMeshes.forEach((m) => {
        const { baseY, phase, speed } = m.userData as { baseY: number; phase: number; speed: number };
        m.position.y = baseY + Math.sin(t * speed + phase) * 0.11;
      });

      coreMesh.rotation.y = t * 0.55;
      coreMesh.rotation.x = t * 0.28;
      coreMesh.position.y = 2.28 + Math.sin(t * 1.2) * 0.14;
      coreWire.rotation.y = -t * 0.32;
      coreWire.position.y = coreMesh.position.y;

      rings[0].rotation.z = t * 0.14;
      rings[1].rotation.z = -t * 0.09;
      rings[2].rotation.x = Math.PI * 0.48 + Math.sin(t * 0.4) * 0.08;

      nodes.forEach((n, idx) => {
        const a = n.angle + t * n.speed;
        const nx = Math.cos(a) * n.radius;
        const ny = n.yOff + Math.sin(a * 2) * 0.2;
        const nz = Math.sin(a) * n.radius;
        n.mesh.position.set(nx, ny, nz);

        const attr = filamentGeo.getAttribute('position') as THREE.BufferAttribute;
        const coreLocalY = coreMesh.position.y - 0.35;
        attr.setXYZ(idx * 2, 0, coreLocalY, 0);
        attr.setXYZ(idx * 2 + 1, nx, ny, nz);
      });
      (filamentGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;

      particles.rotation.y = -t * 0.025;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      visObserver.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost, false);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="hero-3d-fallback" aria-hidden="true">
        <div className="hero-3d-fallback__orb" />
        <div className="hero-3d-fallback__ring hero-3d-fallback__ring--a" />
        <div className="hero-3d-fallback__ring hero-3d-fallback__ring--b" />
        <div className="hero-3d-fallback__core" />
      </div>
    );
  }

  return <div ref={containerRef} className="hero-3d-canvas" aria-hidden="true" />;
}
