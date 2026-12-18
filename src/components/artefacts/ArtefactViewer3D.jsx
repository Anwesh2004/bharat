import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function buildArtefactMesh(geometryType, wireframeMode) {
  const group = new THREE.Group();

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd6ad60,
    metalness: 0.65,
    roughness: 0.28,
    wireframe: wireframeMode,
  });

  const cyanMat = new THREE.MeshStandardMaterial({
    color: 0x42d9e8,
    metalness: 0.45,
    roughness: 0.3,
    emissive: 0x104252,
    emissiveIntensity: 0.65,
    wireframe: wireframeMode,
  });

  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x1c3152,
    metalness: 0.25,
    roughness: 0.58,
    wireframe: wireframeMode,
  });

  if (geometryType === 'indusSeal') {
    const tablet = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.1, 0.38), darkStoneMat);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.75, 0.44), goldMat);
    const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.45, 20), goldMat);
    boss.rotation.x = Math.PI / 2;
    boss.position.z = -0.35;
    const emblem = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.08, 12, 32), cyanMat);
    emblem.position.set(0, -0.1, 0.24);
    const scriptBar = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 0.1), cyanMat);
    scriptBar.position.set(0, 0.62, 0.24);
    group.add(tablet, frame, boss, emblem, scriptBar);
  } else if (geometryType === 'ashokaChakra') {
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.11, 16, 48), goldMat);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.26, 24), cyanMat);
    hub.rotation.x = Math.PI / 2;
    group.add(outerRing, hub);
    for (let i = 0; i < 24; i++) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 2.52, 8), goldMat);
      spoke.rotation.z = (i * Math.PI) / 12;
      group.add(spoke);
    }
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.45, 24), darkStoneMat);
    plinth.position.y = -1.65;
    group.add(plinth);
  } else if (geometryType === 'mughalAstrolabe') {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.38, 0.12, 48), goldMat);
    plate.rotation.x = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.09, 14, 48), goldMat);
    const rete = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.05, 12, 40), cyanMat);
    rete.position.z = 0.11;
    const alidade = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 0.08), cyanMat);
    alidade.rotation.z = 0.55;
    alidade.position.z = 0.16;
    const throne = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 12, 24), goldMat);
    throne.position.y = 1.65;
    group.add(plate, rim, rete, alidade, throne);
  } else if (geometryType === 'swadeshiCharkha') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.24, 0.9), darkStoneMat);
    base.position.y = -1.05;
    const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.08, 14, 40), goldMat);
    wheelRim.position.set(-0.62, 0.15, 0);
    for (let i = 0; i < 8; i++) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.02, 8), goldMat);
      spoke.position.set(-0.62, 0.15, 0);
      spoke.rotation.z = (i * Math.PI) / 4;
      group.add(spoke);
    }
    const spindlePost = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 1.3, 12), goldMat);
    spindlePost.position.set(1.05, -0.35, 0);
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 1.15, 10), cyanMat);
    spindle.rotation.z = Math.PI / 2.2;
    spindle.position.set(1.05, 0.35, 0);
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.02, 8, 32), cyanMat);
    belt.scale.set(1.6, 0.55, 1);
    belt.position.set(0.18, 0.2, 0.1);
    group.add(base, wheelRim, spindlePost, spindle, belt);
  } else {
    // Aryabhata Quasipolyhedral Spacecraft
    const body = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 1), darkStoneMat);
    const solarBand = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.28, 0.55, 12), cyanMat);
    const capRing = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.06, 12, 24), goldMat);
    capRing.rotation.x = Math.PI / 2;
    capRing.position.y = 0.72;
    group.add(body, solarBand, capRing);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2 + Math.PI / 4;
      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.4, 8), goldMat);
      antenna.position.set(Math.cos(angle) * 1.45, -0.4, Math.sin(angle) * 1.45);
      antenna.rotation.z = Math.cos(angle) * -0.5;
      antenna.rotation.x = Math.sin(angle) * 0.5;
      group.add(antenna);
    }
  }

  return group;
}

export default function ArtefactViewer3D({
  geometryType,
  wireframeMode,
  autoRotate,
  zoomLevel,
  resetSignal,
}) {
  const containerRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);
  const stateRef = useRef({
    rotX: 0.25,
    rotY: 0.4,
    wireframeMode,
    autoRotate,
    zoomLevel,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    stateRef.current.wireframeMode = wireframeMode;
    stateRef.current.autoRotate = autoRotate;
    stateRef.current.zoomLevel = zoomLevel;
  }, [wireframeMode, autoRotate, zoomLevel]);

  useEffect(() => {
    stateRef.current.rotX = 0.25;
    stateRef.current.rotY = 0.4;
  }, [resetSignal, geometryType]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) {
      setWebglReady(false);
      return;
    }

    let renderer;
    let frameId;
    try {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 100);
      camera.position.set(0, 0.12, 6.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const ambient = new THREE.AmbientLight(0xffffff, 0.9);
      const keyLight = new THREE.DirectionalLight(0xffefc2, 1.8);
      keyLight.position.set(4, 6, 5);
      const rimLight = new THREE.DirectionalLight(0x42d9e8, 1.35);
      rimLight.position.set(-5, -2, -4);
      scene.add(ambient, keyLight, rimLight);

      // Pedestal hologram ring
      const baseRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.75, 0.02, 10, 64),
        new THREE.MeshBasicMaterial({ color: 0x42d9e8, transparent: true, opacity: 0.45 })
      );
      baseRing.rotation.x = Math.PI / 2;
      baseRing.position.y = -1.95;
      scene.add(baseRing);

      const artefactGroup = buildArtefactMesh(geometryType, wireframeMode);
      artefactGroup.scale.setScalar(0.84);
      scene.add(artefactGroup);

      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        const st = stateRef.current;
        if (st.autoRotate && !st.dragging && !prefersReduced) {
          st.rotY += 0.008;
        }
        artefactGroup.rotation.x = st.rotX;
        artefactGroup.rotation.y = st.rotY;
        camera.position.z = 6.2 / st.zoomLevel;
        renderer.render(scene, camera);
      };
      frameId = window.requestAnimationFrame(animate);

      const onResize = () => {
        if (!container || !renderer) return;
        const nw = container.clientWidth || 560;
        const nh = container.clientHeight || 420;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };

      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        if (frameId) window.cancelAnimationFrame(frameId);
        artefactGroup.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) obj.material.dispose();
        });
        baseRing.geometry.dispose();
        baseRing.material.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglReady(false);
      return undefined;
    }
  }, [geometryType, wireframeMode]);

  const handlePointerDown = (e) => {
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.rotY += dx * 0.01;
    stateRef.current.rotX = Math.max(-1.1, Math.min(1.1, stateRef.current.rotX + dy * 0.01));
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    stateRef.current.dragging = false;
  };

  if (!webglReady) {
    return (
      <div
        className="artefact-canvas"
        style={{ display: 'grid', placeItems: 'center', padding: '2rem', textAlign: 'center' }}
      >
        <p style={{ color: 'var(--text-secondary)' }}>
          Interactive 3D WebGL preview is unavailable on this graphics driver. Inspect detailed provenance on the right.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="artefact-canvas"
      role="application"
      aria-label={`Interactive 3D model viewport for ${geometryType}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    />
  );
}
