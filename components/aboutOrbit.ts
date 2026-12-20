import { gsap } from "gsap";
import { EllipseCurve, Group, MathUtils, Object3D, Vector2 } from "three";

// Project the Three.js scene onto the existing HTML elements. CSS perspective
// keeps the glass and text sharp at any DPR without a full-screen WebGL buffer.
export function animateOrbit(stage: HTMLElement) {
  // Match the SVG ellipse's viewBox. The moon passes behind the portrait.
  const moon = stage.querySelector<HTMLElement>(".orbit-moon")!;
  const orbit = new EllipseCurve(400, 400, 407, 187, 0, 2 * Math.PI, false, MathUtils.degToRad(-28));
  const position = new Vector2();
  const group = new Group();
  const bodies = Array.from(stage.querySelectorAll<HTMLElement>(".about-orbit > span"), el => {
    const object = new Object3D();
    group.add(object);
    return { el, object, x: 0, y: 0 };
  });
  const aim = { x: 0, y: 0 };
  let width = 0;
  let elapsed = 0;
  let visible = false;

  function measure() {
    width = stage.clientWidth;
    for (const body of bodies) {
      body.x = body.el.offsetLeft - width / 2;
      body.y = body.el.offsetTop - stage.clientHeight / 2;
    }
  }

  function point(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const rect = stage.getBoundingClientRect();
    aim.x = (event.clientX - rect.left) / rect.width - 0.5;
    aim.y = (event.clientY - rect.top) / rect.height - 0.5;
  }
  function reset() {
    aim.x = aim.y = 0;
  }

  function render(_time: number, delta: number) {
    const dt = Math.min(delta / 1000, 0.05);
    elapsed += dt;
    const phase = elapsed * 0.6;
    orbit.getPoint((0.905 + elapsed / 48) % 1, position);
    const dx = (position.x / 800 - 0.835) * width;
    const dy = (position.y - 820 * 0.17) * width / 800;
    moon.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    group.rotation.x = MathUtils.damp(group.rotation.x, -aim.y * 0.36, 5, dt);
    group.rotation.y = MathUtils.damp(group.rotation.y, aim.x * 0.36, 5, dt);
    group.rotation.z = Math.sin(phase * 0.5) * 0.032;
    bodies.forEach(({ object, x, y }, i) => {
      const t = phase + i * 1.7;
      object.position.set(x + Math.cos(t) * width * 0.009,
        y + Math.sin(t) * width * 0.014, Math.sin(t) * width * 0.045);
      object.rotation.set(Math.cos(t) * 0.07, Math.sin(t) * 0.12, 0);
    });
    group.updateMatrixWorld();
    for (const { el, object, x, y } of bodies) {
      // Positions are relative to each card's CSS anchor, in screen coordinates.
      const matrix = object.matrixWorld.elements.slice();
      matrix[12] -= x;
      matrix[13] -= y;
      el.style.transform = `matrix3d(${matrix.join(",")})`;
    }
  }

  function sync() {
    if (visible && !document.hidden) gsap.ticker.add(render);
    else gsap.ticker.remove(render);
  }
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const size = new ResizeObserver(measure);
  measure();
  size.observe(stage);
  viewport.observe(stage);
  document.addEventListener("visibilitychange", sync);
  stage.addEventListener("pointermove", point);
  stage.addEventListener("pointerleave", reset);
  return () => {
    size.disconnect();
    viewport.disconnect();
    gsap.ticker.remove(render);
    document.removeEventListener("visibilitychange", sync);
    stage.removeEventListener("pointermove", point);
    stage.removeEventListener("pointerleave", reset);
    moon.style.removeProperty("transform");
    bodies.forEach(({ el }) => el.style.removeProperty("transform"));
  };
}
