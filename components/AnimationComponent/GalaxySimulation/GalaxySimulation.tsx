"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import styles from "./GalaxySimulation.module.css";
import { GalaxySimulation } from "./galaxy";
import { GalaxyUI } from "./ui";

interface GalaxyComponentProps {
  scrollProgress?: number;
}

const GalaxyComponent = ({ scrollProgress = 0 }: GalaxyComponentProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const scrollProgressRef = useRef<number>(0);

  // Update scroll progress ref when prop changes
  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
    // Force initial camera position update if refs are available
    if (cameraRef.current && controlsRef.current) {
      const targetZ = 25 - scrollProgress * 22;
      const targetY = 15 + scrollProgress * 10;
      const targetX = Math.sin(scrollProgress * Math.PI) * 5;

      cameraRef.current.position.set(targetX, targetY, targetZ);
      cameraRef.current.lookAt(0, 0, 0);
      controlsRef.current.enabled = scrollProgress === 0;
    }
  }, [scrollProgress]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Configuration
    const config = {
      starCount: 750000,
      rotationSpeed: 0.1,
      spiralTightness: 1.75,
      mouseForce: 7.0,
      mouseRadius: 10.0,
      galaxyRadius: 13.0,
      galaxyThickness: 3,
      armCount: 2,
      armWidth: 2.25,
      randomness: 1.8,
      particleSize: 0.12, // Larger particles for better visibility
      starBrightness: 1.0, // Full brightness
      denseStarColor: "#ff69b4", // Hot pink for galactic core
      sparseStarColor: "#9966ff", // Purple-blue for outer regions
      bloomStrength: 0.2,
      bloomRadius: 0.2,
      bloomThreshold: 0.1,
      cloudCount: 5000,
      cloudSize: 3,
      cloudOpacity: 0.02,
      cloudTintColor: "#ff99cc", // Light pink to complement galaxy colors
    };

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );
    camera.position.set(0, 15, 25); // Start further back to match new zoom range
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3;
    controls.maxDistance = 50;
    controls.target.set(0, -2, 0);
    controlsRef.current = controls;
    controlsRef.current = controls;

    // Mouse tracking
    const mouse3D = new THREE.Vector3(0, 0, 0);
    const raycaster = new THREE.Raycaster();
    const intersectionPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    let mousePressed = false;

    const handleMouseDown = () => (mousePressed = true);
    const handleMouseUp = () => (mousePressed = false);
    const handleMouseMove = (event: MouseEvent) => {
      const mouse = new THREE.Vector2(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1,
      );
      raycaster.setFromCamera(mouse, camera);
      raycaster.ray.intersectPlane(intersectionPlane, mouse3D);
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mousemove", handleMouseMove);

    // Create starry background
    function createStarryBackground(scene: THREE.Scene, count = 5000) {
      const starGeometry = new THREE.BufferGeometry();
      const starPositions = new Float32Array(count * 3);
      const starColors = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 100 + Math.random() * 100;

        starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        starPositions[i * 3 + 2] = radius * Math.cos(phi);

        const color = 0.2 + Math.random() * 0.2; // Much dimmer background stars
        const tint = Math.random();
        if (tint < 0.15) {
          // Warm white stars
          starColors[i * 3] = color;
          starColors[i * 3 + 1] = color * 0.9;
          starColors[i * 3 + 2] = color * 0.8;
        } else if (tint < 0.3) {
          // Pink-purple tinted stars
          starColors[i * 3] = color;
          starColors[i * 3 + 1] = color * 0.7;
          starColors[i * 3 + 2] = color * 0.9;
        } else if (tint < 0.45) {
          // Blue-white stars
          starColors[i * 3] = color * 0.8;
          starColors[i * 3 + 1] = color * 0.9;
          starColors[i * 3 + 2] = color;
        } else {
          // Dim warm white stars (majority)
          starColors[i * 3] = color * 0.9;
          starColors[i * 3 + 1] = color * 0.9;
          starColors[i * 3 + 2] = color * 0.8;
        }
      }

      starGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(starPositions, 3),
      );
      starGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(starColors, 3),
      );

      const starMaterial = new THREE.PointsMaterial({
        size: 0.1, // Much smaller background stars
        vertexColors: true,
        transparent: true,
        opacity: 0.3, // Much less prominent
        sizeAttenuation: true,
      });

      const stars = new THREE.Points(starGeometry, starMaterial);
      scene.add(stars);
      return stars;
    }

    // Preload cloud texture
    const textureLoader = new THREE.TextureLoader();
    const cloudTexture = textureLoader.load("/cloud.png");

    // Create galaxy simulation
    const galaxySimulation = new GalaxySimulation(scene, config, cloudTexture);
    galaxySimulation.createGalaxySystem();
    galaxySimulation.createClouds();

    // Create starry background
    createStarryBackground(scene, 1000); // Reduced from 5000 to 1000

    // Create UI
    const ui = new GalaxyUI(config, {
      onUniformChange: (key: string, value: any) =>
        galaxySimulation.updateUniforms({ [key]: value }),

      onBloomChange: (property: string, value: number) => {
        // Bloom not supported in WebGL version
      },

      onStarCountChange: (newCount: number) => {
        galaxySimulation.updateStarCount(newCount);
        const el = document.getElementById("star-count");
        if (el) el.textContent = newCount.toLocaleString();
      },

      onCloudCountChange: (newCount: number) => {
        galaxySimulation.updateUniforms({ cloudCount: newCount });
        galaxySimulation.createClouds();
      },

      onCloudTintChange: (color: string) => {
        galaxySimulation.updateUniforms({ cloudTintColor: color });
        galaxySimulation.createClouds();
      },

      onRegenerate: () => {
        galaxySimulation.updateUniforms(config);
        galaxySimulation.createClouds();
        galaxySimulation.regenerate();
      },
    });

    // FPS counter
    let frameCount = 0;
    let lastTime = performance.now();
    let fps = 60;

    function updateFPS() {
      frameCount++;
      const currentTime = performance.now();
      const deltaTime = currentTime - lastTime;

      if (deltaTime >= 1000) {
        fps = Math.round((frameCount * 1000) / deltaTime);
        frameCount = 0;
        lastTime = currentTime;

        const fpsEl = document.getElementById("fps");
        if (fpsEl) fpsEl.textContent = fps.toString();
        ui.updateFPS(fps);
      }
    }

    // Animation loop
    let lastFrameTime = performance.now();

    function animate() {
      animationFrameRef.current = requestAnimationFrame(animate);

      const currentTime = performance.now();
      const deltaTime = Math.min((currentTime - lastFrameTime) / 1000, 0.033);
      lastFrameTime = currentTime;

      // Apply scroll-based zoom using ref
      const currentScrollProgress = scrollProgressRef.current;
      if (
        currentScrollProgress !== undefined &&
        cameraRef.current &&
        controlsRef.current
      ) {
        // More dramatic zoom: from 25 to 3
        const targetZ = 25 - currentScrollProgress * 22;
        cameraRef.current.position.z = THREE.MathUtils.lerp(
          cameraRef.current.position.z,
          targetZ,
          0.08,
        );

        // More dramatic Y movement for dynamic effect
        const targetY = 15 + currentScrollProgress * 10;
        cameraRef.current.position.y = THREE.MathUtils.lerp(
          cameraRef.current.position.y,
          targetY,
          0.05,
        );

        // Add X rotation for more dynamic effect
        const targetX = Math.sin(currentScrollProgress * Math.PI) * 5;
        cameraRef.current.position.x = THREE.MathUtils.lerp(
          cameraRef.current.position.x,
          targetX,
          0.05,
        );

        cameraRef.current.lookAt(0, 0, 0);

        // Disable controls during scroll animation
        controlsRef.current.enabled = currentScrollProgress === 0;
      }

      controls.update();
      galaxySimulation.update(renderer, deltaTime, mouse3D, mousePressed);

      renderer.render(scene, camera);

      updateFPS();
    }

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // Initialize
    const starCountEl = document.getElementById("star-count");
    if (starCountEl)
      starCountEl.textContent = config.starCount.toLocaleString();

    animate();

    // Cleanup
    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      if (rendererRef.current && containerRef.current) {
        try {
          const domElement = rendererRef.current.domElement;
          if (domElement && containerRef.current.contains(domElement)) {
            containerRef.current.removeChild(domElement);
          } else if (domElement) {
            domElement.remove();
          }
        } catch (error) {
          console.debug("Galaxy simulation cleanup error:", error);
        }
      }

      scene.clear();
      renderer.dispose();
    };
  }, []); // Removed scrollProgress from dependencies to prevent scene recreation

  return <div ref={containerRef} className={styles.container} />;
};

export default GalaxyComponent;
