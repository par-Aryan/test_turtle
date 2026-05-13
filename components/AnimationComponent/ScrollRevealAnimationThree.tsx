import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Earth } from "./Earth.js";
import { createOceanEffect } from "./Utils.js";
import styles from "./ScrollRevealAnimationThree.module.css";
import GalaxyComponent from "./GalaxySimulation/GalaxySimulation";

export default function ScrollRevealAnimationThree() {
  const wrapperRef = useRef(null);
  const imageRef = useRef(null);
  const heroRef = useRef(null);
  const sketchRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  // Three.js refs
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const particlesRef = useRef(null);
  const earthRef = useRef(null);
  const oceanRef = useRef(null);
  const animationIdRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Initialize Three.js scene with Earth - DISABLED since using GalaxyComponent
  useEffect(() => {
    if (!isClient) return;
    // Disabled to prevent conflicts with GalaxyComponent
    return;

    // const container = sketchRef.current;

    // // Scene setup
    // const scene = new THREE.Scene();
    // scene.fog = new THREE.Fog(0x000000, 1000, 10000);
    // sceneRef.current = scene;

    // // Camera setup - positioned for Earth view
    // const camera = new THREE.PerspectiveCamera(
    //   45,
    //   window.innerWidth / window.innerHeight,
    //   0.1,
    //   50000
    // );
    // camera.position.set(0, 0, 8000);
    // cameraRef.current = camera;

    // // Renderer setup
    // const renderer = new THREE.WebGLRenderer({
    //   antialias: true,
    //   alpha: true,
    // });
    // renderer.setSize(window.innerWidth, window.innerHeight);
    // renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    // renderer.shadowMap.enabled = true;
    // renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // container.appendChild(renderer.domElement);
    // rendererRef.current = renderer;

    // // Lighting setup
    // const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    // scene.add(ambientLight);

    // const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    // directionalLight.position.set(5000, 3000, 5000);
    // directionalLight.castShadow = true;
    // directionalLight.shadow.mapSize.width = 2048;
    // directionalLight.shadow.mapSize.height = 2048;
    // scene.add(directionalLight);

    // // Create Earth
    // const earth = new Earth(1500, () => {
    //   console.log("Earth texture loaded");
    // });
    // earth.addToScene(scene);
    // earthRef.current = earth;

    // // Ocean effect commented out - it may interfere with Earth texture
    // // const ocean = createOceanEffect(1500);
    // // scene.add(ocean.mesh);
    // // oceanRef.current = ocean;

    // // Particle system (now as stars in space)
    // const vertexShader = `
    //   uniform float iTime;
    //   uniform float iVelocity;
    //   attribute vec2 aSeed;
    //   attribute float aSize;
    //   varying float vRandColor;

    //   highp float random(vec2 co) {
    //     highp float a = 12.9898;
    //     highp float b = 78.233;
    //     highp float c = 43758.5453;
    //     highp float dt = dot(co.xy, vec2(a, b));
    //     highp float sn = mod(dt, 3.14);
    //     return fract(sin(sn) * c);
    //   }

    //   void main() {
    //     vec3 p = position;
    //     float t = iTime * 1000.0;
    //     float v = iVelocity;
    //     float s = v * t;
    //     p.z = mod(p.z + s, 20000.0) - 10000.0;

    //     vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    //     gl_Position = projectionMatrix * mvPosition;

    //     float pSize = aSize * (800.0 / max(1.0, -mvPosition.z));
    //     gl_PointSize = max(1.0, pSize);

    //     vRandColor = random(aSeed);
    //   }
    // `;

    // const fragmentShader = `
    //   uniform vec3 iColor1;
    //   uniform vec3 iColor2;
    //   varying float vRandColor;

    //   float circle(vec2 st, float r) {
    //     vec2 dist = st - vec2(0.5);
    //     return 1.0 - smoothstep(r - (r * 1.15), r, dot(dist, dist) * 4.0);
    //   }

    //   void main() {
    //     vec2 p = gl_PointCoord - 0.5 + 0.5;

    //     vec3 color = iColor1;
    //     if (vRandColor > 0.0 && vRandColor < 0.3) {
    //       color = iColor2;
    //     } else if (vRandColor > 0.3 && vRandColor < 0.6) {
    //       color = vec3(1.0, 1.0, 1.0);
    //     }

    //     float shape = circle(p, 1.0);
    //     vec3 col = color * shape;

    //     gl_FragColor = vec4(col, shape);
    //   }
    // `;

    // const count = 15000;
    // const geometry = new THREE.BufferGeometry();

    // // Positions - spread stars around in a large sphere
    // const positions = new Float32Array(count * 3);
    // for (let i = 0; i < count; i++) {
    //   const theta = Math.random() * Math.PI * 2;
    //   const phi = Math.random() * Math.PI;
    //   const r = 5000 + Math.random() * 15000;

    //   positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    //   positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    //   positions[i * 3 + 2] = r * Math.cos(phi);
    // }
    // geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // // Seeds
    // const seeds = new Float32Array(count * 2);
    // for (let i = 0; i < count * 2; i++) {
    //   seeds[i] = Math.random();
    // }
    // geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 2));

    // // Sizes
    // const sizes = new Float32Array(count);
    // for (let i = 0; i < count; i++) {
    //   sizes[i] = 1 + Math.random() * 3;
    // }
    // geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    // const material = new THREE.ShaderMaterial({
    //   vertexShader,
    //   fragmentShader,
    //   transparent: true,
    //   depthWrite: false,
    //   blending: THREE.AdditiveBlending,
    //   uniforms: {
    //     iTime: { value: 0 },
    //     iColor1: { value: new THREE.Color("#ffffff") },
    //     iColor2: { value: new THREE.Color("#4A90E2") },
    //     iVelocity: { value: 0.001 },
    //   },
    // });

    // const points = new THREE.Points(geometry, material);
    // scene.add(points);
    // particlesRef.current = points;

    // // Animation loop
    // let startTime = Date.now();
    // let lastTime = startTime;

    // const animate = () => {
    //   const currentTime = Date.now();
    //   const elapsedTime = (currentTime - startTime) / 1000;
    //   const deltaTime = (currentTime - lastTime) / 1000;
    //   lastTime = currentTime;

    //   // Update particles
    //   if (particlesRef.current) {
    //     particlesRef.current.material.uniforms.iTime.value = elapsedTime;
    //   }

    //   // Update Earth with deltaTime for smooth rotation
    //   if (earthRef.current) {
    //     earthRef.current.update(scrollProgressRef.current, deltaTime);
    //   }

    //   // Ocean effect temporarily disabled
    //   // if (oceanRef.current) {
    //   //   oceanRef.current.update(elapsedTime * 0.1);
    //   // }

    //   // Update camera based on scroll
    //   if (cameraRef.current) {
    //     const progress = scrollProgressRef.current;
    //     // Zoom in as user scrolls
    //     const targetZ = 8000 - progress * 6500; // Zoom from 8000 to 1500
    //     cameraRef.current.position.z = THREE.MathUtils.lerp(
    //       cameraRef.current.position.z,
    //       targetZ,
    //       0.02
    //     );

    //     // Add slight rotation based on scroll
    //     cameraRef.current.position.x = Math.sin(progress * Math.PI) * 500;
    //     cameraRef.current.position.y = Math.cos(progress * Math.PI * 0.5) * 300;
    //     cameraRef.current.lookAt(0, 0, 0);
    //   }

    //   renderer.render(scene, camera);
    //   animationIdRef.current = requestAnimationFrame(animate);
    // };
    // animate();

    // // Handle resize
    // const handleResize = () => {
    //   camera.aspect = window.innerWidth / window.innerHeight;
    //   camera.updateProjectionMatrix();
    //   renderer.setSize(window.innerWidth, window.innerHeight);
    // };
    // window.addEventListener("resize", handleResize);

    // return () => {
    //   window.removeEventListener("resize", handleResize);
    //   if (animationIdRef.current) {
    //     cancelAnimationFrame(animationIdRef.current);
    //   }

    //   // Cleanup Three.js objects
    //   if (earthRef.current) {
    //     earthRef.current.dispose();
    //   }
    //   // if (oceanRef.current) {
    //   //   oceanRef.current.dispose();
    //   // }
    //   if (particlesRef.current) {
    //     particlesRef.current.geometry.dispose();
    //     particlesRef.current.material.dispose();
    //   }

    //   geometry.dispose();
    //   material.dispose();
    //   renderer.dispose();
    //   if (container.contains(renderer.domElement)) {
    //     container.removeChild(renderer.domElement);
    //   }
    // };
  }, [isClient]);

  // GSAP scroll animation with Earth zoom
  useEffect(() => {
    if (!isClient) return;

    import("gsap").then((gsapModule) => {
      import("gsap/ScrollTrigger").then((ScrollTriggerModule) => {
        const gsap = gsapModule.default;
        const ScrollTrigger = ScrollTriggerModule.ScrollTrigger;

        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          if (wrapperRef.current && imageRef.current && heroRef.current) {
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: wrapperRef.current,
                  start: "top top",
                  end: "+=300%",
                  pin: true,
                  scrub: 1,
                  onUpdate: (self) => {
                    // Update scroll progress for Earth zoom and Galaxy zoom
                    scrollProgressRef.current = self.progress;
                    setScrollProgress(self.progress);
                  },
                },
              })
              .to(imageRef.current, {
                scale: 0.5,
                opacity: 0,
                z: 350,
                transformOrigin: "center center",
                ease: "power2.inOut",
                duration: 0.3,
              })
              .to(
                heroRef.current,
                {
                  scale: 1.2,
                  transformOrigin: "center center",
                  ease: "power2.inOut",
                  duration: 1,
                },
                "<"
              )
              .to(
                imageRef.current,
                {
                  display: "none",
                  duration: 0.01,
                },
                0.3
              );
          }
        });

        return () => {
          ctx.revert();
        };
      });
    });
  }, [isClient]);

  return (
    <Suspense fallback={<div className={styles.loading}>Loading...</div>}>
      {/* Scroll Content */}
      <div className={styles.wrapper} ref={wrapperRef}>
        <div className={styles.content}>
          {/* <div
            ref={sketchRef}
            className={`${styles.section} ${styles.hero} ${styles.sketch}`}
          /> */}
          <div ref={heroRef}>
            <GalaxyComponent scrollProgress={scrollProgress} />
          </div>

          {/* Overlay content for Earth exploration */}
          {/* <div className={styles.earthOverlay}>
            <div className={styles.earthTitle}>
              <h1>Explore Our Planet</h1>
              <p>Scroll to zoom into Earth and discover the beauty of our oceans</p>
            </div>
          </div> */}
        </div>

        <div className={styles.imageContainer}>
          <img
            ref={imageRef}
            src="https://assets-global.website-files.com/63ec206c5542613e2e5aa784/643312a6bc4ac122fc4e3afa_main%20home.webp"
            alt="Scroll reveal animation"
          />
        </div>
      </div>
      {/* Particle Background */}
      {/* <div ref={sketchRef} className={styles.sketch} /> */}
    </Suspense>
  );
}
