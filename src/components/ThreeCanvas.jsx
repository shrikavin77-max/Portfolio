import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { soundEngine } from '../utils/audio';

// 4 Spatial Waypoints:
// Zone 0 (Hero / Origin): [0, 1.5, 7] -> Focus on the central Core Reactor [0, 0, 0]
// Zone 1 (Featured Work / Lab): [-4.5, 2.5, 4.5] -> Angled isometric zoom on floating interactive project prisms [-1.5, 0.5, 0]
// Zone 2 (Skills & Arsenal): [4.0, -1.2, 5.0] -> Lateral sweep into 3D constellation lattice network [1.0, -0.5, 0]
// Zone 3 (Contact & Uplink Terminal): [0, -4.5, 6.0] -> Top-down tilted view overlooking retro drafting grid [0, -4.5, 0]
const WAYPOINTS = [
  {
    pos: new THREE.Vector3(0, 1.5, 7.0),
    lookAt: new THREE.Vector3(0, 0.0, 0),
  },
  {
    pos: new THREE.Vector3(-4.5, 2.5, 4.5),
    lookAt: new THREE.Vector3(-1.5, 0.5, 0),
  },
  {
    pos: new THREE.Vector3(4.0, -1.2, 5.0),
    lookAt: new THREE.Vector3(1.0, -0.5, 0),
  },
  {
    pos: new THREE.Vector3(0, -4.5, 6.0),
    lookAt: new THREE.Vector3(0, -4.5, 0),
  },
];

// Hermite smoothstep interpolation
function smoothstep(min, max, value) {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * (3 - 2 * x);
}

// Multi-segment smooth waypoint interpolation
function interpolateWaypoints(t, currentPos, currentLookAt) {
  const clampedT = Math.max(0, Math.min(1, t));
  const segmentCount = WAYPOINTS.length - 1; // 3 segments between 4 waypoints
  const scaled = clampedT * segmentCount;
  const index = Math.min(Math.floor(scaled), segmentCount - 1);
  const localT = scaled - index;
  const smoothT = smoothstep(0, 1, localT);

  const p0 = WAYPOINTS[index].pos;
  const p1 = WAYPOINTS[index + 1].pos;
  const l0 = WAYPOINTS[index].lookAt;
  const l1 = WAYPOINTS[index + 1].lookAt;

  currentPos.lerpVectors(p0, p1, smoothT);
  currentLookAt.lerpVectors(l0, l1, smoothT);
}

