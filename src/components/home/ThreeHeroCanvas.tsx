"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
    camera.position.set(0, -6, 42);
    camera.lookAt(0, 0, 0);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x3d765d, 2.5);
    dirLight1.position.set(20, 20, 30);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x62a486, 1.8);
    dirLight2.position.set(-20, -10, 20);
    scene.add(dirLight2);

    const waveGroup = new THREE.Group();
    scene.add(waveGroup);

    const gridX = 64;
    const gridY = 42;
    const width = 80;
    const height = 48;
    const geometry = new THREE.PlaneGeometry(width, height, gridX, gridY);

    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const count = posAttr.count;
    const colors = new Float32Array(count * 3);

    // Cohesive Aetibar Emerald -> Sage -> Soft Ivory Crest Palette (pre-allocated)
    const colorDeep = new THREE.Color("#183D35");
    const colorMid = new THREE.Color("#3D765D");
    const colorPeak = new THREE.Color("#D8E5D5");
    const scratchColor = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const yNorm = (posAttr.getY(i) + height / 2) / height;
      scratchColor.lerpColors(colorDeep, colorPeak, yNorm);
      colors[i * 3] = scratchColor.r;
      colors[i * 3 + 1] = scratchColor.g;
      colors[i * 3 + 2] = scratchColor.b;
    }

    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const wireframeMaterial = new THREE.MeshBasicMaterial({
      wireframe: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });

    const surfaceMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.1,
      roughness: 0.4,
      metalness: 0.1,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });

    const wireframeMesh = new THREE.Mesh(geometry, wireframeMaterial);
    const surfaceMesh = new THREE.Mesh(geometry, surfaceMaterial);

    waveGroup.add(surfaceMesh);
    waveGroup.add(wireframeMesh);

    waveGroup.rotation.x = -Math.PI / 2.7;
    waveGroup.rotation.z = -Math.PI / 18;
    waveGroup.position.y = -2;

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      targetMouseX = (event.clientX - windowHalfX) * 0.0006;
      targetMouseY = (event.clientY - windowHalfY) * 0.0006;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!canvas) return;
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let animationFrameId: number | null = null;
    let isVisible = true;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const time = clock.getElapsedTime() * 0.65;

      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      waveGroup.rotation.y = mouseX * 0.8;
      waveGroup.rotation.x = -Math.PI / 2.7 + mouseY * 0.5;

      const positions = geometry.attributes.position as THREE.BufferAttribute;
      const colorAttr = geometry.attributes.color as THREE.BufferAttribute;
      const posArray = positions.array as Float32Array;
      const colArray = colorAttr.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const x = posArray[i * 3];
        const y = posArray[i * 3 + 1];

        const wave1 =
          Math.sin(x * 0.12 + time * 1.1) *
          Math.cos(y * 0.14 + time * 0.8) *
          3.2;
        const wave2 = Math.sin(x * 0.22 - time * 0.7 + y * 0.18) * 1.6;
        const wave3 =
          Math.cos(Math.sqrt(x * x + y * y) * 0.15 - time * 0.9) * 1.4;

        const newZ = wave1 + wave2 + wave3;
        posArray[i * 3 + 2] = newZ;

        const heightFactor = Math.min(Math.max((newZ + 4) / 8, 0), 1);
        if (heightFactor < 0.5) {
          scratchColor.lerpColors(colorDeep, colorMid, heightFactor * 2);
        } else {
          scratchColor.lerpColors(colorMid, colorPeak, (heightFactor - 0.5) * 2);
        }

        colArray[i * 3] = scratchColor.r;
        colArray[i * 3 + 1] = scratchColor.g;
        colArray[i * 3 + 2] = scratchColor.b;
      }

      positions.needsUpdate = true;
      colorAttr.needsUpdate = true;
      geometry.computeVertexNormals();

      renderer.render(scene, camera);
    };

    const animate = () => {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);
      renderFrame();
    };

    // Pause WebGL loop when hero scrolls off-screen for smooth scrolling & battery life
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && animationFrameId === null && !prefersReducedMotion) {
          animate();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      animate();
    }

    return () => {
      observer.disconnect();
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      geometry.dispose();
      wireframeMaterial.dispose();
      surfaceMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}
