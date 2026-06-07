import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Ray-marched nebula shader — full-screen fixed background.
 * Tuned for BoxExpress: deep blue-to-dark palette, subtle motion.
 * disableCenterDimming=true so the center stays visible behind content.
 */
export function NebulaBackground({ className = '', absolute = false }) {
    const containerRef = useRef(null);
    const materialRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const clock = new THREE.Clock();

        const vertexShader = `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = vec4(position, 1.0);
            }
        `;

        // BoxExpress palette: deep navy → electric blue → dark, very subtle
        // Not the generic teal-purple nebula. Tuned to primary #2F7BFF on #07080d bg.
        const fragmentShader = `
            precision mediump float;
            uniform vec2  iResolution;
            uniform float iTime;
            uniform vec2  iMouse;
            varying vec2  vUv;

            #define T iTime

            mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }

            float map(vec3 p) {
                p.xz *= rot(T * 0.18);
                p.xy *= rot(T * 0.12);
                vec3 q = p * 2.0 + T * 0.5;
                return length(p + vec3(sin(T * 0.35)))
                     * log(length(p) + 1.0)
                     + sin(q.x + sin(q.z + sin(q.y))) * 0.5
                     - 1.0;
            }

            void main() {
                vec2 uv = (vUv - 0.5) * vec2(iResolution.x / iResolution.y, 1.0);
                uv *= 1.4;

                vec3 col = vec3(0.0);
                float d = 2.5;

                for (int i = 0; i < 6; i++) {
                    vec3 p = vec3(0.0, 0.0, 5.0) + normalize(vec3(uv, -1.0)) * d;
                    float rz = map(p);
                    float f  = clamp((rz - map(p + 0.1)) * 0.5, -0.1, 1.0);

                    // BoxExpress palette: electric blue base, very dark
                    // Primary: #2F7BFF (0.18, 0.48, 1.0), kept at low luminance
                    vec3 base = vec3(0.04, 0.12, 0.28) + vec3(1.8, 2.8, 5.0) * f * 0.18;

                    col = col * base + smoothstep(2.5, 0.0, rz) * 0.55 * base;
                    d += min(rz, 1.0);
                }

                // Keep center fully dark so content reads clearly — only push light to edges
                vec2 centered = vUv - 0.5;
                float edgeFactor = smoothstep(0.0, 0.55, length(centered));
                col *= mix(0.15, 1.0, edgeFactor);

                // Clamp luminance — stays dark, never bright
                float lum = dot(col, vec3(0.299, 0.587, 0.114));
                col = mix(col, col / max(lum, 0.001) * 0.12, step(0.12, lum));

                gl_FragColor = vec4(col, 1.0);
            }
        `;

        const uniforms = {
            iTime:       { value: 0 },
            iResolution: { value: new THREE.Vector2() },
            iMouse:      { value: new THREE.Vector2() },
        };

        const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });
        materialRef.current = material;

        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
        scene.add(mesh);

        const onResize = () => {
            const w = container.clientWidth;
            const h = container.clientHeight;
            renderer.setSize(w, h);
            uniforms.iResolution.value.set(w, h);
        };
        const onMouseMove = (e) => {
            uniforms.iMouse.value.set(e.clientX, window.innerHeight - e.clientY);
        };

        window.addEventListener('resize', onResize);
        window.addEventListener('mousemove', onMouseMove);
        onResize();

        renderer.setAnimationLoop(() => {
            uniforms.iTime.value = clock.getElapsedTime();
            renderer.render(scene, camera);
        });

        return () => {
            window.removeEventListener('resize', onResize);
            window.removeEventListener('mousemove', onMouseMove);
            renderer.setAnimationLoop(null);
            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
            material.dispose();
            mesh.geometry.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={`${absolute ? 'absolute' : 'fixed'} inset-0 ${className}`}
            style={{ zIndex: 0 }}
            aria-hidden="true"
        />
    );
}
