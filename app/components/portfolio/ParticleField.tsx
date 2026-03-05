"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const ParticleField = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // transparent bg
    mount.appendChild(renderer.domElement);

    camera.position.z = 80;

    // --- PARTICLES ---
    const COUNT = 1800;
    const positions = new Float32Array(COUNT * 3);
    const velocities: number[] = [];

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      velocities.push(
        (Math.random() - 0.5) * 0.04,
        (Math.random() - 0.5) * 0.04,
        0
      );
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xff6b35, // warm orange — matches your gradient-warm
      size: 0.6,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    // --- CONNECTION LINES ---
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xff6b35,
      transparent: true,
      opacity: 0.08,
    });

    // We'll update lines dynamically — keep a pool
    const lineGroup = new THREE.Group();
    scene.add(lineGroup);

    // --- MOUSE TRACKING ---
    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 60;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 60;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // --- RESIZE ---
    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // --- ANIMATION LOOP ---
    let frameId: number;
    let frame = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      frame++;

      const pos = geo.attributes.position.array as Float32Array;

      for (let i = 0; i < COUNT; i++) {
        pos[i * 3]     += velocities[i * 3];
        pos[i * 3 + 1] += velocities[i * 3 + 1];

        // Wrap around
        if (Math.abs(pos[i * 3]) > 100)     velocities[i * 3]     *= -1;
        if (Math.abs(pos[i * 3 + 1]) > 100) velocities[i * 3 + 1] *= -1;
      }
      geo.attributes.position.needsUpdate = true;

      // Subtle camera drift toward mouse
      camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.03;
      camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.03;
      camera.lookAt(scene.position);

      // Rebuild connection lines every 3 frames (performance)
      if (frame % 3 === 0) {
        lineGroup.clear();
        const THRESHOLD = 22;
        const MAX_LINES = 80;
        let lineCount = 0;

        outer: for (let i = 0; i < COUNT; i++) {
          for (let j = i + 1; j < COUNT; j++) {
            if (lineCount >= MAX_LINES) break outer;
            const dx = pos[i * 3]     - pos[j * 3];
            const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < THRESHOLD) {
              const lineGeo = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]),
                new THREE.Vector3(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]),
              ]);
              lineGroup.add(new THREE.Line(lineGeo, lineMat));
              lineCount++;
            }
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 -z-10"
      style={{ pointerEvents: "none" }}
    />
  );
};

export default ParticleField;