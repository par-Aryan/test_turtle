import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import styles from "./ScrollRevealAnimation.module.css";

export default function ScrollRevealAnimation() {
  const wrapperRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    if (!canvasRef.current || !wrapperRef.current || !imageRef.current) return;

    const initAnimation = async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      // --- PHASE 1: IMAGE ZOOM OUT ---
      gsap
        .timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: true,
          },
        })
        .to(imageRef.current, {
          scale: 2,
          z: 350,
          transformOrigin: "center center",
          ease: "power1.inOut",
        })
        .to(imageRef.current, {
          opacity: 0,
          duration: 0.3,
        });

      // --- PHASE 2: THREE.JS GALAXY TO ABYSS ---
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.01,
        5000
      );
      const renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        antialias: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.setPixelRatio(window.devicePixelRatio);

      // Galaxy (Spiral)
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

      // Earth & Clouds
      const earthGroup = new THREE.Group();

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

      // Marine Snow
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

      // Lighting
      const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
      sunLight.position.set(10, 5, 10);
      scene.add(sunLight);
      scene.add(new THREE.AmbientLight(0x404040, 0.5));

      camera.position.set(0, 150, 200);
      camera.lookAt(0, 0, 0);

      // Galaxy scroll animation starts AFTER image zoom
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      tl.to(camera.position, { x: 42, y: 1, z: 50, duration: 5 })
        .to("#t1", { opacity: 1, duration: 1 }, 0)
        .to("#t1", { opacity: 0, duration: 1 }, 2)
        .to("#t2", { opacity: 1, duration: 1 }, 3)
        .to("#t2", { opacity: 0, duration: 1 }, 5);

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

      tl.to(camera.position, { x: 40, y: -0.2, z: 41, duration: 3 })
        .to("#bg", { filter: "blur(8px)", duration: 0.5 }, "-=2")
        .to("#bg", { filter: "blur(0px)", duration: 1 })
        .to("#water-tint", { opacity: 0.6, duration: 1 }, "-=2")
        .to(marineSnowMat, { opacity: 0.8, duration: 1 }, "-=1")
        .to("#t3", { opacity: 0, duration: 0.5 }, "-=2")
        .to("#t4", { opacity: 1, duration: 1 });

      tl.to(camera.position, { y: -2, duration: 4 });

      scene.fog = new THREE.FogExp2(0x000000, 0.0001);

      let animationFrameId: any;
      function animate() {
        animationFrameId = requestAnimationFrame(animate);
        galaxy.rotation.y += 0.0001;
        earth.rotation.y += 0.001;
        clouds.rotation.y += 0.0012;
        marineSnow.position.y += 0.001;
        if (marineSnow.position.y > 1) marineSnow.position.y = 0;
        renderer.render(scene, camera);
      }

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight, false);
      };

      window.addEventListener("resize", handleResize);
      animate();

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
    <Suspense fallback={<div>Loading...</div>}>
      <div className={styles.mainContainer}>
        <canvas ref={canvasRef} id="bg" className={styles.canvas}></canvas>

        <div className={styles.contentOverlay}>
          {/* Image zoom section */}
          <div ref={wrapperRef} className={styles.wrapper}>
            <div className={styles.imageContainer}>
              <img
                ref={imageRef}
                src="https://assets-global.website-files.com/63ec206c5542613e2e5aa784/643312a6bc4ac122fc4e3afa_main%20home.webp"
                alt="Scroll reveal"
              />
            </div>
          </div>

          {/* Galaxy to Abyss section */}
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

          <div ref={containerRef} className={styles.scrollContainer}></div>
        </div>
      </div>
    </Suspense>
  );
}

// import { Suspense, useEffect, useRef, useState } from "react";
// import * as THREE from "three";
// import styles from "./ScrollRevealAnimationThree.module.css";

// export default function ScrollRevealAnimationThree() {
//   const wrapperRef = useRef(null);
//   const imageRef = useRef(null);
//   const heroRef = useRef(null);
//   const sketchRef = useRef(null);
//   const [isClient, setIsClient] = useState(false);

//   // Particle system refs
//   const sceneRef = useRef(null);
//   const cameraRef = useRef(null);
//   const rendererRef = useRef(null);
//   const particlesRef = useRef(null);
//   const animationIdRef = useRef(null);

//   useEffect(() => {
//     setIsClient(true);
//   }, []);

//   // Initialize Three.js particle system
//   useEffect(() => {
//     if (!isClient || !sketchRef.current) return;

//     const container = sketchRef.current;

//     // Scene setup
//     const scene = new THREE.Scene();
//     sceneRef.current = scene;

//     // Camera setup
//     const camera = new THREE.PerspectiveCamera(
//       60,
//       window.innerWidth / window.innerHeight,
//       0.1,
//       10000
//     );
//     camera.position.z = 1000;
//     cameraRef.current = camera;

//     // Renderer setup
//     const renderer = new THREE.WebGLRenderer({
//       antialias: true,
//       alpha: true,
//     });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//     container.appendChild(renderer.domElement);
//     rendererRef.current = renderer;

//     // Particle system
//     const vertexShader = `
//       uniform float iTime;
//       uniform float iVelocity;
//       attribute vec2 aSeed;
//       attribute float aSize;
//       varying float vRandColor;

//       highp float random(vec2 co) {
//         highp float a = 12.9898;
//         highp float b = 78.233;
//         highp float c = 43758.5453;
//         highp float dt = dot(co.xy, vec2(a, b));
//         highp float sn = mod(dt, 3.14);
//         return fract(sin(sn) * c);
//       }

