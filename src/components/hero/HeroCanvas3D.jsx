import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas3D({ isPaused = false }) {
  const containerRef = useRef(null);
  const pausedRef = useRef(isPaused);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL support gracefully before constructing renderer
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return;

    let renderer;
    let frameId;
    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
      camera.position.set(0, 0.4, 8);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      // Subtle holographic dust particles
      const count = 260;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const gold = new THREE.Color('#D6AD60');
      const cyan = new THREE.Color('#42D9E8');

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
        const c = i % 3 === 0 ? gold : cyan;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Subtle holographic orbital museum rings
      const ringGeo = new THREE.TorusGeometry(2.6, 0.012, 12, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xd6ad60,
        transparent: true,
        opacity: 0.22,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * 0.38;
      ring.position.set(1.9, 0.1, -1.5);
      scene.add(ring);

      const ring2Geo = new THREE.TorusGeometry(3.15, 0.01, 12, 96);
      const ring2Mat = new THREE.MeshBasicMaterial({
        color: 0x42d9e8,
        transparent: true,
        opacity: 0.16,
      });
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2.rotation.x = -Math.PI * 0.34;
      ring2.rotation.y = 0.35;
      ring2.position.set(1.9, 0.1, -1.5);
      scene.add(ring2);

      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      renderer.render(scene, camera);

      let t = 0;
      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        if (!pausedRef.current && !prefersReduced) {
          t += 0.0025;
          particles.rotation.y = t * 0.35;
          ring.rotation.z = t * 0.5;
          ring2.rotation.z = -t * 0.38;
          renderer.render(scene, camera);
        }
      };
      frameId = window.requestAnimationFrame(animate);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.render(scene, camera);
      };

      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        if (frameId) window.cancelAnimationFrame(frameId);
        particleGeo.dispose();
        particleMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        ring2Geo.dispose();
        ring2Mat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return <div ref={containerRef} className="hero-canvas-layer" aria-hidden="true" />;
}
