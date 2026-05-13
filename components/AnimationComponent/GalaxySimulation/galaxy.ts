import * as THREE from 'three';

export class GalaxySimulation {
  scene: THREE.Scene;
  config: any;
  COUNT: number;
  cloudTexture: THREE.Texture | null;
  
  galaxy: THREE.Points | null;
  cloudSystem: THREE.Points | null;
  
  uniforms: any;
  positions: Float32Array | null;
  colors: Float32Array | null;
  velocities: Float32Array | null;
  originalPositions: Float32Array | null;
  densityFactors: Float32Array | null;
  
  cloudPositions: Float32Array | null;
  cloudColors: Float32Array | null;
  cloudSizes: Float32Array | null;

  constructor(scene: THREE.Scene, config: any, cloudTexture: THREE.Texture | null = null) {
    this.scene = scene;
    this.config = config;
    this.COUNT = config.starCount;
    this.cloudTexture = cloudTexture;

    this.galaxy = null;
    this.cloudSystem = null;

    this.positions = null;
    this.colors = null;
    this.velocities = null;
    this.originalPositions = null;
    this.densityFactors = null;
    
    this.cloudPositions = null;
    this.cloudColors = null;
    this.cloudSizes = null;

    this.initializeUniforms(config);
  }

  initializeUniforms(config: any) {
    this.uniforms = {
      time: 0,
      deltaTime: 0.016,
      mouse: new THREE.Vector3(0, 0, 0),
      mouseActive: 0.0,
      mouseForce: config.mouseForce,
      mouseRadius: config.mouseRadius,
      rotationSpeed: config.rotationSpeed,
      
      radius: config.galaxyRadius,
      thickness: config.galaxyThickness || 0.1,
      spiralTightness: config.spiralTightness,
      armCount: config.armCount,
      armWidth: config.armWidth,
      randomness: config.randomness,
      
      particleSize: config.particleSize,
      cloudSize: config.cloudSize,
      cloudOpacity: config.cloudOpacity !== undefined ? config.cloudOpacity : 0.5,
      starBrightness: config.starBrightness !== undefined ? config.starBrightness : 1.0,
      denseStarColor: new THREE.Color(config.denseStarColor || '#99ccff'),
      sparseStarColor: new THREE.Color(config.sparseStarColor || '#ffb380'),
      cloudTintColor: new THREE.Color(config.cloudTintColor || '#6ba8cc')
    };
  }

  // Simple hash function for deterministic randomness
  hash(seed: number): number {
    const p = (seed * 0.1031) % 1;
    const h = p + 19.19;
    return ((h * (h + 47.43)) * p) % 1;
  }

