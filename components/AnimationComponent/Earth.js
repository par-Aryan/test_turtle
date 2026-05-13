import * as THREE from "three";
import { Atmosphere } from "./Atmosphere.js";
import { latLngToVector3, getRandomPointOnSphere } from "./Utils.js";

export class Earth {
  constructor(radius = 3000, onTextureLoaded = null) {
    this.radius = radius;
    this.mesh = null;
    this.atmosphere = new Atmosphere(radius);
    this.onTextureLoaded = onTextureLoaded;
    this.createEarth();
  }

  createEarth() {
    const geometry = new THREE.SphereGeometry(this.radius, 64, 32); // Higher resolution for better texture quality

    // Create a more detailed fallback material with earth-like appearance
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    // Create a simple earth-like texture
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, "#1e40af"); // Ocean blue
    gradient.addColorStop(0.3, "#059669"); // Land green
    gradient.addColorStop(0.5, "#d97706"); // Land brown
    gradient.addColorStop(0.7, "#059669"); // Land green
    gradient.addColorStop(1, "#1e40af"); // Ocean blue

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add some noise for texture
    for (let i = 0; i < 2000; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 3 + 1;
      ctx.fillStyle = `rgba(${Math.random() * 255},${Math.random() * 255},${
        Math.random() * 255
      },0.3)`;
      ctx.fillRect(x, y, size, size);
    }

    const fallbackTexture = new THREE.CanvasTexture(canvas);
    fallbackTexture.wrapS = THREE.RepeatWrapping;
    fallbackTexture.wrapT = THREE.ClampToEdgeWrapping;

    const fallbackMaterial = new THREE.MeshPhongMaterial({
      map: fallbackTexture,
      shininess: 10,
    });

    this.mesh = new THREE.Mesh(geometry, fallbackMaterial);
    this.mesh.position.set(0, 0, 0);
    this.mesh.rotation.y = -Math.PI / 2;

    // Try to load the world topology texture
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      `/animate/world.topo.jpg`,
      // onLoad callback
      (texture) => {
        console.log("Earth texture loaded successfully");
        // Configure texture properties for better quality
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.flipY = true; // Flip texture vertically to correct orientation

        const material = new THREE.MeshPhongMaterial({
          map: texture,
          shininess: 10,
        });

        this.mesh.material.dispose(); // Dispose old material
        this.mesh.material = material;

        if (this.onTextureLoaded) {
          this.onTextureLoaded();
        }
      },
      // onProgress callback
      undefined,
      // onError callback
      (error) => {
        console.warn(
          "Earth texture not found, using fallback color. Please add world.topo.jpg to your public directory."
        );
        // Keep using fallback material
        if (this.onTextureLoaded) {
          this.onTextureLoaded();
        }
      }
    );
  }

  addToScene(scene) {
    if (this.mesh) {
      scene.add(this.mesh);
      // console.log("Earth mesh added to scene");
    }
    if (this.atmosphere) {
      this.atmosphere.addToScene(scene);
    }
  }

  getRandomPointOnSurface() {
    return getRandomPointOnSphere(this.radius);
  }

  getRadius() {
    return this.radius;
  }

  latLngToVector3(lat, lng) {
    return latLngToVector3(lat, lng, this.radius);
  }

  update(scrollProgress, deltaTime = 0.016) {
    if (this.mesh) {
      // Rotate earth very slowly - only when scrolling or time-based
      this.mesh.rotation.y += deltaTime * 0.02; // Much slower rotation
      // Add subtle tilt based on scroll progress
      this.mesh.rotation.x = Math.sin(scrollProgress * Math.PI) * 0.05;
    }
  }

  dispose() {
    if (this.mesh) {
      this.mesh.geometry.dispose();
      this.mesh.material.dispose();
    }
    if (this.atmosphere) {
      this.atmosphere.dispose();
    }
  }
}
