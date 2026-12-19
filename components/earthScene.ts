import {
  AmbientLight, DirectionalLight, MathUtils, Mesh, OrthographicCamera,
  PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer, type MeshStandardMaterial,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const { lerp, clamp } = MathUtils;

// A thin blue halo fades away from the apparent edge of the planet.
function halo() {
  const material = new ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `
      varying vec2 p;
      void main() {
        p = (uv - 0.5) * 2.8;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec2 p;
      void main() {
        float edge = length(p) - .999;
        float d = abs(edge);
        float light = max(0., normalize(p).y);
        vec3 color = mix(vec3(.09,.34,.85), vec3(.72,.88,1.), exp(-d * 48.));
        float strength = .64 * exp(-d * (edge > 0. ? 29. : 12.));
        strength += .41 * exp(-d * 94.);
        gl_FragColor = vec4(color, pow(light, 2.) * strength);
      }`,
  });
  return new Mesh(new PlaneGeometry(2.8, 2.8), material);
}

export async function createEarth(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const response = await fetch("/models/earth.glb", { signal });
  if (!response.ok) throw new Error("Earth asset unavailable");
  const { scene: earth } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "");
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 1, 20000);
  camera.position.z = 9000;
  const sunlight = new DirectionalLight(0xebf5ff, 4.45);
  const rim = new DirectionalLight(0x75caff, 6);
  rim.position.set(0, 3, -10);
  const fill = new DirectionalLight(0x709afc, 0.36);
  fill.position.set(0, 0, 1);

  const moon = earth.getObjectByName("Moon");
  if (!(moon instanceof Mesh)) throw new Error("Moon mesh unavailable");
  // Keep the sunlit lunar surface silver under Earth's blue fill light.
  moon.material.color.setRGB(1.8, 1.65, 1.5);
  const glow = halo();
  glow.renderOrder = 1;
  // Reparent the Moon so dragging Earth leaves it in the sky.
  scene.add(earth, moon, glow, sunlight, rim, fill,
    new AmbientLight(0x7199ff, 0.14));

  function dispose() {
    scene.traverse((mesh) => {
      if (!(mesh instanceof Mesh)) return;
      const material = mesh.material as MeshStandardMaterial;
      for (const map of [material.map, material.normalMap]) {
        if (typeof ImageBitmap !== "undefined" && map?.image instanceof ImageBitmap) map.image.close();
        map?.dispose();
      }
      material.dispose();
      mesh.geometry.dispose();
    });
  }
  if (signal.aborted) {
    dispose();
    return;
  }

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  scene.traverse((mesh) => {
    if (!(mesh instanceof Mesh)) return;
    const material = mesh.material as MeshStandardMaterial;
    if (material.name === "Clouds") {
      material.opacity = 0.91;
      material.depthWrite = false;
    }
    for (const map of [material.map, material.normalMap]) {
      if (map) map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    }
  });
  let frame = 0;
  let last = 0;
  let playing = false;
  let visible = false;
  let dragging = false;
  let angle = -2.1;
  let tilt = 0;
  let time = 0;
  let zoom = 0;
  let target = 0;
  let width = 0;
  let height = 0;

  const draw = () => {
    // Solve for the radius from the width and the drop of the horizon at each edge.
    const drop = Math.min(height * 0.25, width * 0.19);
    const near = Math.min(width * 1.65, width ** 2 / (8 * drop) + drop / 2);
    const far = Math.min(width * 0.31, height * 0.21);
    const radius = lerp(near, far, zoom);
    const horizon = Math.max(width <= 880 ? 112 : 134, height * 0.2);
    const centerX = width / 2;
    const wideCenterY = height * 0.405;
    const centerY = lerp(horizon + near, wideCenterY, zoom);
    earth.position.set(centerX, height - centerY, 0);
    earth.scale.setScalar(radius / 10);
    earth.rotation.x = tilt - 0.35;
    earth.rotation.y = angle;
    sunlight.position.set(lerp(-1, -4, zoom), 5, lerp(-1.25, 3, zoom));
    rim.intensity = lerp(7, 5, zoom);
    glow.position.copy(earth.position);
    glow.position.z = radius * 1.02;
    glow.scale.setScalar(radius);

    const moonRadius = Math.min(width * 0.054, height * 0.046);
    moon.position.set(
      centerX + lerp(width * 0.36, far * 1.16, zoom) + Math.sin(time * 0.09) * moonRadius * 0.14,
      height - lerp(horizon * 0.94, Math.max(138, wideCenterY - far * 0.92), zoom),
      0,
    );
    moon.scale.setScalar(lerp(moonRadius, far * 0.27, zoom));
    moon.rotation.set(0, -Math.PI / 2 + Math.sin(time * 0.06) * 0.08, 0.16);
    renderer.render(scene, camera);
  };

  function animate(now: number) {
    const elapsed = Math.min(now - last, 80);
    if (elapsed >= 32 || zoom !== target) {
      last = now;
      if (playing && !dragging) {
        time += elapsed / 1000;
        angle += elapsed * 0.000018;
      }
      zoom += (target - zoom) * (1 - Math.exp(-elapsed / 165));
      if (Math.abs(target - zoom) < 0.001) zoom = target;
      draw();
    }
    if (zoom !== target || (playing && !dragging)) frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && (zoom !== target || (playing && !dragging))) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  intersection.observe(canvas);
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    camera.left = 0;
    camera.right = width;
    camera.top = height;
    camera.bottom = 0;
    camera.updateProjectionMatrix();
    const density = Math.min(devicePixelRatio, 1.65, Math.sqrt(3000000 / (width * height)));
    renderer.setSize(width * density, height * density, false);
    draw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let startX = 0, startY = 0, startAngle = 0, startTilt = 0;
  const options = { signal };
  document.addEventListener("visibilitychange", sync, options);
  canvas.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    startAngle = angle;
    startTilt = tilt;
    sync();
  }, options);
  canvas.addEventListener("pointermove", (event) => {
    if (!dragging || !event.isPrimary) return;
    angle = startAngle + (event.clientX - startX) / width * Math.PI;
    tilt = clamp(startTilt + (event.clientY - startY) / height * Math.PI, -1.2, 1.2);
    draw();
  }, options);
  canvas.addEventListener("lostpointercapture", () => {
    dragging = false;
    sync();
  }, options);
  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    intersection.disconnect();
    dispose();
    renderer.dispose();
  }, { once: true });

  return {
    play(value: boolean) {
      playing = value;
      sync();
    },
    setWide(wide: boolean) {
      target = wide ? 1 : 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        zoom = target;
        draw();
      }
      sync();
    },
    rotate(direction: number) {
      angle += direction * Math.PI / 8;
      draw();
    },
  };
}
