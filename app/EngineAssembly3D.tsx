"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type AnimatedPart = {
  group: THREE.Group;
  baseY: number;
  explode: number;
  spin: number;
};

const radialPosition = (mesh: THREE.Object3D, radius: number, angle: number, y: number) => {
  mesh.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
  mesh.rotation.y = -angle;
};

export default function EngineAssembly3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const compact = window.matchMedia("(max-width: 760px)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0.45, 0.05, 12.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !compact, powerPreference: "high-performance" });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 0.9 : 1.2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.045).texture;
    scene.environment = environment;

    const steel = new THREE.MeshPhysicalMaterial({ color: 0x858a82, metalness: 1, roughness: 0.2, clearcoat: 0.48, clearcoatRoughness: 0.18 });
    const brightSteel = new THREE.MeshPhysicalMaterial({ color: 0xc4c8be, metalness: 1, roughness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.12 });
    const darkSteel = new THREE.MeshPhysicalMaterial({ color: 0x242724, metalness: 0.96, roughness: 0.28, clearcoat: 0.28 });
    const blackSteel = new THREE.MeshStandardMaterial({ color: 0x090b0a, metalness: 0.92, roughness: 0.34 });
    const limeMetal = new THREE.MeshPhysicalMaterial({ color: 0xbce72f, emissive: 0x91d600, emissiveIntensity: 1.45, metalness: 0.62, roughness: 0.18 });
    const limeGlass = new THREE.MeshStandardMaterial({
      color: 0xcaff36,
      emissive: 0x9dff00,
      emissiveIntensity: 2.4,
      metalness: 0.18,
      roughness: 0.16,
      transparent: true,
      opacity: 0.72,
    });

    const assembly = new THREE.Group();
    assembly.rotation.set(-0.04, -0.32, 0.015);
    scene.add(assembly);

    const parts: AnimatedPart[] = [];
    const addPart = (group: THREE.Group, baseY: number, explode: number, spin: number) => {
      group.position.y = baseY;
      assembly.add(group);
      parts.push({ group, baseY, explode, spin });
      return group;
    };
    const disc = (radius: number, height: number, material: THREE.Material, segments = compact ? 36 : 56) =>
      new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, segments), material);
    const torus = (radius: number, tube: number, material: THREE.Material) => {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, compact ? 10 : 14, compact ? 40 : 64), material);
      mesh.rotation.x = Math.PI / 2;
      return mesh;
    };
    const addBolts = (group: THREE.Group, radius: number, y: number, count = 10, scale = 1) => {
      const geometry = new THREE.CylinderGeometry(0.055 * scale, 0.055 * scale, 0.22 * scale, 12);
      for (let index = 0; index < count; index += 1) {
        const angle = (index / count) * Math.PI * 2;
        const bolt = new THREE.Mesh(geometry, brightSteel);
        radialPosition(bolt, radius, angle, y);
        group.add(bolt);
      }
    };
    const addBearing = (group: THREE.Group, radius: number, y = 0, count = 16) => {
      const outer = torus(radius, 0.13, darkSteel);
      const inner = torus(radius - 0.34, 0.11, brightSteel);
      outer.position.y = y;
      inner.position.y = y;
      group.add(outer, inner);
      const ballGeometry = new THREE.SphereGeometry(0.105, compact ? 10 : 14, compact ? 7 : 10);
      for (let index = 0; index < count; index += 1) {
        const angle = (index / count) * Math.PI * 2;
        const ball = new THREE.Mesh(ballGeometry, brightSteel);
        radialPosition(ball, radius - 0.17, angle, y);
        group.add(ball);
      }
    };

    const crown = addPart(new THREE.Group(), 3.55, 1.12, 0.5);
    crown.add(disc(1.38, 0.22, darkSteel), disc(1.18, 0.12, brightSteel));
    const crownRing = torus(1.1, 0.115, steel);
    crownRing.position.y = -0.13;
    crown.add(crownRing);
    addBolts(crown, 1.1, 0.18, 10, 1.05);
    const crownHub = disc(0.33, 0.48, blackSteel);
    crownHub.position.y = -0.2;
    crown.add(crownHub);

    const turbine = addPart(new THREE.Group(), 2.54, 0.68, -1.05);
    turbine.add(disc(1.28, 0.18, darkSteel));
    const turbineHub = disc(0.42, 0.43, brightSteel);
    turbine.add(turbineHub);
    const bladeGeometry = new THREE.BoxGeometry(0.58, 0.12, 0.25);
    for (let index = 0; index < 18; index += 1) {
      const angle = (index / 18) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeometry, index % 2 ? steel : brightSteel);
      radialPosition(blade, 0.82, angle, 0);
      blade.rotation.y = -angle - 0.38;
      blade.rotation.z = 0.14;
      turbine.add(blade);
    }
    const turbineLip = torus(1.25, 0.09, brightSteel);
    turbine.add(turbineLip);

    const upperBearing = addPart(new THREE.Group(), 1.45, 0.36, 0.85);
    addBearing(upperBearing, 1.02, 0, 18);
    const upperShaft = disc(0.29, 0.74, brightSteel);
    upperBearing.add(upperShaft);

    const drum = addPart(new THREE.Group(), 0.47, 0.1, -0.62);
    const drumBody = disc(1.2, 0.55, darkSteel);
    const drumTop = torus(1.05, 0.12, steel);
    const drumBottom = torus(1.04, 0.115, brightSteel);
    drumTop.position.y = 0.29;
    drumBottom.position.y = -0.29;
    drum.add(drumBody, drumTop, drumBottom);
    addBearing(drum, 0.87, -0.31, 16);
    addBolts(drum, 1.02, 0.32, 12, 0.85);

    const energyCore = addPart(new THREE.Group(), -0.57, -0.06, 0.3);
    const coreCylinder = disc(0.38, 1.02, limeGlass);
    energyCore.add(coreCylinder);
    [-0.48, 0, 0.48].forEach((y, index) => {
      const ring = torus(0.67 + index * 0.07, 0.025, limeMetal);
      ring.position.y = y;
      energyCore.add(ring);
    });
    const coreShaft = disc(0.18, 1.46, brightSteel);
    energyCore.add(coreShaft);

    const lowerBearing = addPart(new THREE.Group(), -1.55, -0.35, -0.85);
    addBearing(lowerBearing, 0.92, 0, 16);
    const lowerFlange = disc(1.08, 0.22, steel);
    lowerFlange.position.y = -0.2;
    lowerBearing.add(lowerFlange);

    const gear = addPart(new THREE.Group(), -2.48, -0.7, 1.2);
    const gearBody = disc(0.79, 0.38, darkSteel);
    gear.add(gearBody);
    const toothGeometry = new THREE.BoxGeometry(0.25, 0.42, 0.2);
    for (let index = 0; index < 20; index += 1) {
      const angle = (index / 20) * Math.PI * 2;
      const tooth = new THREE.Mesh(toothGeometry, steel);
      radialPosition(tooth, 0.81, angle, 0);
      tooth.rotation.y = -angle;
      gear.add(tooth);
    }
    const gearShaft = disc(0.25, 0.9, brightSteel);
    gear.add(gearShaft);

    const base = addPart(new THREE.Group(), -3.45, -1.08, -0.48);
    const baseDrum = disc(1.32, 0.55, darkSteel);
    const baseRingA = torus(1.14, 0.12, steel);
    const baseRingB = torus(1.03, 0.1, brightSteel);
    baseRingA.position.y = 0.3;
    baseRingB.position.y = -0.31;
    base.add(baseDrum, baseRingA, baseRingB);
    addBolts(base, 1.1, 0.35, 10, 0.95);
    const foot = disc(0.64, 0.22, blackSteel);
    foot.position.y = -0.47;
    base.add(foot);

    const continuousShaft = disc(0.135, 7.55, brightSteel);
    continuousShaft.position.y = 0.05;
    assembly.add(continuousShaft);

    const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0xc8ff32, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending });
    [2.05, 0.88, -0.72, -2.05].forEach((y, index) => {
      const ring = torus(1.46 + index * 0.08, 0.012, orbitMaterial);
      ring.position.y = y;
      ring.rotation.z = index % 2 ? 0.08 : -0.08;
      assembly.add(ring);
    });

    const hemi = new THREE.HemisphereLight(0xdde8ff, 0x080a07, 1.7);
    scene.add(hemi);
    const key = new THREE.SpotLight(0xe8f2ff, 46, 24, 0.5, 0.7, 1.4);
    key.position.set(-4.5, 5.8, 7.5);
    key.target.position.set(0, 0.3, 0);
    scene.add(key, key.target);
    const rim = new THREE.SpotLight(0xffa448, 30, 20, 0.58, 0.9, 1.5);
    rim.position.set(4.2, -1.8, 4.2);
    rim.target.position.set(0, -0.3, 0);
    scene.add(rim, rim.target);
    const coreLight = new THREE.PointLight(0xc6ff2e, 16, 7, 1.5);
    coreLight.position.set(0, -0.55, 1.1);
    scene.add(coreLight);

    const pointer = { x: 0, y: 0 };
    const targetPointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      targetPointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!compact) window.addEventListener("pointermove", onPointerMove, { passive: true });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let frame = 0;
    let visible = true;
    let heroProgress = 0;
    let lastRenderedAt = 0;
    const frameInterval = compact ? 1000 / 30 : 1000 / 45;
    const updateHeroProgress = () => {
      heroProgress = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hero-scroll")) || 0;
    };
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { rootMargin: "120px" });
    intersectionObserver.observe(mount);
    window.addEventListener("scroll", updateHeroProgress, { passive: true });
    updateHeroProgress();
    const resize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const render = (now = 0) => {
      frame = window.requestAnimationFrame(render);
      if (!visible || document.hidden || now - lastRenderedAt < frameInterval) return;
      lastRenderedAt = now;
      const time = clock.getElapsedTime();
      const progress = THREE.MathUtils.smoothstep(heroProgress, 0, 1);
      pointer.x += (targetPointer.x - pointer.x) * 0.035;
      pointer.y += (targetPointer.y - pointer.y) * 0.035;

      parts.forEach((part, index) => {
        part.group.position.y = part.baseY + part.explode * progress;
        part.group.rotation.y = progress * part.spin + (reducedMotion ? 0 : time * (index % 2 ? -0.055 : 0.07));
      });
      assembly.rotation.x = -0.04 + pointer.y * 0.055;
      assembly.rotation.y = -0.32 + pointer.x * 0.2 + progress * 0.12;
      assembly.rotation.z = 0.015 + progress * 0.025;
      assembly.scale.setScalar(0.98 + progress * 0.04);
      camera.position.z = 12.4 - progress * 0.58;
      camera.position.x = 0.45 + pointer.x * 0.1;
      camera.lookAt(0, 0, 0);
      coreLight.intensity = 15 + Math.sin(time * 2.2) * (reducedMotion ? 0 : 2.4);
      renderer.render(scene, camera);
    };
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      if (!compact) window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", updateHeroProgress);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose();
      });
      [steel, brightSteel, darkSteel, blackSteel, limeMetal, limeGlass, orbitMaterial].forEach((material) => material.dispose());
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="assembly-webgl" aria-hidden="true" />;
}
