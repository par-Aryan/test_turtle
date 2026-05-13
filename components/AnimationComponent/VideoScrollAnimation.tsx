"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./VideoScrollAnimation.module.css";

// Shaders
const vertexShader = `
#define PI 3.14159265358979

uniform float animateProgress;
uniform vec4 startRect;
uniform vec4 endRect;

varying vec2 vUv;

vec2 rotate(vec2 v, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    mat2 m = mat2(c, -s, s, c);
    return m * v;
}

vec2 getRectPos(vec4 rect, vec2 uv) {
    vec2 pos;
    pos.x = mix(rect.x, rect.x + rect.z, uv.x);
    pos.y = mix(rect.y, rect.y - rect.w, uv.y);
    return pos;
}

void main() {
    vec3 pos = position;
    
    float rotateStepEdgeCurve = 1.0 - sin(animateProgress * PI) * 0.5;
    float startEndCurve = smoothstep(0.0, 1.0, animateProgress);
    float rotateCurve = (smoothstep(0.1, 0.4, animateProgress) - smoothstep(0.6, 0.9, animateProgress)) * 0.15;
    float translateCurve = smoothstep(0.0, 0.3, animateProgress) - smoothstep(0.3, 0.9, animateProgress);
    
    vec2 videoPanelStartPos = getRectPos(startRect, uv);
    vec2 videoPanelEndPos = getRectPos(endRect, uv);
    
    float rotateMask = smoothstep(rotateStepEdgeCurve, 1.0, uv.x);
    rotateMask *= smoothstep(rotateStepEdgeCurve, 1.0, uv.y);
    
    float translateMask = smoothstep(0.5, 1.0, uv.x);
    translateMask *= smoothstep(0.4, 1.0, uv.y);
    
    pos.xy = mix(videoPanelStartPos, videoPanelEndPos, startEndCurve);
    pos.xy = rotate(pos.xy, rotateCurve * rotateMask);
    pos.x += translateCurve * translateMask * 0.1;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    
    vUv = uv;
}
`;

const fragmentShader = `
#define REFERENCE_ASPECT 1.77777777778

uniform float animateProgress;
uniform float borderRadius;
uniform vec4 startRect;
uniform vec4 endRect;
uniform vec3 tintColour;
uniform sampler2D map;

varying vec2 vUv;

float roundedCornerMask(vec2 uv, float radius, float aspect) {
    vec2 centered = (uv - 0.5) * 2.0;
    centered.x *= aspect;
    
    float radiusX = radius * aspect;
    float radiusY = radius;
    
    vec2 edgeDist = abs(centered) - vec2(aspect - radiusX, 1.0 - radiusY);
    float cornerDist = length(max(edgeDist, 0.0)) - radius;
    
    return 1.0 - smoothstep(-0.01, 0.01, cornerDist);
}

float getAspect() {
    float width = mix(startRect.z, endRect.z, animateProgress);
    float height = mix(startRect.w, endRect.w, animateProgress);
    return width / height;
}

void main() {
    vec2 uv = vUv;
    
    float aspect = getAspect();
    
    // Sample video texture
    vec4 albedo = texture2D(map, uv);
    
    // Apply tint at the beginning of animation
    float tintCurve = 1.0 - smoothstep(0.0, 0.3, animateProgress);
    
    // Apply rounded corners and tint
    albedo.a = roundedCornerMask(vUv, borderRadius, aspect);
    albedo.rgb = mix(albedo.rgb * tintColour, albedo.rgb, tintCurve);
    
    gl_FragColor = albedo;
}
`;

const VideoScrollAnimation = ({ videoSrc }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const animationFrameRef = useRef(null);
  const materialRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let scrollTrigger = null;
    let scene,
      renderer,
      camera,
      geometry,
      material,
      videoMesh,
      videoTexture,
      video;

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      // Initialize Three.js scene
      scene = new THREE.Scene();
      sceneRef.current = scene;

      // Setup camera - adjusted for proper coordinate system
      camera = new THREE.OrthographicCamera(
        -1, // left
        1, // right
        1, // top
        -1, // bottom
        0.1,
        10
      );
      camera.position.z = 1;

      // Setup renderer
      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      rendererRef.current = renderer;

      // Create video element with proper attributes
      video = document.createElement("video");
      video.src = videoSrc;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.autoplay = true;
      video.setAttribute("playsinline", "true");
      video.setAttribute("webkit-playsinline", "true");

      // Wait for video to be ready
      video.addEventListener("loadeddata", () => {
        video.play().catch((err) => {
          console.log("Video play error:", err);
        });
      });

      videoRef.current = video;

      // Create video texture
      videoTexture = new THREE.VideoTexture(video);
      videoTexture.minFilter = THREE.LinearFilter;
      videoTexture.magFilter = THREE.LinearFilter;
      videoTexture.format = THREE.RGBAFormat;
      videoTexture.needsUpdate = true;

      // Define start and end rectangles
      // Format: Vector4(x, y, width, height) in normalized coordinates (-1 to 1)
      // Start: left side, half width
      const startRect = new THREE.Vector4(
        -1.0, // x: far left
        0.5, // y: center vertically
        1.0, // width: half screen (from -1 to 0)
        1.0 // height: full height
      );

      // End: full width
      const endRect = new THREE.Vector4(
        -1.0, // x: far left
        0.0, // y: center
        2.0, // width: full screen (from -1 to 1)
        1.0 // height: full height
      );

      // Create shader material
      material = new THREE.ShaderMaterial({
        uniforms: {
          animateProgress: { value: 0 },
          borderRadius: { value: 0.03 },
          startRect: { value: startRect },
          endRect: { value: endRect },
          tintColour: { value: new THREE.Vector3(1.0, 1.0, 1.0) },
          map: { value: videoTexture },
        },
        vertexShader: vertexShader,
        fragmentShader: fragmentShader,
        transparent: true,
        side: THREE.DoubleSide,
      });

      materialRef.current = material;

      // Create plane geometry
      geometry = new THREE.PlaneGeometry(2, 2, 32, 32);
      videoMesh = new THREE.Mesh(geometry, material);
      scene.add(videoMesh);

      // Animation loop
      const animate = () => {
        animationFrameRef.current = requestAnimationFrame(animate);

        if (videoTexture && video.readyState >= video.HAVE_CURRENT_DATA) {
          videoTexture.needsUpdate = true;
        }

        renderer.render(scene, camera);
      };
      animate();

      // Setup GSAP ScrollTrigger
      scrollTrigger = gsap.to(material.uniforms.animateProgress, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          markers: false,
        },
      });

      // Handle window resize
      const handleResize = () => {
        if (renderer) {
          renderer.setSize(window.innerWidth, window.innerHeight);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        }
      };
      window.addEventListener("resize", handleResize);

      // Cleanup function
      return () => {
        window.removeEventListener("resize", handleResize);

        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }

        if (scrollTrigger) {
          scrollTrigger.kill();
        }

        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

        if (video) {
          video.pause();
          video.removeAttribute("src");
          video.load();
        }

        if (videoTexture) {
          videoTexture.dispose();
        }

        if (geometry) {
          geometry.dispose();
        }

        if (material) {
          material.dispose();
        }

        if (renderer) {
          renderer.dispose();
          renderer.forceContextLoss();
        }

        if (scene) {
          scene.clear();
        }
      };
    };

    const cleanup = init();

    return () => {
      cleanup.then((cleanupFn) => {
        if (cleanupFn) cleanupFn();
      });
    };
  }, [videoSrc]);

  return (
    <div ref={containerRef} className={styles.container}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
};

export default VideoScrollAnimation;
