import { useEffect, useRef } from "react";

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uProgress;
  uniform float uVelo;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p *= 2.2;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec2 uv = vUv;
    float edgeCoord = (1.0 - uv.y) + (hash(uv * 800.0) - 0.5) * 0.03;

    float ripple = sin(uv.x * 12.0 + uTime * 4.0) * (uVelo * 0.1);
    float jaggedEdge = fbm(vec2(uv.x * 4.0, 1.0)) * 0.15;
    float threshold = (1.0 - uProgress) + jaggedEdge + ripple;

    float mask = smoothstep(threshold - 0.01, threshold, edgeCoord);

    float highlightWidth = 0.008;
    float highlight =
      smoothstep(threshold - highlightWidth, threshold, edgeCoord) -
      smoothstep(threshold, threshold + highlightWidth, edgeCoord);

    vec4 texColor = texture2D(uTexture, uv);
    vec4 paperColor = vec4(0.91, 0.91, 0.88, 1.0);

    vec4 finalColor = mix(texColor, paperColor, mask);
    finalColor.rgb += highlight * 0.45;

    gl_FragColor = finalColor;
  }
`;

type VarnishWaveBackgroundProps = {
  className?: string;
};

const VarnishWaveBackground = ({
  className = "",
}: VarnishWaveBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let renderer: import("three").WebGLRenderer | null = null;
    let animationFrameId = 0;
    let disposeTexture: import("three").Texture | null = null;
    let disposeGeometry: import("three").PlaneGeometry | null = null;
    let disposeMaterial: import("three").ShaderMaterial | null = null;
    let isDisposed = false;

    const setupShader = async () => {
      const THREE = await import("three");

      if (!containerRef.current || isDisposed) {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      containerRef.current.appendChild(renderer.domElement);

      const fallbackCanvas = document.createElement("canvas");
      fallbackCanvas.width = 1024;
      fallbackCanvas.height = 1024;

      const context = fallbackCanvas.getContext("2d");
      if (context) {
        const gradient = context.createLinearGradient(0, 0, 0, 1024);
        gradient.addColorStop(0, "#2c3e50");
        gradient.addColorStop(1, "#000000");
        context.fillStyle = gradient;
        context.fillRect(0, 0, 1024, 1024);

        context.fillStyle = "rgba(255,255,255,0.1)";
        for (let index = 0; index < 50; index += 1) {
          context.fillRect(Math.random() * 1024, Math.random() * 1024, 200, 2);
        }
      }

      const defaultTexture = new THREE.CanvasTexture(fallbackCanvas);

      const shaderMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: defaultTexture },
          uProgress: { value: 0.0 },
          uVelo: { value: 0.0 },
          uTime: { value: 0.0 },
        },
        vertexShader,
        fragmentShader,
      });

      const textureLoader = new THREE.TextureLoader();
      textureLoader.load(
        "/shopifyedition/hero.webp",
        (texture) => {
          shaderMaterial.uniforms.uTexture.value = texture;
          disposeTexture = texture;
        },
        undefined,
        () => {
          disposeTexture = defaultTexture;
        },
      );

      disposeTexture = defaultTexture;

      const geometry = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geometry, shaderMaterial);
      scene.add(mesh);

      disposeGeometry = geometry;
      disposeMaterial = shaderMaterial;

      let lastScroll = window.scrollY;
      let velocity = 0;

      const animate = (time: number) => {
        if (!renderer || isDisposed) {
          return;
        }

        const currentScroll = window.scrollY;
        const deltaScroll = currentScroll - lastScroll;

        velocity += (deltaScroll * 0.005 - velocity) * 0.15;
        lastScroll = currentScroll;

        const maxScroll = Math.max(
          document.body.scrollHeight - window.innerHeight,
          1,
        );
        const targetProgress = currentScroll / maxScroll;

        shaderMaterial.uniforms.uProgress.value = targetProgress;
        shaderMaterial.uniforms.uVelo.value = velocity;
        shaderMaterial.uniforms.uTime.value = time * 0.001;

        velocity *= 0.92;

        renderer.render(scene, camera);
        animationFrameId = window.requestAnimationFrame(animate);
      };

      const onResize = () => {
        renderer?.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer?.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("resize", onResize);
      animationFrameId = window.requestAnimationFrame(animate);

      return () => {
        window.removeEventListener("resize", onResize);
      };
    };

    let removeListeners: (() => void) | undefined;

    setupShader().then((cleanup) => {
      removeListeners = cleanup;
    });

    return () => {
      isDisposed = true;
      if (removeListeners) {
        removeListeners();
      }

      window.cancelAnimationFrame(animationFrameId);
      disposeGeometry?.dispose();
      disposeMaterial?.dispose();
      disposeTexture?.dispose();

      if (renderer) {
        renderer.dispose();
        const canvas = renderer.domElement;
        try {
          if (canvas && canvas.parentNode) {
            if (canvas.parentNode.contains(canvas)) {
              canvas.parentNode.removeChild(canvas);
            } else {
              canvas.remove();
            }
          }
        } catch (error) {
          if (canvas) {
            canvas.remove();
          }
        }
      }
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
};

export default VarnishWaveBackground;