//       void main() {
//         vec3 p = position;
//         float t = iTime * 1000.0;
//         float v = iVelocity;
//         float s = v * t;
//         p.z = mod(p.z + s, 2000.0);

//         vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
//         gl_Position = projectionMatrix * mvPosition;

//         float pSize = aSize * (200.0 / -mvPosition.z);
//         gl_PointSize = pSize;

//         vRandColor = random(aSeed);
//       }
//     `;

//     const fragmentShader = `
//       uniform vec3 iColor1;
//       uniform vec3 iColor2;
//       varying float vRandColor;

//       float circle(vec2 st, float r) {
//         vec2 dist = st - vec2(0.5);
//         return 1.0 - smoothstep(r - (r * 1.15), r, dot(dist, dist) * 4.0);
//       }

//       void main() {
//         vec2 p = gl_PointCoord - 0.5 + 0.5;

//         vec3 color = iColor1;
//         if (vRandColor > 0.0 && vRandColor < 0.5) {
//           color = iColor2;
//         }

//         float shape = circle(p, 1.0);
//         vec3 col = color * shape;

//         gl_FragColor = vec4(col, shape);
//       }
//     `;

//     const count = 10000;
//     const geometry = new THREE.BufferGeometry();

//     // Positions
//     const positions = new Float32Array(count * 3);
//     for (let i = 0; i < count; i++) {
//       const theta = Math.random() * Math.PI * 2;
//       const r = Math.random() * 40 + 10;
//       positions[i * 3] = r * Math.cos(theta);
//       positions[i * 3 + 1] = r * Math.sin(theta);
//       positions[i * 3 + 2] = Math.random() * 2000;
//     }
//     geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

//     // Seeds
//     const seeds = new Float32Array(count * 2);
//     for (let i = 0; i < count * 2; i++) {
//       seeds[i] = Math.random();
//     }
//     geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 2));

//     // Sizes
//     const sizes = new Float32Array(count);
//     for (let i = 0; i < count; i++) {
//       sizes[i] = 3 + Math.random();
//     }
//     geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

//     const material = new THREE.ShaderMaterial({
//       vertexShader,
//       fragmentShader,
//       transparent: true,
//       depthWrite: false,
//       blending: THREE.AdditiveBlending,
//       uniforms: {
//         iTime: { value: 0 },
//         iColor1: { value: new THREE.Color("#2155CD") },
//         iColor2: { value: new THREE.Color("#FF4949") },
//         iVelocity: { value: 0.01 },
//       },
//     });

//     const points = new THREE.Points(geometry, material);
//     scene.add(points);
//     particlesRef.current = points;

//     // Animation
//     let startTime = Date.now();
//     const animate = () => {
//       const elapsedTime = (Date.now() - startTime) / 1000;
//       material.uniforms.iTime.value = elapsedTime;

//       renderer.render(scene, camera);
//       animationIdRef.current = requestAnimationFrame(animate);
//     };
//     animate();

//     // Handle resize
//     const handleResize = () => {
//       camera.aspect = window.innerWidth / window.innerHeight;
//       camera.updateProjectionMatrix();
//       renderer.setSize(window.innerWidth, window.innerHeight);
//     };
//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       geometry.dispose();
//       material.dispose();
//       renderer.dispose();
//       if (container.contains(renderer.domElement)) {
//         container.removeChild(renderer.domElement);
//       }
//     };
//   }, [isClient]);

//   // GSAP scroll animation
//   useEffect(() => {
//     if (!isClient) return;

//     import("gsap").then((gsapModule) => {
//       import("gsap/ScrollTrigger").then((ScrollTriggerModule) => {
//         const gsap = gsapModule.default;
//         const ScrollTrigger = ScrollTriggerModule.ScrollTrigger;

//         gsap.registerPlugin(ScrollTrigger);

//         const ctx = gsap.context(() => {
//           if (wrapperRef.current && imageRef.current && sketchRef.current) {
//             gsap
//               .timeline({
//                 scrollTrigger: {
//                   trigger: wrapperRef.current,
//                   start: "top top",
//                   end: "+=150%",
//                   pin: true,
//                   scrub: true,
//                 },
//               })
//               .to(imageRef.current, {
//                 scale: 2,
//                 z: 350,
//                 transformOrigin: "center center",
//                 ease: "power1.inOut",
//               })
//               .to(
//                 sketchRef.current,
//                 {
//                   scale: 1.1,
//                   transformOrigin: "center center",
//                   ease: "power1.inOut",
//                 },
//                 "<"
//               );
//           }
//         });

//         return () => {
//           ctx.revert();
//         };
//       });
//     });
//   }, [isClient]);

//   return (
//     <Suspense fallback={<div className={styles.loading}>Loading...</div>}>
//       {/* Scroll Content */}
//       <div className={styles.wrapper} ref={wrapperRef}>
//         <div className={styles.content}>
//           {/* <section
//             className={`${styles.section} ${styles.hero}`}
//             ref={heroRef}
//           /> */}
//           <div
//             ref={sketchRef}
//             className={`${styles.section} ${styles.hero} ${styles.sketch}`}
//           />
//         </div>

//         <div className={styles.imageContainer}>
//           <img
//             ref={imageRef}
//             src="https://assets-global.website-files.com/63ec206c5542613e2e5aa784/643312a6bc4ac122fc4e3afa_main%20home.webp"
//             alt="Scroll reveal animation"
//           />
//         </div>
//       </div>
//       {/* Particle Background */}
//       {/* <div ref={sketchRef} className={styles.sketch} /> */}
//     </Suspense>
//   );
// }
