"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Pure Three.js interactive 3D network sphere for the Hero section.
 * Lime nodes (#B9E769), Warm Ivory connections (#F5F4EF), Forest Ink core (#1f3530).
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    const dirLight = new THREE.DirectionalLight(0xf5f4ef, 1.4);
    dirLight.position.set(3, 4, 5);
    const pointLight = new THREE.PointLight(0xb9e769, 6, 12);
    pointLight.position.set(-3, -2, 2);
    scene.add(ambient, dirLight, pointLight);

    // Group positioned slightly right on desktop
    const group = new THREE.Group();
    group.position.set(1.45, 0.08, 0);
    scene.add(group);

    // Build organic connected nodes from an icosahedron
    const base = new THREE.IcosahedronGeometry(1.68, 3);
    const pos = base.getAttribute("position");
    const unique = new Map<string, THREE.Vector3>();
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      unique.set(`${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`, v);
    }
    const verts = [...unique.values()];
    const nodes = verts
      .filter((_, i) => i % 2 === 0)
      .map((v) => v.clone().multiplyScalar(1 + Math.sin(v.x * 7 + v.y * 5) * 0.06));

    const pointsGeo = new THREE.BufferGeometry().setFromPoints(nodes);
    const pointsMat = new THREE.PointsMaterial({
      color: 0xb9e769,
      size: 0.05,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.95,
    });
    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    group.add(pointsMesh);

    const segments: THREE.Vector3[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 0.62) {
          segments.push(nodes[i], nodes[j]);
        }
      }
    }
    const linesGeo = new THREE.BufferGeometry().setFromPoints(segments);
    const linesMat = new THREE.LineBasicMaterial({
      color: 0xf5f4ef,
      transparent: true,
      opacity: 0.16,
    });
    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    group.add(linesMesh);

    const innerGeo = new THREE.IcosahedronGeometry(0.85, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x1f3530,
      emissive: 0x233d1b,
      roughness: 0.35,
      metalness: 0.4,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    const wireGeo = new THREE.IcosahedronGeometry(0.88, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xb9e769,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    base.dispose();

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let last = performance.now();
    const animate = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      group.rotation.y += dt * 0.11;
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, -pointer.y * 0.25, 0.04);
      group.position.x = THREE.MathUtils.lerp(group.position.x, 1.45 + pointer.x * 0.16, 0.04);

      innerMesh.rotation.x += dt * 0.14;
      innerMesh.rotation.z += dt * 0.07;
      wireMesh.rotation.x = innerMesh.rotation.x;
      wireMesh.rotation.z = innerMesh.rotation.z;

      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      pointsGeo.dispose();
      pointsMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} aria-hidden="true" />;
}
