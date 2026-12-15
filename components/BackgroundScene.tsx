// A fixed seed keeps the star field identical across server renders.
function starField() {
  let seed = 7123;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const stars = Array.from({ length: 410 }, () => {
    const x = Math.round(random() * 800);
    const y = Math.round(random() * 800);
    const size = random() ** 5;
    return `M${x} ${y}h${(size * 1.2 + 0.2).toFixed(1)}`;
  });
  return stars;
}

const stars = starField();

export default function BackgroundScene() {
  return (
    <svg className="sky" width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id="stars" width="800" height="800" patternUnits="userSpaceOnUse">
          <g stroke="currentColor" strokeLinecap="round">
            <path d={stars.slice(0, 260).join("")} opacity=".27" strokeWidth=".8" />
            <path d={stars.slice(260, 380).join("")} opacity=".5" strokeWidth="1" />
            <path d={stars.slice(380).join("")} opacity=".85" strokeWidth="1.45" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#stars)" />
    </svg>
  );
}
