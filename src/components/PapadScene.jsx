import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function PapadScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ── SCENE SETUP ──
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0.6, 5.2);
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    
    // Lights
    const ambientLight = new THREE.AmbientLight('#ffd9a0', 0.6);
    scene.add(ambientLight);
    
    const dirLight1 = new THREE.DirectionalLight('#ffb766', 2.4);
    dirLight1.position.set(5, 6, 4);
    scene.add(dirLight1);
    
    const dirLight2 = new THREE.DirectionalLight('#e85d2f', 1.0);
    dirLight2.position.set(-4, 3, -3);
    scene.add(dirLight2);
    
    const pointLight1 = new THREE.PointLight('#ff7a3a', 0.9);
    pointLight1.position.set(0, -2, 2);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight('#ffd9a0', 0.7);
    pointLight2.position.set(2, 3, 4);
    scene.add(pointLight2);
    
    // Disposables trackers
    const geometriesToDispose = [];
    const materialsToDispose = [];
    const texturesToDispose = [];

    // Create a wavy deformed papad geometry
    function createPapadMesh(radiusScale) {
      const geom = new THREE.CircleGeometry(radiusScale, 64);
      geometriesToDispose.push(geom);
      
      const pos = geom.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const dist = Math.sqrt(x*x + y*y);
        if (dist > 0.05) {
          const angle = Math.atan2(y, x);
          const wave = Math.sin(angle * 3) * 0.08 * (dist / radiusScale) + Math.cos(angle * 2) * 0.03 * (dist / radiusScale);
          pos.setZ(i, wave);
        }
      }
      geom.computeVertexNormals();
      
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#E6CE9D';
      ctx.fillRect(0, 0, 128, 128);
      
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = Math.random() > 0.45 ? '#2B2B2B' : '#573B25';
        const rx = Math.random() * 128;
        const ry = Math.random() * 128;
        if (Math.random() > 0.5) {
          ctx.save();
          ctx.translate(rx, ry);
          ctx.rotate(Math.random() * Math.PI);
          ctx.fillRect(-2, -0.5, 4, 1);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(rx, ry, Math.random() * 1.2 + 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      
      const texture = new THREE.CanvasTexture(canvas);
      texturesToDispose.push(texture);
      
      const mat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.85,
        metalness: 0.05,
        side: THREE.DoubleSide
      });
      materialsToDispose.push(mat);
      
      return new THREE.Mesh(geom, mat);
    }
    
    // Main Papad
    const mainPapad = createPapadMesh(1.35);
    mainPapad.position.set(0, 0.1, 0);
    mainPapad.rotation.set(Math.PI / 2.6, 0, 0);
    scene.add(mainPapad);
    
    // Background Papads
    const bgPapadConfigs = [
      { pos: [-3.2, 1.1, -1.0], rot: [Math.PI / 3, 0, 0.3], scale: 0.55, spin: 0.009, offset: 1.2 },
      { pos: [3.0, -1.2, -0.5], rot: [Math.PI / 4, 0, -0.4], scale: 0.50, spin: -0.007, offset: 2.5 },
      { pos: [-2.6, -1.6, 1.0], rot: [Math.PI / 2.2, 0.5, 0.2], scale: 0.42, spin: 0.011, offset: 4.1 },
      { pos: [2.8, 1.5, 0.6], rot: [Math.PI / 2.5, -0.3, 0.1], scale: 0.48, spin: -0.0085, offset: 0.7 },
      { pos: [0.1, 2.0, -1.5], rot: [Math.PI / 3.5, 0.2, 0], scale: 0.38, spin: 0.0075, offset: 3.3 }
    ];
    
    const bgPapads = bgPapadConfigs.map(cfg => {
      const p = createPapadMesh(cfg.scale);
      p.position.set(...cfg.pos);
      p.rotation.set(...cfg.rot);
      scene.add(p);
      return {
        mesh: p,
        initialY: cfg.pos[1],
        spinSpeed: cfg.spin,
        offset: cfg.offset
      };
    });
    
    // Spice Particles System
    const spiceCount = 260;
    const spiceGeom = new THREE.BufferGeometry();
    geometriesToDispose.push(spiceGeom);
    
    const spicePositions = new Float32Array(spiceCount * 3);
    const spiceColors = new Float32Array(spiceCount * 3);
    const spiceSpeeds = [];
    
    // Colorful Spice Palette (Chili, Turmeric, Cumin, Pepper, Coriander)
    const spicePalette = [
      new THREE.Color('#E63946'), // Fiery Chili Red
      new THREE.Color('#FAA307'), // Turmeric Gold
      new THREE.Color('#A85A2B'), // Spiced Cumin Brown
      new THREE.Color('#1E1513'), // Cracked Black Pepper
      new THREE.Color('#4F772D')  // Coriander Seed Green
    ];
    
    for (let i = 0; i < spiceCount; i++) {
      spicePositions[i*3] = (Math.random() - 0.5) * 12;
      spicePositions[i*3+1] = (Math.random() - 0.5) * 8;
      spicePositions[i*3+2] = (Math.random() - 0.5) * 4;
      
      const c = spicePalette[Math.floor(Math.random() * spicePalette.length)];
      spiceColors[i*3] = c.r;
      spiceColors[i*3+1] = c.g;
      spiceColors[i*3+2] = c.b;
      
      spiceSpeeds.push({
        y: Math.random() * 0.012 + 0.004,
        x: (Math.random() - 0.5) * 0.003
      });
    }
    
    spiceGeom.setAttribute('position', new THREE.BufferAttribute(spicePositions, 3));
    spiceGeom.setAttribute('color', new THREE.BufferAttribute(spiceColors, 3));
    
    const spiceMat = new THREE.PointsMaterial({
      size: 0.07, // Slightly larger to be more visible and colorful
      vertexColors: true,
      transparent: true,
      opacity: 0.9
    });
    materialsToDispose.push(spiceMat);
    
    const spiceSystem = new THREE.Points(spiceGeom, spiceMat);
    scene.add(spiceSystem);
    
    // Clock & Animation Loop
    const clock = new THREE.Clock();
    let animationFrameId;
    
    function animate3D() {
      animationFrameId = requestAnimationFrame(animate3D);
      const t = clock.getElapsedTime();
      
      // Camera rig bobbing
      camera.position.x = Math.sin(t * 0.15) * 0.6;
      camera.position.y = 0.4 + Math.sin(t * 0.2) * 0.15;
      camera.lookAt(0, 0, 0);
      
      // Main Papad
      mainPapad.position.y = 0.1 + Math.sin(t * 1.5) * 0.04;
      mainPapad.rotation.y = t * 0.45;
      
      // Background Papads
      bgPapads.forEach(p => {
        p.mesh.position.y = p.initialY + Math.sin(t * 1.2 + p.offset) * 0.06;
        p.mesh.rotation.y += p.spinSpeed;
      });
      
      // Spice particles falling
      const posArr = spiceSystem.geometry.attributes.position.array;
      for (let i = 0; i < spiceCount; i++) {
        posArr[i*3+1] -= spiceSpeeds[i].y;
        posArr[i*3] += spiceSpeeds[i].x;
        
        if (posArr[i*3+1] < -4) {
          posArr[i*3+1] = 4;
          posArr[i*3] = (Math.random() - 0.5) * 12;
        }
      }
      spiceSystem.geometry.attributes.position.needsUpdate = true;
      
      renderer.render(scene, camera);
    }
    
    animate3D();
    
    // Resize Listener
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    
    window.addEventListener('resize', handleResize);
    
    // ── CLEANUP ──
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      
      // Dispose webgl context
      renderer.dispose();

      // Dispose assets
      geometriesToDispose.forEach(g => g.dispose());
      materialsToDispose.forEach(m => m.dispose());
      texturesToDispose.forEach(t => t.dispose());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        opacity: 0.85,
        width: '100%',
        height: '100%'
      }}
    />
  );
}
