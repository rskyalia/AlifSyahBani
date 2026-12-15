import {
  AmbientLight, BufferGeometry, DirectionalLight, Group, Line,
  LineBasicMaterial, LineDashedMaterial, MathUtils, Mesh, OrthographicCamera,
  PlaneGeometry, Scene, ShaderMaterial, Vector3, WebGLRenderer, type MeshStandardMaterial,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { createOrbiter } from "./orbiter";

const { lerp, clamp } = MathUtils;

function flightPath(dashed: boolean) {
  const vertices = Array.from({ length: 513 }, (_, i) => {
    const t = Math.PI * i / 256;
    return new Vector3(Math.cos(t), Math.sin(t), 0);
  });
  const material = dashed
    ? new LineDashedMaterial({ color: 0x95bfff, dashSize: 4, gapSize: 6, opacity: 0.48 })
    : new LineBasicMaterial({ color: 0x74e7ff, opacity: 0.68 });
  material.transparent = true;
  material.depthWrite = false;
  const path = new Line(new BufferGeometry().setFromPoints(vertices), material);
  path.computeLineDistances();
  return path;
}

// A thin blue halo fades away from the apparent edge of the lunar disc.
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
        float d = max(0., length(p) - .996);
        float light = max(0., dot(normalize(p), normalize(vec2(-.55, .9))));
        vec3 color = mix(vec3(.09,.36,.97), vec3(.46,.93,1.), exp(-d * 42.));
        float strength = .68 * exp(-d * 24.) + .44 * exp(-d * 105.);
        gl_FragColor = vec4(color, pow(light, 4.) * strength);
      }`,
  });
  return new Mesh(new PlaneGeometry(2.8, 2.8), material);
}

export async function createMoon(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const response = await fetch("/models/moon.glb", { signal });
  if (!response.ok) throw new Error("Moon asset unavailable");
  const { scene: moon } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "");
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 1, 20000);
  camera.position.z = 9000;
  const sunlight = new DirectionalLight(0xbddeff, 5.6);
  sunlight.position.set(-4, 6, -5.5);
  const rim = new DirectionalLight(0x73dfff, 15);
  rim.position.set(-2, 3, -10);
  const fill = new DirectionalLight(0x628afa, 0.38);
  fill.position.set(0, 0, 1);

  const orbit = new Group();
  const path = flightPath(false);
  const guide = flightPath(true);
  const glow = halo();
  const satellite = createOrbiter();
  // Light the spacecraft independently of the night side of the Moon.
  const foreground = new Scene();
  const key = new DirectionalLight(0xe4f5ff, 4.2);
  key.position.set(-3, 6, 4);
  const bounce = new AmbientLight(0xacc9ff, 1.1);
  foreground.add(satellite, key, bounce);
  orbit.add(path, guide);
  scene.add(moon, orbit, glow, sunlight, rim, fill,
    new AmbientLight(0x729aff, 0.21));

  function dispose() {
    for (const layer of [scene, foreground]) layer.traverse((mesh) => {
      if (!(mesh instanceof Mesh || mesh instanceof Line)) return;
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
  moon.traverse((mesh) => {
    if (!(mesh instanceof Mesh)) return;
    const material = mesh.material as MeshStandardMaterial;
    material.normalScale.multiplyScalar(0.62);
    for (const map of [material.map, material.normalMap]) {
      if (map) map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    }
  });
  renderer.autoClear = false;
  let frame = 0;
  let last = 0;
  let playing = false;
  let visible = false;
  let dragging = false;
  let angle = 1.72;
  let tilt = 0;
  let time = 0;
  let zoom = 0;
  let target = 0;
  let width = 0;
  let height = 0;
  const marker = canvas.parentElement?.querySelector<HTMLElement>(".orbit-label");

  function draw() {
    const mobile = width <= 740;
    // One world unit corresponds to one CSS pixel. Track the spacecraft from
    // just above the limb, then pull out and incline the orbital plane.
    const near = mobile ? width * 1.21 : width * 0.88;
    const far = mobile ? Math.min(width * 0.29, 116) : Math.min(width * 0.155, height * 0.235);
    const radius = lerp(near, far, zoom);
    const horizon = mobile ? height - 170 : height * 0.45;
    const centerX = width * (mobile ? lerp(0.87, 0.5, zoom) : lerp(1.075, 0.765, zoom));
    const centerY = lerp(horizon + near, mobile ? height - 192 : height * 0.51, zoom);
    moon.position.set(centerX, height - centerY, 0);
    moon.scale.setScalar(radius / 50);
    moon.rotation.x = tilt - 0.35;
    moon.rotation.y = angle;
    sunlight.position.z = lerp(-5.5, 0.8, zoom);
    rim.intensity = lerp(9, 6, zoom);
    glow.position.copy(moon.position);
    glow.position.z = -radius;
    glow.scale.setScalar(radius);

    const altitude = lerp(mobile ? 97 : height * 0.234, far * 0.49, zoom);
    const distance = radius + altitude;
    orbit.position.copy(moon.position);
    orbit.rotation.set(lerp(0.12, 1.11, zoom), 0, 0.47 * zoom, "ZXY");
    path.scale.setScalar(distance);
    guide.scale.setScalar(distance + lerp(32, 12, zoom));
    if (guide.material instanceof LineDashedMaterial) guide.material.scale = distance;
    // Delay the phase change until the camera has room for the full orbit.
    const phase = lerp(mobile ? 1.83 : 1.88, 0.51, zoom ** 2.5) + Math.sin(time * 0.18) * 0.043;
    satellite.position.set(Math.cos(phase), Math.sin(phase), 0)
      .multiplyScalar(distance).applyEuler(orbit.rotation).add(orbit.position);
    satellite.rotation.set(0.38 + Math.sin(time * 0.3) * 0.09, -0.56, -0.36 + zoom * 0.7, "ZXY");
    satellite.scale.setScalar(lerp(mobile ? 16 : clamp(width * 0.021, 20, 40), far * 0.066, zoom));
    if (marker) {
      marker.style.left = satellite.position.x + "px";
      marker.style.top = height - satellite.position.y + "px";
    }
    renderer.clear();
    renderer.render(scene, camera);
    renderer.render(foreground, camera);
  }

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