export default function ThreeCanvas({ scrollProgress = 0, onSelectProject, activeProjectId }) {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const hoveredShardRef = useRef(null);

  const scrollProgressRef = useRef(scrollProgress);
  const activeProjectIdRef = useRef(activeProjectId);
  const onSelectProjectRef = useRef(onSelectProject);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    activeProjectIdRef.current = activeProjectId;
  }, [activeProjectId]);

  useEffect(() => {
    onSelectProjectRef.current = onSelectProject;
  }, [onSelectProject]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. SCENE SETUP & WARM CREAM RETRO FOG
    const scene = new THREE.Scene();
    scene.background = null; // Transparent to reveal warm cream paper canvas
    scene.fog = new THREE.FogExp2(0xFFF2DA, 0.028);

    // 2. CAMERA
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.copy(WAYPOINTS[0].pos);

    // 3. RENDERER (Clean alpha with capped pixel ratio for solid 60FPS)
    const renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: true,
      alpha: true,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // 4. RETRO LIGHTING MATRIX
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 2.5);
    scene.add(ambientLight);

    const orangePoint = new THREE.PointLight(0xF47721, 3.2, 24);
    orangePoint.position.set(2, 3, 4);
    scene.add(orangePoint);

    const bluePoint = new THREE.PointLight(0x2857F5, 2.4, 22);
    bluePoint.position.set(-3, -2, 3);
    scene.add(bluePoint);

    const yellowPoint = new THREE.PointLight(0xFFD84A, 1.8, 18);
    yellowPoint.position.set(4, -4, 2);
    scene.add(yellowPoint);

    // 5. ZONE 0: RETRO KINETIC REACTOR
    // -------------------------------------------------------------
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0, 0);

    // Wireframe Outer Icosahedron (Deep Black Ink)
    const outerGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x17130F,
      wireframe: true,
      roughness: 0.2,
      metalness: 0.6,
      transparent: true,
      opacity: 0.65,
    });
    const outerIcosa = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerIcosa);

    // Inner Glowing Crystal Octahedron Core (Vibrant Burnt Orange)
    const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xF47721,
      roughness: 0.15,
      metalness: 0.8,
      emissive: 0xC94D12,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.85,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // Dynamic Orbital Gimbal Rings (Burnt Orange, Electric Blue, Bright Yellow)
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xF47721, wireframe: true, transparent: true, opacity: 0.6 });
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x2857F5, wireframe: true, transparent: true, opacity: 0.65 });
    const ringMat3 = new THREE.MeshBasicMaterial({ color: 0xFFD84A, wireframe: true, transparent: true, opacity: 0.5 });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.02, 16, 80), ringMat1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.02, 16, 80), ringMat2);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.02, 16, 80), ringMat3);
    ring1.rotation.x = Math.PI / 4;
    ring2.rotation.y = Math.PI / 3;
    ring3.rotation.z = Math.PI / 6;
    coreGroup.add(ring1);
    coreGroup.add(ring2);
    coreGroup.add(ring3);

    scene.add(coreGroup);

    // 6. ZONE 1: FLOATING INTERACTIVE PROJECT DATA PRISMS (4 CRYSTALS)
    // -------------------------------------------------------------
    const projectShards = [];
    const shardData = [
      { id: 'promptshield', title: 'PromptShield AI', color: 0x2857F5, pos: [-2.4, 1.2, 0.2] },
      { id: 'trustdb', title: 'TRUSTDB-AI', color: 0xC94D12, pos: [-1.2, 2.2, -0.6] },
      { id: 'thermobloom', title: 'Thermo Bloom', color: 0x10B981, pos: [-3.2, 0.2, -0.2] },
      { id: 'hemovision', title: 'HemoVision', color: 0xF47721, pos: [-2.0, -0.9, 0.5] },
    ];

    const shardsGroup = new THREE.Group();
    shardData.forEach((shardInfo, idx) => {
      const shardMeshGroup = new THREE.Group();
      shardMeshGroup.position.set(...shardInfo.pos);

      // Geometric Crystal Diamond
      const crystalGeo = new THREE.OctahedronGeometry(0.55, 0);
      const crystalMat = new THREE.MeshStandardMaterial({
        color: shardInfo.color,
        roughness: 0.2,
        metalness: 0.6,
        emissive: shardInfo.color,
        emissiveIntensity: 0.5,
        wireframe: false,
        transparent: true,
        opacity: 0.9,
      });
      const crystal = new THREE.Mesh(crystalGeo, crystalMat);

      // Wireframe aura cage around crystal (Deep Black Ink)
      const cageGeo = new THREE.IcosahedronGeometry(0.72, 0);
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0x17130F,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const cage = new THREE.Mesh(cageGeo, cageMat);

      shardMeshGroup.add(crystal);
      shardMeshGroup.add(cage);
      shardMeshGroup.userData = {
        id: shardInfo.id,
        title: shardInfo.title,
        baseY: shardInfo.pos[1],
        baseScale: 1.0,
        phase: idx * 1.5,
        color: shardInfo.color,
        crystalMat,
        cageMat,
      };

      shardsGroup.add(shardMeshGroup);
      projectShards.push(shardMeshGroup);
    });
    scene.add(shardsGroup);

    // 7. ZONE 2: 3D CONSTELLATION LATTICE NETWORK (AI KNOWLEDGE GRAPH)
    // -------------------------------------------------------------
    const constellationGroup = new THREE.Group();
    const nodeCount = 36;
    const nodePositions = [];
    const constellationNodes = [];

    const constCenter = new THREE.Vector3(2.5, -1.0, -0.5);
    const nodeGeo = new THREE.SphereGeometry(0.07, 8, 8);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x17130F,
      emissive: 0xF47721,
      emissiveIntensity: 0.8,
      roughness: 0.3,
    });

    for (let i = 0; i < nodeCount; i++) {
      const p = new THREE.Vector3(
        constCenter.x + (Math.random() - 0.5) * 4.5,
        constCenter.y + (Math.random() - 0.5) * 3.5,
        constCenter.z + (Math.random() - 0.5) * 3.0
      );
      nodePositions.push(p);

      const sphere = new THREE.Mesh(nodeGeo, nodeMat.clone());
      sphere.position.copy(p);
      sphere.userData = {
        basePos: p.clone(),
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 0.8,
      };
      constellationGroup.add(sphere);
      constellationNodes.push(sphere);
    }

    // Connect close nodes with lines
    const linePairs = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 1.6) {
          linePairs.push(nodePositions[i].x, nodePositions[i].y, nodePositions[i].z);
          linePairs.push(nodePositions[j].x, nodePositions[j].y, nodePositions[j].z);
        }
      }
    }
    const linesBufferGeo = new THREE.BufferGeometry();
    linesBufferGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePairs, 3));
    const linesMat = new THREE.LineBasicMaterial({
      color: 0xC94D12,
      transparent: true,
      opacity: 0.45,
    });
    const constellationLines = new THREE.LineSegments(linesBufferGeo, linesMat);
    constellationGroup.add(constellationLines);
    scene.add(constellationGroup);

    // 8. DRIFTING RETRO CONFETTI DUST PARTICLES
    // -------------------------------------------------------------
    const particleCount = 1200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0xF47721); // Burnt Orange
    const c2 = new THREE.Color(0x2857F5); // Electric Blue
    const c3 = new THREE.Color(0xFFD84A); // Warm Yellow

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3 + 0] = (Math.random() - 0.5) * 28;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 24 - 1.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 22;

      const randColor = Math.random();
      const col = randColor < 0.4 ? c1 : randColor < 0.75 ? c2 : c3;
      particleColors[i * 3 + 0] = col.r;
      particleColors[i * 3 + 1] = col.g;
      particleColors[i * 3 + 2] = col.b;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.NormalBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 9. RETRO DRAFTING FLOOR MATRIX
    // -------------------------------------------------------------
    const gridHelper = new THREE.GridHelper(60, 60, 0xF47721, 0xE6D0AC);
    gridHelper.position.y = -6.5;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.45;
    scene.add(gridHelper);

    // Zone 3 Uplink Beacon
    const beaconGeo = new THREE.CylinderGeometry(0.04, 0.6, 6, 16, 1, true);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: 0xF47721,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
    });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(0, -6.5, 0);
    scene.add(beacon);

    // 10. RAYCASTING & INTERACTION
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;

      mouseVector.x = x;
      mouseVector.y = y;

      raycaster.setFromCamera(mouseVector, camera);
      const interactiveMeshes = [];
      projectShards.forEach((sg) => {
        interactiveMeshes.push(sg.children[0]);
      });

      const intersects = raycaster.intersectObjects(interactiveMeshes);
      if (intersects.length > 0) {
        const hitParent = intersects[0].object.parent;
        if (hoveredShardRef.current !== hitParent) {
          hoveredShardRef.current = hitParent;
          soundEngine.playHover();
          container.style.cursor = 'pointer';
        }
      } else {
        if (hoveredShardRef.current) {
          hoveredShardRef.current = null;
          container.style.cursor = 'default';
        }
      }
    };

    const handleClick = () => {
      if (hoveredShardRef.current && onSelectProjectRef.current) {
        soundEngine.playClick();
        onSelectProjectRef.current(hoveredShardRef.current.userData.id);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    // 11. RESIZE HANDLER
    const handleResize = () => {
      const newW = container.clientWidth || window.innerWidth;
      const newH = container.clientHeight || window.innerHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    };
    window.addEventListener('resize', handleResize);

    // 12. ANIMATION & RENDER LOOP
    const targetCameraPos = new THREE.Vector3();
    const targetLookAt = new THREE.Vector3();
    let currentLookAt = new THREE.Vector3(0, 0, 0);
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth mouse parallax interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Interpolate camera through 4 waypoints based on current scroll progress
      interpolateWaypoints(scrollProgressRef.current, targetCameraPos, targetLookAt);

      // Add mouse parallax offset to camera position
      const parallaxX = mouseRef.current.x * 0.4;
      const parallaxY = mouseRef.current.y * 0.3;

      camera.position.x += (targetCameraPos.x + parallaxX - camera.position.x) * 0.08;
      camera.position.y += (targetCameraPos.y + parallaxY - camera.position.y) * 0.08;
      camera.position.z += (targetCameraPos.z - camera.position.z) * 0.08;

      currentLookAt.lerp(targetLookAt, 0.08);
      camera.lookAt(currentLookAt);

      // Central Kinetic Reactor Motion
      outerIcosa.rotation.x = elapsed * 0.16;
      outerIcosa.rotation.y = elapsed * 0.24;
      const pulse = 1.0 + Math.sin(elapsed * 2.5) * 0.06;
      innerCore.scale.set(pulse, pulse, pulse);
      innerCore.rotation.y = -elapsed * 0.38;
      innerCore.rotation.z = elapsed * 0.22;

      ring1.rotation.z = elapsed * 0.28;
      ring2.rotation.x = elapsed * -0.32;
      ring3.rotation.y = elapsed * 0.24;

      // Floating Project Shards
      const currentActiveId = activeProjectIdRef.current;
      projectShards.forEach((shard) => {
        const u = shard.userData;
        const isHovered = hoveredShardRef.current === shard || currentActiveId === u.id;

        shard.position.y = u.baseY + Math.sin(elapsed * 1.5 + u.phase) * 0.12;

        shard.children[0].rotation.y = elapsed * (isHovered ? 1.6 : 0.6);
        shard.children[0].rotation.x = elapsed * 0.38;
        shard.children[1].rotation.y = -elapsed * 0.75;

        const targetScale = isHovered ? 1.35 : 1.0;
        shard.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

        if (isHovered) {
          u.crystalMat.emissiveIntensity = 1.4;
          u.cageMat.opacity = 0.8;
        } else {
          u.crystalMat.emissiveIntensity = 0.5;
          u.cageMat.opacity = 0.45;
        }
      });

      // Constellation Node Drift
      constellationNodes.forEach((node) => {
        const d = node.userData;
        node.position.y = d.basePos.y + Math.sin(elapsed * d.speed + d.phase) * 0.08;
        node.position.x = d.basePos.x + Math.cos(elapsed * (d.speed * 0.8) + d.phase) * 0.06;
      });
      constellationGroup.rotation.y = elapsed * 0.035;

      // Volumetric Particle Drift
      particles.rotation.y = elapsed * 0.018;
      particles.rotation.x = Math.sin(elapsed * 0.02) * 0.04;

      // Floor Grid Drift
      gridHelper.position.z = (elapsed * 0.6) % 2;

      renderer.render(scene, camera);
    };

    animate();

    // 13. CLEANUP
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);

      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      ringMat3.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      linesBufferGeo.dispose();
      linesMat.dispose();
      nodeGeo.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-auto z-0"
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    />
  );
}
