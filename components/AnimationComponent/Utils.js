import * as THREE from "three";

export function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

export function getRandomPointOnSphere(radius) {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);

  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.sin(phi) * Math.sin(theta);
  const z = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

export function createOceanEffect(earthRadius) {
  const oceanGeometry = new THREE.SphereGeometry(earthRadius * 1.001, 64, 32);

  const oceanVertexShader = `
    uniform float time;
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      vUv = uv;
      vPosition = position;
      
      vec3 pos = position;
      // Add subtle wave animation
      pos += normalize(position) * sin(time + position.x * 0.01) * 10.0;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const oceanFragmentShader = `
    uniform float time;
    uniform vec3 oceanColor;
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      // Create subtle wave patterns
      float wave1 = sin(vUv.x * 20.0 + time) * 0.5 + 0.5;
      float wave2 = sin(vUv.y * 15.0 + time * 1.3) * 0.5 + 0.5;
      float waves = (wave1 * wave2) * 0.3 + 0.7;
      
      vec3 color = oceanColor * waves;
      gl_FragColor = vec4(color, 0.8);
    }
  `;

  const oceanMaterial = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      oceanColor: { value: new THREE.Color(0x006994) },
    },
    vertexShader: oceanVertexShader,
    fragmentShader: oceanFragmentShader,
    transparent: true,
    blending: THREE.NormalBlending,
  });

  const oceanMesh = new THREE.Mesh(oceanGeometry, oceanMaterial);

  return {
    mesh: oceanMesh,
    update: (deltaTime) => {
      oceanMaterial.uniforms.time.value += deltaTime;
    },
    dispose: () => {
      oceanGeometry.dispose();
      oceanMaterial.dispose();
    },
  };
}
