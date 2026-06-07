import { useEffect, useRef } from 'react';

/**
 * WebGL neural vortex — full-screen canvas background.
 * Palette tuned to BoxExpress: electric blue (#2F7BFF) + deep navy.
 * No purple/teal from the original prompt.
 */
export function NeuralVortexBackground() {
    const canvasRef = useRef(null);
    const pointer = useRef({ x: 0, y: 0, tX: 0, tY: 0 });
    const rafRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (!gl) return;

        const vsSource = `
            precision mediump float;
            attribute vec2 a_position;
            varying vec2 vUv;
            void main() {
                vUv = .5 * (a_position + 1.);
                gl_Position = vec4(a_position, 0.0, 1.0);
            }
        `;

        // BoxExpress palette: deep navy → electric blue (#2F7BFF) → dark indigo
        // Removed all purple/teal. Kept the vortex math intact.
        const fsSource = `
            precision mediump float;
            varying vec2 vUv;
            uniform float u_time;
            uniform float u_ratio;
            uniform vec2 u_pointer_position;
            uniform float u_scroll_progress;

            vec2 rotate(vec2 uv, float th) {
                return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
            }

            float neuro_shape(vec2 uv, float t, float p) {
                vec2 sine_acc = vec2(0.);
                vec2 res = vec2(0.);
                float scale = 8.;
                for (int j = 0; j < 15; j++) {
                    uv = rotate(uv, 1.);
                    sine_acc = rotate(sine_acc, 1.);
                    vec2 layer = uv * scale + float(j) + sine_acc - t;
                    sine_acc += sin(layer) + 2.4 * p;
                    res += (.5 + .5 * cos(layer)) / scale;
                    scale *= 1.2;
                }
                return res.x + res.y;
            }

            void main() {
                vec2 uv = .5 * vUv;
                uv.x *= u_ratio;
                vec2 pointer = vUv - u_pointer_position;
                pointer.x *= u_ratio;
                float p = clamp(length(pointer), 0., 1.);
                p = .5 * pow(1. - p, 2.);
                float t = .001 * u_time;

                float noise = neuro_shape(uv, t, p);
                noise = 1.2 * pow(noise, 3.);
                noise += pow(noise, 10.);
                noise = max(0., noise - 0.5);
                noise *= (1. - length(vUv - .5));

                // BoxExpress blue: rgb(47,123,255) = vec3(0.184, 0.482, 1.0)
                // Base: very dark navy, accent: electric blue
                vec3 base  = vec3(0.04,  0.08, 0.22);   // deep navy
                vec3 blue  = vec3(0.184, 0.48, 1.0);    // #2F7BFF
                vec3 bright = vec3(0.35,  0.62, 1.0);   // lighter blue for peaks

                float wave = 0.5 + 0.5 * sin(2.0 * u_scroll_progress + 1.2);
                vec3 color = mix(base, blue, wave * 0.6 + 0.2);
                color += bright * sin(2.0 * u_scroll_progress + 1.5) * 0.12;
                color = color * noise;

                gl_FragColor = vec4(color, noise * 0.85);
            }
        `;

        const compileShader = (src, type) => {
            const s = gl.createShader(type);
            gl.shaderSource(s, src);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
                console.error(gl.getShaderInfoLog(s));
                gl.deleteShader(s);
                return null;
            }
            return s;
        };

        const vs = compileShader(vsSource, gl.VERTEX_SHADER);
        const fs = compileShader(fsSource, gl.FRAGMENT_SHADER);
        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
        gl.useProgram(program);

        // Alpha blending so background shows through where noise=0
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

        const pos = gl.getAttribLocation(program, 'a_position');
        gl.enableVertexAttribArray(pos);
        gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

        const uTime     = gl.getUniformLocation(program, 'u_time');
        const uRatio    = gl.getUniformLocation(program, 'u_ratio');
        const uPointer  = gl.getUniformLocation(program, 'u_pointer_position');
        const uScroll   = gl.getUniformLocation(program, 'u_scroll_progress');

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio, 1.5);
            canvas.width  = window.innerWidth  * dpr;
            canvas.height = window.innerHeight * dpr;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform1f(uRatio, canvas.width / canvas.height);
        };
        resize();
        window.addEventListener('resize', resize);

        const render = () => {
            pointer.current.x += (pointer.current.tX - pointer.current.x) * 0.2;
            pointer.current.y += (pointer.current.tY - pointer.current.y) * 0.2;

            gl.uniform1f(uTime, performance.now());
            gl.uniform2f(uPointer,
                pointer.current.x / window.innerWidth,
                1 - pointer.current.y / window.innerHeight
            );
            gl.uniform1f(uScroll, window.pageYOffset / (2 * window.innerHeight));
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            rafRef.current = requestAnimationFrame(render);
        };
        render();

        const onMove = (e) => { pointer.current.tX = e.clientX; pointer.current.tY = e.clientY; };
        const onTouch = (e) => {
            if (e.touches[0]) { pointer.current.tX = e.touches[0].clientX; pointer.current.tY = e.touches[0].clientY; }
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('touchmove', onTouch, { passive: true });

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('touchmove', onTouch);
            cancelAnimationFrame(rafRef.current);
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0 }}
            aria-hidden="true"
        />
    );
}
