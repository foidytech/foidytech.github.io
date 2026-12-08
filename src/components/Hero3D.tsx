import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Hero3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 5.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const facetColor = 0xffffff;
    const edgeColor = 0xffffff;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.4);
    dirLight1.position.set(4, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight2.position.set(-4, -2, -3);
    scene.add(dirLight2);

    const auroraLight = new THREE.DirectionalLight(0x818cf8, 0.3);
    auroraLight.position.set(-3, -2, -2);
    scene.add(auroraLight);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.x = 0.25;
    rootGroup.rotation.z = -0.12;
    scene.add(rootGroup);

    const diamondGroup = new THREE.Group();
    rootGroup.add(diamondGroup);

    function createBrilliantDiamond() {
      const geo = new THREE.BufferGeometry();
      const positions: number[] = [];
      const indices: number[] = [];

      const tableY = 0.82;
      const tableR = 0.80;
      const girdleTopY = 0.22;
      const girdleBotY = 0.08;
      const girdleR = 1.55;
      const culetY = -1.55;

      const N = 8;
      const M = 16;

      positions.push(0, tableY, 0);

      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        positions.push(Math.cos(a) * tableR, tableY, Math.sin(a) * tableR);
      }

      const gTopStart = positions.length / 3;
      for (let i = 0; i < M; i++) {
        const a = (i / M) * Math.PI * 2 + (Math.PI / M);
        positions.push(Math.cos(a) * girdleR, girdleTopY, Math.sin(a) * girdleR);
      }

      const gBotStart = positions.length / 3;
      for (let i = 0; i < M; i++) {
        const a = (i / M) * Math.PI * 2 + (Math.PI / M);
        positions.push(Math.cos(a) * girdleR, girdleBotY, Math.sin(a) * girdleR);
      }

      const culetIdx = positions.length / 3;
      positions.push(0, culetY, 0);

      for (let i = 0; i < N; i++) {
        const next = (i + 1) % N;
        indices.push(0, 1 + next, 1 + i);
      }

      for (let i = 0; i < N; i++) {
        const t1 = 1 + i;
        const t2 = 1 + ((i + 1) % N);
        const g1 = gTopStart + (i * 2);
        const g2 = gTopStart + (i * 2 + 1);
        const g3 = gTopStart + ((i * 2 + 2) % M);

        indices.push(t1, g1, g2);
        indices.push(t1, g2, t2);
        indices.push(t2, g2, g3);
      }

      for (let i = 0; i < M; i++) {
        const u1 = gTopStart + i;
        const u2 = gTopStart + ((i + 1) % M);
        const l1 = gBotStart + i;
        const l2 = gBotStart + ((i + 1) % M);
        indices.push(u1, u2, l1);
        indices.push(u2, l2, l1);
      }

      for (let i = 0; i < M; i++) {
        const l1 = gBotStart + i;
        const l2 = gBotStart + ((i + 1) % M);
        indices.push(l1, l2, culetIdx);
      }

      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);

      const edgesGeo = new THREE.EdgesGeometry(geo, 4);

      const facetGeo = geo.toNonIndexed();
      facetGeo.computeVertexNormals();

      return { facetGeo, edgesGeo, baseGeo: geo };
    }

    const { facetGeo, edgesGeo, baseGeo } = createBrilliantDiamond();

    const facetMat = new THREE.MeshPhysicalMaterial({
      color: facetColor,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.65,
      ior: 2.4,
      transparent: true,
      opacity: 0.35,
      flatShading: true,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const diamondMesh = new THREE.Mesh(facetGeo, facetMat);
    diamondGroup.add(diamondMesh);

    const edgeMat = new THREE.LineBasicMaterial({
      color: edgeColor,
      transparent: true,
      opacity: 0.85,
      linewidth: 1.5
    });
    const diamondEdges = new THREE.LineSegments(edgesGeo, edgeMat);
    diamondGroup.add(diamondEdges);

    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let previousPointerPosition = { x: 0, y: 0 };
    let dragVelocityX = 0;
    let dragVelocityY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      const normX = (clientX / rect.width) * 2 - 1;
      const normY = -(clientY / rect.height) * 2 + 1;

      mouseX = normX;
      mouseY = normY;

      if (isDragging) {
        const deltaX = e.clientX - previousPointerPosition.x;
        const deltaY = e.clientY - previousPointerPosition.y;

        dragVelocityX = deltaX * 0.003;
        dragVelocityY = deltaY * 0.003;

        rootGroup.rotation.y += dragVelocityX;
        rootGroup.rotation.x += dragVelocityY;

        previousPointerPosition = { x: e.clientX, y: e.clientY };
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      previousPointerPosition = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handlePointerLeave = () => {
      isDragging = false;
      mouseX = 0;
      mouseY = 0;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth <= 0 || newHeight <= 0) return;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        if (!isDragging) {
          rootGroup.rotation.y += 0.0012 + dragVelocityX * 0.1;
          rootGroup.rotation.x += dragVelocityY * 0.1;

          dragVelocityX *= 0.94;
          dragVelocityY *= 0.94;

          targetRotationY = mouseX * 0.35;
          targetRotationX = 0.25 - mouseY * 0.25;

          rootGroup.rotation.y += (targetRotationY - (rootGroup.rotation.y % (Math.PI * 2)) * 0.04) * 0.015;
          rootGroup.rotation.x += (targetRotationX - rootGroup.rotation.x) * 0.02;
        }

        diamondGroup.position.y = Math.sin(elapsedTime * 0.7) * 0.05;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('pointerleave', handlePointerLeave);

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      renderer.dispose();
      baseGeo.dispose();
      facetGeo.dispose();
      edgesGeo.dispose();
      facetMat.dispose();
      edgeMat.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[420px] md:h-[460px] flex items-center justify-center select-none bg-transparent cursor-grab active:cursor-grabbing"
    />
  );
};
