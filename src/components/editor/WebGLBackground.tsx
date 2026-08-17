import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEditorStore } from '@/store/useEditorStore';
import * as THREE from 'three';

// An advanced Aurora/Mesh gradient shader that responds to time and slide transitions
const AuroraShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor1: { value: new THREE.Color('#000000') },
    uColor2: { value: new THREE.Color('#050505') },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    varying vec2 vUv;
    
    // Simplex noise function
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1; i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m; m = m*m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      float noise1 = snoise(vUv * 3.0 + uTime * 0.1);
      float noise2 = snoise(vUv * 2.0 - uTime * 0.05);
      float combined = (noise1 + noise2) * 0.5 + 0.5;
      
      vec3 finalColor = mix(uColor1, uColor2, combined);
      
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
};

const BackgroundMesh = () => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { slides, currentSlideId } = useEditorStore();
  
  // Find current slide background color
  const currentSlide = slides.find(s => s.id === currentSlideId);
  const bgColor = currentSlide ? currentSlide.background : '#000000';

  const targetColor = useMemo(() => new THREE.Color(bgColor), [bgColor]);

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
      
      // Smoothly interpolate color to the current slide's background color
      const currentColor = materialRef.current.uniforms.uColor1.value;
      currentColor.lerp(targetColor, 0.05);
      
      // Create a slightly lighter variant for the aurora highlight
      const highlightColor = targetColor.clone().offsetHSL(0, 0, 0.05);
      materialRef.current.uniforms.uColor2.value.lerp(highlightColor, 0.05);
    }
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial 
        ref={materialRef}
        vertexShader={AuroraShader.vertexShader}
        fragmentShader={AuroraShader.fragmentShader}
        uniforms={THREE.UniformsUtils.clone(AuroraShader.uniforms)}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
};

export const WebGLBackground = () => {
  return (
    <div className="absolute inset-0 -z-20 pointer-events-none">
      <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }}>
        <BackgroundMesh />
      </Canvas>
    </div>
  );
};
