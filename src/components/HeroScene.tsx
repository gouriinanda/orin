import React, { useEffect, useRef, useState } from 'react';

/**
 * Wind animation for the hero illustration. All layers are cut from hero-art.jpg,
 * so the artwork itself is unchanged; the shader only moves its pixels.
 * Tune the motion with the numbers marked in the fragment shader.
 */
const LAYERS = ['hero-plate.jpg', 'hero-clouds.webp', 'hero-tree.webp', 'hero-waves.webp'];

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform sampler2D plate, clouds, tree, waves;
uniform vec2 canvas;
uniform float t;
const vec2 ART = vec2(1152.0, 864.0);

vec4 cloud(vec2 p, vec2 lo, vec2 hi, vec2 offset, float id) {
  vec2 q = p - offset;
  if (any(lessThan(q, lo)) || any(greaterThan(q, hi))) return vec4(0.0);
  if (id < 0.5 && q.x > 680.0 && q.y < 240.0) return vec4(0.0);
  return texture2D(clouds, q / ART);
}

vec3 over(vec3 base, vec4 top) { return top.rgb + base * (1.0 - top.a); }

void main() {
  // same crop as object-cover + object-right-bottom
  float s = max(canvas.x / ART.x, canvas.y / ART.y);
  vec2 screen = vec2(gl_FragCoord.x, canvas.y - gl_FragCoord.y);
  vec2 p = ART - (canvas - screen) / s;

  vec3 c = texture2D(plate, p / ART).rgb;

  // clouds: drift distance in art pixels, then speed
  c = over(c, cloud(p, vec2(395.0, 190.0), vec2(730.0, 305.0), vec2(22.0 * sin(t * 0.32), 2.0 * sin(t * 0.7)), 0.0));
  c = over(c, cloud(p, vec2(690.0, 125.0), vec2(965.0, 245.0), vec2(11.0 * sin(t * 0.41 + 2.0), 1.5 * sin(t * 0.6 + 1.0)), 1.0));
  c = over(c, cloud(p, vec2(435.0, 370.0), vec2(740.0, 480.0), vec2(28.0 * sin(t * 0.27 + 4.0), 2.0 * sin(t * 0.8 + 3.0)), 2.0));

  // bonsai: the trunk base stays put, the far branches move most
  float gust = 0.7 + 0.3 * sin(t * 0.7) * sin(t * 0.23 + 1.0);
  float reach = max((470.0 - p.y) / 270.0, (1080.0 - p.x) / 380.0);
  float w = clamp(reach, 0.0, 1.0) * smoothstep(480.0, 410.0, p.y);
  w *= w * (3.0 - 2.0 * w);
  vec2 bend = w * gust * vec2(6.0 * sin(t * 1.5) + 3.0 * sin(t * 2.3 + p.y * 0.02),
                              4.5 * sin(t * 1.8 + p.x * 0.012));
  bend += w * gust * 1.1 * vec2(sin(t * 6.0 + p.y * 0.11), cos(t * 5.0 + p.x * 0.09)); // needle flutter
  c = over(c, texture2D(tree, (p - bend) / ART));

  // waves: a swell travelling left to right
  float depth = smoothstep(670.0, 760.0, p.y);
  vec2 swell = vec2(10.0 * sin(t * 0.9 + p.x * 0.006 - p.y * 0.025),
                    mix(4.0, 8.0, depth) * sin(p.x * 0.017 - t * 1.5 + p.y * 0.018));
  c = over(c, texture2D(waves, (p - swell) / ART));

  gl_FragColor = vec4(c, 1.0);
}
`;

export const HeroScene: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    // No canvas, reduced motion or no WebGL: the static image underneath stays visible.
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    const uCanvas = gl.getUniformLocation(program, 'canvas');
    const uTime = gl.getUniformLocation(program, 't');
    let frame = 0;
    let cancelled = false;
    let visible = true;

    const draw = (ms: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uCanvas, w, h);
      gl.uniform1f(uTime, ms / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = visible ? requestAnimationFrame(draw) : 0;
    };

    // Stop drawing while the hero is scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && canvas.dataset.loaded) frame = requestAnimationFrame(draw);
    });
    observer.observe(canvas);

    Promise.all(
      LAYERS.map(async (name) => {
        const image = new Image();
        image.src = `/images/${name}`;
        await image.decode();
        return image;
      })
    )
      .then((images) => {
        if (cancelled) return;
        images.forEach((image, i) => {
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.uniform1i(gl.getUniformLocation(program, ['plate', 'clouds', 'tree', 'waves'][i]), i);
        });
        canvas.dataset.loaded = 'true';
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
        setReady(true);
      })
      .catch(() => {}); // keep the static image

    const onLost = () => setReady(false);
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ ...style, opacity: ready ? 1 : 0 }}
      className={className}
    />
  );
};
