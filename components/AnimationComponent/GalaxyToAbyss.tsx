import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import styles from "./GalaxyToAbyss.module.css";

export default function GalaxyToAbyss() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    if (!canvasRef.current) return;

    // Dynamic imports for GSAP
    const initAnimation = async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      // --- 1. CORE SETUP ---
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.01,
        5000
      );
      const renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current!,
        antialias: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);

      // --- 2. GALAXY (SPIRAL) ---
      const starsGeometry = new THREE.BufferGeometry();
      const starsCount = 25000;
      const starPositions = new Float32Array(starsCount * 3);
      const starColors = new Float32Array(starsCount * 3);

      for (let i = 0; i < starsCount; i++) {
        const i3 = i * 3;
        const radius = Math.random() * 200;
        const spinAngle = radius * 0.15;
        const branchAngle = ((i % 3) / 3) * Math.PI * 2;

        starPositions[i3] =
          Math.cos(branchAngle + spinAngle) * radius +
          (Math.random() - 0.5) * 10;
        starPositions[i3 + 1] = (Math.random() - 0.5) * 5;
        starPositions[i3 + 2] =
          Math.sin(branchAngle + spinAngle) * radius +
          (Math.random() - 0.5) * 10;

        const color = new THREE.Color(radius > 50 ? 0x44aaff : 0xffccaa);
        starColors[i3] = color.r;
        starColors[i3 + 1] = color.g;
        starColors[i3 + 2] = color.b;
      }
      starsGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(starPositions, 3)
      );
      starsGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(starColors, 3)
      );
      const starsMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        blending: THREE.AdditiveBlending,
      });
      const galaxy = new THREE.Points(starsGeometry, starsMaterial);
      scene.add(galaxy);

      // --- 3. EARTH & CLOUDS ---
      const earthGroup = new THREE.Group();

      // Earth Surface
      const earthGeo = new THREE.SphereGeometry(2, 64, 64);
      const earthMat = new THREE.MeshStandardMaterial({
        map: new THREE.TextureLoader().load(
          "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
        ),
        bumpMap: new THREE.TextureLoader().load(
          "https://threejs.org/examples/textures/planets/earth_normal_2048.jpg"
        ),
        bumpScale: 0.05,
      });
      const earth = new THREE.Mesh(earthGeo, earthMat);
      earthGroup.add(earth);

      // Clouds
      const cloudGeo = new THREE.SphereGeometry(2.03, 64, 64);
      const cloudMat = new THREE.MeshStandardMaterial({
        map: new THREE.TextureLoader().load(
          "https://threejs.org/examples/textures/planets/earth_clouds_2048.png"
        ),
        transparent: true,
        opacity: 0.4,
      });
      const clouds = new THREE.Mesh(cloudGeo, cloudMat);
      earthGroup.add(clouds);

      earthGroup.position.set(40, -5, 40);
      scene.add(earthGroup);

      // Underwater Particles (Marine Snow)
      const marineSnowGeo = new THREE.BufferGeometry();
      const marineSnowCount = 2000;
      const snowPos = new Float32Array(marineSnowCount * 3);
      for (let i = 0; i < marineSnowCount * 3; i++)
        snowPos[i] = (Math.random() - 0.5) * 10;
      marineSnowGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(snowPos, 3)
      );
      const marineSnowMat = new THREE.PointsMaterial({
        size: 0.02,
        color: 0xffffff,
        transparent: true,
        opacity: 0,
      });
      const marineSnow = new THREE.Points(marineSnowGeo, marineSnowMat);
      earthGroup.add(marineSnow);

      // --- 4. LIGHTING ---
      const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
      sunLight.position.set(10, 5, 10);
      scene.add(sunLight);
      scene.add(new THREE.AmbientLight(0x404040, 0.5));

      // --- 5. THE SCROLL JOURNEY ---
      camera.position.set(0, 150, 200);
      camera.lookAt(0, 0, 0);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      // 1. Zoom from Galaxy to Earth location
      tl.to(camera.position, { x: 42, y: 1, z: 50, duration: 5 })
        .to("#t1", { opacity: 1, duration: 1 }, 0)
        .to("#t1", { opacity: 0, duration: 1 }, 2)
        .to("#t2", { opacity: 1, duration: 1 }, 3)
        .to("#t2", { opacity: 0, duration: 1 }, 5);

      // 2. High-speed approach to Atmosphere
      tl.to(camera.position, { x: 40.5, y: 0.8, z: 42.5, duration: 4 })
        .to(
          camera,
          {
            fov: 30,
            onUpdate: () => camera.updateProjectionMatrix(),
            duration: 4,
          },
          "-=4"
        )
        .to("#t3", { opacity: 1, duration: 1 }, 6);

      // 3. THE SPLASH: Dive into the Ocean
      tl.to(camera.position, { x: 40, y: -0.2, z: 41, duration: 3 })
        .to("#bg", { filter: "blur(8px)", duration: 0.5 }, "-=2")
        .to("#bg", { filter: "blur(0px)", duration: 1 })
        .to("#water-tint", { opacity: 0.6, duration: 1 }, "-=2")
        .to(
          scene.fog as any,
          { color: 0x001a1a, density: 0.8, duration: 1 },
          "-=1"
        )
        .to(marineSnowMat, { opacity: 0.8, duration: 1 }, "-=1")
        .to("#t3", { opacity: 0, duration: 0.5 }, "-=2")
        .to("#t4", { opacity: 1, duration: 1 });

      // Final Deep Descent
      tl.to(camera.position, { y: -2, duration: 4 });

      // --- 6. RENDER LOOP ---
      scene.fog = new THREE.FogExp2(0x000000, 0.0001);

      let animationFrameId: number;
      function animate() {
        animationFrameId = requestAnimationFrame(animate);

        // Constant subtle motions
        galaxy.rotation.y += 0.0001;
        earth.rotation.y += 0.001;
        clouds.rotation.y += 0.0012;

        // Marine snow drift
        marineSnow.position.y += 0.001;
        if (marineSnow.position.y > 1) marineSnow.position.y = 0;

        renderer.render(scene, camera);
      }

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("resize", handleResize);
      animate();

      // Cleanup
      return () => {
        window.removeEventListener("resize", handleResize);
        cancelAnimationFrame(animationFrameId);
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        renderer.dispose();
        starsGeometry.dispose();
        starsMaterial.dispose();
        earthGeo.dispose();
        earthMat.dispose();
        cloudGeo.dispose();
        cloudMat.dispose();
        marineSnowGeo.dispose();
        marineSnowMat.dispose();
      };
    };

    initAnimation();
  }, [isClient]);

  return (
    <>
      <Suspense fallback={<div>Loading Marquee...</div>}>
        <div id="water-tint" className={styles.waterTint}></div>

        <div className={styles.overlay}>
          <div className={styles.sectionText} id="t1">
            The Milky Way
          </div>
          <div className={styles.sectionText} id="t2">
            Approaching Earth
          </div>
          <div className={styles.sectionText} id="t3">
            Entering Atmosphere
          </div>
          <div className={styles.sectionText} id="t4">
            The Deep Abyss
          </div>
        </div>

        <div ref={containerRef} className={styles.scrollContainer}>
          <canvas ref={canvasRef} id="bg" className={styles.canvas}></canvas>
        </div>
      </Suspense>
    </>
  );
}
