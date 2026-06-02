import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function createPetalGeometry(width: number, height: number, curvature: number) {
  const segsW = 15, segsH = 20;
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let j = 0; j <= segsH; j++) {
    const v = j / segsH;
    for (let i = 0; i <= segsW; i++) {
      const u = i / segsW;
      const shapeWidth = width * Math.sin(v * Math.PI);
      const x = (u - 0.5) * shapeWidth;
      const y = v * height;
      const z = Math.pow(Math.sin(v * Math.PI), 2) * curvature * (1 - Math.pow(2 * u - 1, 2));
      positions.push(x, y, z);
      normals.push(0, 0, 1);
      uvs.push(u, v);
    }
  }

  for (let j = 0; j < segsH; j++) {
    for (let i = 0; i < segsW; i++) {
      const a = j * (segsW + 1) + i;
      const b = a + 1;
      const c = a + segsW + 1;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

interface FloatingPetal {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  speed: number;
  rotSpeed: THREE.Vector3;
  phase: number;
}

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    composer: EffectComposer | null;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    tiltGroup: THREE.Group;
    animId: number;
    bloomState: { progress: number };
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0c, 0.02);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      isMobile ? 60 : 45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 1, 15);

    // Tilt group
    const tiltGroup = new THREE.Group();
    scene.add(tiltGroup);
    tiltGroup.add(camera);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // Post-processing
    let composer: EffectComposer | null = null;
    if (!isMobile) {
      const renderScene = new RenderPass(scene, camera);
      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.4,
        0.5,
        0.85
      );
      composer = new EffectComposer(renderer);
      composer.addPass(renderScene);
      composer.addPass(bloomPass);
    }

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI / 2 - 0.3;
    controls.maxPolarAngle = Math.PI / 2 + 0.3;
    controls.minAzimuthAngle = -0.3;
    controls.maxAzimuthAngle = 0.3;

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));

    const keyLight = new THREE.DirectionalLight(0xfff0dd, 1.0);
    keyLight.position.set(5, 10, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffd1dc, 0.4);
    rimLight.position.set(-5, 0, -5);
    scene.add(rimLight);

    const glowLight = new THREE.PointLight(0xffaa55, 0.8, 20);
    glowLight.position.set(0, 2, 2);
    scene.add(glowLight);

    // Rose group
    const rose = new THREE.Group();
    scene.add(rose);

    // Bud
    const budGeo = new THREE.SphereGeometry(0.8, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.6);
    const budMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.6,
      roughness: 0.4,
      side: THREE.DoubleSide,
    });
    const budMesh = new THREE.Mesh(budGeo, budMat);
    budMesh.rotation.x = Math.PI;
    budMesh.scale.set(1, 0.7, 1);
    budMesh.position.y = 0.5;

    const budGroup = new THREE.Group();
    budGroup.add(budMesh);
    rose.add(budGroup);

    // Bloom groups
    const bloomGroup = new THREE.Group();
    rose.add(bloomGroup);

    const layers = [
      { count: 5, width: 0.8, height: 1.2, curvature: 0.3, color: 0xffd1dc, yOffset: 0.2 },
      { count: 7, width: 1.0, height: 1.5, curvature: 0.4, color: 0xff69b4, yOffset: 0 },
      { count: 9, width: 1.2, height: 1.8, curvature: 0.5, color: 0xc71585, yOffset: -0.1 },
    ];

    layers.forEach((layer) => {
      for (let i = 0; i < layer.count; i++) {
        const geo = createPetalGeometry(layer.width, layer.height, layer.curvature);
        const mat = new THREE.MeshStandardMaterial({
          color: layer.color,
          metalness: 0.1,
          roughness: 0.6,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.95,
        });
        const petal = new THREE.Mesh(geo, mat);
        petal.rotation.z = -0.3;

        const angle = (i / layer.count) * Math.PI * 2;
        const pivot = new THREE.Group();
        pivot.position.set(
          Math.cos(angle) * 0.3,
          layer.yOffset,
          Math.sin(angle) * 0.3
        );
        pivot.rotation.y = angle;
        pivot.add(petal);
        bloomGroup.add(pivot);
      }
    });

    bloomGroup.visible = false;

    // Floating petals
    const floatingPetals: FloatingPetal[] = [];
    const floatingCount = isMobile ? 5 : 10;
    const sharedPetalGeo = createPetalGeometry(0.4, 0.6, 0.1);
    const sharedPetalMat = new THREE.MeshStandardMaterial({
      color: 0xff69b4,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
    });

    for (let i = 0; i < floatingCount; i++) {
      const mesh = new THREE.Mesh(sharedPetalGeo, sharedPetalMat);
      const basePos = new THREE.Vector3(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10 - 2
      );
      mesh.position.copy(basePos);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      scene.add(mesh);
      floatingPetals.push({
        mesh,
        basePos,
        speed: 0.005 + Math.random() * 0.015,
        rotSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01
        ),
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Shadow objects
    const shadows: { mesh: THREE.Mesh; speed: number }[] = [];
    const shadowPositions = [
      new THREE.Vector3(-3, -2, -4),
      new THREE.Vector3(4, 2, -5),
      new THREE.Vector3(-2, 3, -6),
      new THREE.Vector3(3, -3, -4),
    ];
    const shadowGeo = new THREE.CircleGeometry(1.2, 32, 0, Math.PI * 1.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x1a1a2e,
      opacity: 0.3,
      side: THREE.DoubleSide,
      transparent: true,
    });
    shadowPositions.forEach((pos) => {
      const mesh = new THREE.Mesh(shadowGeo, shadowMat);
      mesh.position.copy(pos);
      scene.add(mesh);
      shadows.push({ mesh, speed: 0.002 });
    });

    // Bloom state
    const bloomState = { progress: 0 };

    // Scroll-driven bloom
    const bloomTrigger = ScrollTrigger.create({
      trigger: ".hero-section",
      start: "top top",
      end: "+=200%",
      scrub: 1,
      pin: true,
      onUpdate: (self) => {
        bloomState.progress = self.progress;
      },
    });

    // Camera push
    const cameraTween = gsap.to(camera.position, {
      z: 5,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "+=200%",
        scrub: 1,
      },
    });

    // Mouse tilt
    let mouseX = 0, mouseY = 0;
    let targetRotX = 0, targetRotY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Resize
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (composer) composer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Animation loop
    let paused = false;
    let animId = 0;

    const visibilityTrigger = ScrollTrigger.create({
      trigger: ".hero-section",
      start: "top bottom",
      end: "bottom top",
      onLeave: () => { paused = true; },
      onEnterBack: () => { paused = false; },
    });

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (paused) return;

      const time = performance.now() * 0.001;
      const progress = bloomState.progress;

      // Bloom animation
      budGroup.visible = progress < 0.1;
      bloomGroup.visible = progress > 0;

      if (progress > 0) {
        bloomGroup.children.forEach((pivot, i) => {
          const layerIndex = Math.floor(i / 10);
          const delay = layerIndex * 0.1;
          const localProgress = Math.max(0, Math.min(1, (progress - delay) / (1 - delay)));
          const easeProgress = 1 - Math.pow(1 - localProgress, 3);
          const petal = pivot.children[0] as THREE.Mesh;
          if (petal) {
            petal.rotation.z = -0.3 + easeProgress * 1.2;
            petal.rotation.x = easeProgress * 0.5;
          }
        });
      }

      // Floating petals
      floatingPetals.forEach((fp) => {
        fp.mesh.position.y = fp.basePos.y + Math.sin(time + fp.phase) * 0.5;
        fp.mesh.rotation.x += fp.rotSpeed.x;
        fp.mesh.rotation.y += fp.rotSpeed.y;
        fp.mesh.rotation.z += fp.rotSpeed.z;
      });

      // Shadows
      shadows.forEach((s) => {
        s.mesh.rotation.z += s.speed;
      });

      // Mouse tilt
      targetRotY = mouseX * 0.2;
      targetRotX = mouseY * 0.1;
      tiltGroup.rotation.y += (targetRotY - tiltGroup.rotation.y) * 0.05;
      tiltGroup.rotation.x += (targetRotX - tiltGroup.rotation.x) * 0.05;

      controls.update();

      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    animId = requestAnimationFrame(animate);

    sceneRef.current = { renderer, composer, scene, camera, controls, tiltGroup, animId, bloomState };

    return () => {
      cancelAnimationFrame(animId);
      bloomTrigger.kill();
      visibilityTrigger.kill();
      cameraTween.scrollTrigger?.kill();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-canvas"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
      }}
    />
  );
}