  createGalaxySystem() {
    if (this.galaxy) {
      this.scene.remove(this.galaxy);
      if (this.galaxy.material) {
        if (Array.isArray(this.galaxy.material)) {
          this.galaxy.material.forEach(material => material.dispose());
        } else {
          this.galaxy.material.dispose();
        }
      }
      if (this.galaxy.geometry) {
        this.galaxy.geometry.dispose();
      }
    }

    this.positions = new Float32Array(this.COUNT * 3);
    this.colors = new Float32Array(this.COUNT * 3);
    this.velocities = new Float32Array(this.COUNT * 3);
    this.originalPositions = new Float32Array(this.COUNT * 3);
    this.densityFactors = new Float32Array(this.COUNT);

    // Generate galaxy particles
    for (let i = 0; i < this.COUNT; i++) {
      const seed = i;

      const radius = Math.pow(this.hash(seed + 1), 0.5) * this.uniforms.radius;
      const normalizedRadius = radius / this.uniforms.radius;

      const armIndex = Math.floor(this.hash(seed + 2) * this.uniforms.armCount);
      const armAngle = (armIndex * Math.PI * 2) / this.uniforms.armCount;

      const spiralAngle = normalizedRadius * this.uniforms.spiralTightness * Math.PI * 2;

      const angleOffset = (this.hash(seed + 3) - 0.5) * this.uniforms.randomness;
      const radiusOffset = (this.hash(seed + 4) - 0.5) * this.uniforms.armWidth;

      const angle = armAngle + spiralAngle + angleOffset;
      const offsetRadius = radius + radiusOffset;

      const x = Math.cos(angle) * offsetRadius;
      const z = Math.sin(angle) * offsetRadius;

      const thicknessFactor = 1.0 - normalizedRadius + 0.2;
      const y = (this.hash(seed + 5) - 0.5) * this.uniforms.thickness * thicknessFactor;

      this.positions[i * 3] = x;
      this.positions[i * 3 + 1] = y;
      this.positions[i * 3 + 2] = z;

      this.originalPositions[i * 3] = x;
      this.originalPositions[i * 3 + 1] = y;
      this.originalPositions[i * 3 + 2] = z;

      const orbitalSpeed = (1.0 / (offsetRadius + 0.5)) * 5.0;
      this.velocities[i * 3] = -Math.sin(angle) * orbitalSpeed;
      this.velocities[i * 3 + 1] = 0;
      this.velocities[i * 3 + 2] = Math.cos(angle) * orbitalSpeed;

      const radialSparsity = Math.abs(radiusOffset) / (this.uniforms.armWidth * 0.5 + 0.01);
      const angularSparsity = Math.abs(angleOffset) / (this.uniforms.randomness * 0.5 + 0.01);
      const sparsityFactor = Math.min((radialSparsity + angularSparsity) * 0.5, 1.0);

      this.densityFactors[i] = sparsityFactor;

      // Color based on density
      const denseColor = this.uniforms.denseStarColor;
      const sparseColor = this.uniforms.sparseStarColor;
      
      this.colors[i * 3] = denseColor.r + (sparseColor.r - denseColor.r) * sparsityFactor;
      this.colors[i * 3 + 1] = denseColor.g + (sparseColor.g - denseColor.g) * sparsityFactor;
      this.colors[i * 3 + 2] = denseColor.b + (sparseColor.b - denseColor.b) * sparsityFactor;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));

    const material = new THREE.PointsMaterial({
      size: this.uniforms.particleSize,
      vertexColors: true,
      transparent: true,
      opacity: this.uniforms.starBrightness,
      blending: THREE.NormalBlending, // Changed from AdditiveBlending
      sizeAttenuation: true,
      depthWrite: false
    });

    this.galaxy = new THREE.Points(geometry, material);
    this.scene.add(this.galaxy);
  }

  createClouds() {
    if (this.cloudSystem) {
      this.scene.remove(this.cloudSystem);
      if (this.cloudSystem.material) {
        if (Array.isArray(this.cloudSystem.material)) {
          this.cloudSystem.material.forEach(material => material.dispose());
        } else {
          this.cloudSystem.material.dispose();
        }
      }
      if (this.cloudSystem.geometry) {
        this.cloudSystem.geometry.dispose();
      }
    }

    const CLOUD_COUNT = this.config.cloudCount;
    this.cloudPositions = new Float32Array(CLOUD_COUNT * 3);
    this.cloudColors = new Float32Array(CLOUD_COUNT * 3);
    this.cloudSizes = new Float32Array(CLOUD_COUNT);

    // Generate cloud particles
    for (let i = 0; i < CLOUD_COUNT; i++) {
      const seed = i + 10000;

      const radius = Math.pow(this.hash(seed + 1), 0.7) * this.uniforms.radius;
      const normalizedRadius = radius / this.uniforms.radius;

      const armIndex = Math.floor(this.hash(seed + 2) * this.uniforms.armCount);
      const armAngle = (armIndex * Math.PI * 2) / this.uniforms.armCount;

      const spiralAngle = normalizedRadius * this.uniforms.spiralTightness * Math.PI * 2;

      const angleOffset = (this.hash(seed + 3) - 0.5) * this.uniforms.randomness;
      const radiusOffset = (this.hash(seed + 4) - 0.5) * this.uniforms.armWidth;

      const angle = armAngle + spiralAngle + angleOffset;
      const offsetRadius = radius + radiusOffset;

      const x = Math.cos(angle) * offsetRadius;
      const z = Math.sin(angle) * offsetRadius;

      const thicknessFactor = 1.0 - normalizedRadius + 0.15;
      const y = (this.hash(seed + 5) - 0.5) * this.uniforms.thickness * thicknessFactor;

      this.cloudPositions[i * 3] = x;
      this.cloudPositions[i * 3 + 1] = y;
      this.cloudPositions[i * 3 + 2] = z;

      const tintColor = this.uniforms.cloudTintColor;
      const cloudColor = {
        r: tintColor.r * (1.0 - normalizedRadius * 0.3),
        g: tintColor.g * (1.0 - normalizedRadius * 0.3),
        b: tintColor.b * (1.0 - normalizedRadius * 0.3)
      };

      this.cloudColors[i * 3] = cloudColor.r;
      this.cloudColors[i * 3 + 1] = cloudColor.g;
      this.cloudColors[i * 3 + 2] = cloudColor.b;

      const densityFactor = 1.0 - normalizedRadius * 0.5;
      const size = (this.hash(seed + 6) * 0.5 + 0.7) * densityFactor;
      this.cloudSizes[i] = size;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(this.cloudPositions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(this.cloudColors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(this.cloudSizes, 1));

    // Custom shader material for clouds
    const material = new THREE.ShaderMaterial({
      uniforms: {
        cloudSize: { value: this.uniforms.cloudSize },
        cloudOpacity: { value: this.uniforms.cloudOpacity },
        cloudTexture: { value: this.cloudTexture }
      },
      vertexShader: `
        attribute float size;
        varying vec3 vColor;
        uniform float cloudSize;
        
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * cloudSize * 100.0 * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float cloudOpacity;
        uniform sampler2D cloudTexture;
        varying vec3 vColor;
        
        void main() {
          vec2 center = gl_PointCoord - 0.5;
          float dist = length(center);
          
          if (dist > 0.5) discard;
          
          float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
          alpha *= cloudOpacity;
          
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true
    });

    this.cloudSystem = new THREE.Points(geometry, material);
    this.cloudSystem.renderOrder = -1;
    this.scene.add(this.cloudSystem);
  }

  applyDifferentialRotation(position: THREE.Vector3, rotationSpeed: number, deltaTime: number): THREE.Vector3 {
    const distFromCenter = Math.sqrt(position.x * position.x + position.z * position.z);
    const rotationFactor = 1.0 / (distFromCenter * 0.1 + 1.0);
    const angularSpeed = -rotationSpeed * rotationFactor * deltaTime;

    const cosTheta = Math.cos(angularSpeed);
    const sinTheta = Math.sin(angularSpeed);

    const newX = position.x * cosTheta - position.z * sinTheta;
    const newZ = position.x * sinTheta + position.z * cosTheta;

    return new THREE.Vector3(newX, position.y, newZ);
  }

  applyMouseForce(position: THREE.Vector3, mouse: THREE.Vector3, mouseActive: number, mouseForce: number, mouseRadius: number, deltaTime: number): THREE.Vector3 {
    const toMouse = new THREE.Vector3().subVectors(mouse, position);
    const distToMouse = toMouse.length();

    const mouseInfluence = mouseActive * Math.max(0, 1.0 - distToMouse / mouseRadius);

    if (mouseInfluence > 0) {
      const mouseDir = toMouse.normalize();
      return mouseDir.multiplyScalar(-mouseForce * mouseInfluence * deltaTime);
    }

    return new THREE.Vector3(0, 0, 0);
  }

  applySpringForce(currentPos: THREE.Vector3, targetPos: THREE.Vector3, strength: number, deltaTime: number): THREE.Vector3 {
    const toTarget = new THREE.Vector3().subVectors(targetPos, currentPos);
    return toTarget.multiplyScalar(strength * deltaTime);
  }

  updateStarCount(newCount: number) {
    this.COUNT = newCount;
    this.config.starCount = newCount;
    this.createGalaxySystem();
  }

  updateUniforms(configUpdate: any) {
    Object.assign(this.uniforms, configUpdate);

    if (configUpdate.cloudCount !== undefined) {
      this.config.cloudCount = configUpdate.cloudCount;
    }

    // Update material properties if they exist
    if (this.galaxy && this.galaxy.material instanceof THREE.PointsMaterial) {
      if (configUpdate.particleSize !== undefined) {
        this.galaxy.material.size = configUpdate.particleSize;
      }
      if (configUpdate.starBrightness !== undefined) {
        this.galaxy.material.opacity = configUpdate.starBrightness;
      }
    }

    if (this.cloudSystem && this.cloudSystem.material instanceof THREE.ShaderMaterial) {
      if (configUpdate.cloudSize !== undefined) {
        this.cloudSystem.material.uniforms.cloudSize.value = configUpdate.cloudSize;
      }
      if (configUpdate.cloudOpacity !== undefined) {
        this.cloudSystem.material.uniforms.cloudOpacity.value = configUpdate.cloudOpacity;
      }
    }
  }

  update(renderer: THREE.WebGLRenderer, deltaTime: number, mouse3D: THREE.Vector3, mousePressed: boolean) {
    this.uniforms.time += deltaTime;
    this.uniforms.deltaTime = deltaTime;
    this.uniforms.mouse.copy(mouse3D);
    this.uniforms.mouseActive = mousePressed ? 1.0 : 0.0;

    if (!this.positions || !this.originalPositions) return;

    // Update star positions
    for (let i = 0; i < this.COUNT; i++) {
      const idx = i * 3;
      
      const currentPos = new THREE.Vector3(
        this.positions[idx],
        this.positions[idx + 1],
        this.positions[idx + 2]
      );

      const originalPos = new THREE.Vector3(
        this.originalPositions[idx],
        this.originalPositions[idx + 1],
        this.originalPositions[idx + 2]
      );

      // Apply differential rotation
      const rotatedPos = this.applyDifferentialRotation(currentPos, this.uniforms.rotationSpeed, deltaTime);
      const rotatedOriginal = this.applyDifferentialRotation(originalPos, this.uniforms.rotationSpeed, deltaTime);

      // Apply mouse force
      const mouseForce = this.applyMouseForce(
        rotatedPos,
        this.uniforms.mouse,
        this.uniforms.mouseActive,
        this.uniforms.mouseForce,
        this.uniforms.mouseRadius,
        deltaTime
      );

      rotatedPos.add(mouseForce);

      // Apply spring force back to original position
      const springForce = this.applySpringForce(rotatedPos, rotatedOriginal, 2.0, deltaTime);
      rotatedPos.add(springForce);

      // Update positions
      this.positions[idx] = rotatedPos.x;
      this.positions[idx + 1] = rotatedPos.y;
      this.positions[idx + 2] = rotatedPos.z;

      this.originalPositions[idx] = rotatedOriginal.x;
      this.originalPositions[idx + 1] = rotatedOriginal.y;
      this.originalPositions[idx + 2] = rotatedOriginal.z;
    }

    // Update cloud positions similarly
    if (this.cloudPositions) {
      const CLOUD_COUNT = this.config.cloudCount;
      for (let i = 0; i < CLOUD_COUNT; i++) {
        const idx = i * 3;
        
        const currentPos = new THREE.Vector3(
          this.cloudPositions[idx],
          this.cloudPositions[idx + 1],
          this.cloudPositions[idx + 2]
        );

        const rotatedPos = this.applyDifferentialRotation(currentPos, this.uniforms.rotationSpeed, deltaTime);
        
        const mouseForce = this.applyMouseForce(
          rotatedPos,
          this.uniforms.mouse,
          this.uniforms.mouseActive,
          this.uniforms.mouseForce,
          this.uniforms.mouseRadius,
          deltaTime
        );

        rotatedPos.add(mouseForce);

        this.cloudPositions[idx] = rotatedPos.x;
        this.cloudPositions[idx + 1] = rotatedPos.y;
        this.cloudPositions[idx + 2] = rotatedPos.z;
      }

      if (this.cloudSystem && this.cloudSystem.geometry) {
        (this.cloudSystem.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      }
    }

    // Update geometry
    if (this.galaxy && this.galaxy.geometry) {
      (this.galaxy.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    }
  }

  regenerate() {
    this.createGalaxySystem();
    this.createClouds();
  }
}