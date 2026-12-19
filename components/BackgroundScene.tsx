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

// The same SVG stays mounted behind every route, including the footer.
const constellations = [
  // Cassiopeia
  { x: "7%", y: "20%", points: [[-85,-46], [-53,12], [-5,-14], [17,38], [85,7]] },
  // Ursa Major
  { x: "91%", y: "24%", points: [[-100,23], [-60,-13], [-24,-14], [20,-3], [46,42], [98,31], [86,-29], [20,-3]] },
  // Lyra
  { x: "53%", y: "23%", points: [[-46,-62], [-24,-24], [17,-38], [46,20], [3,40], [-24,-24]] },
  // Corona Borealis
  { x: "8%", y: "80%", points: [[-78,-36], [-64,-1], [-32,30], [9,37], [42,20], [60,-6], [68,-46]] },
  // Cygnus
  { x: "93%", y: "79%", points: [[-77,50], [-12,1], [20,-22], [54,-57]], branch: [[-79,-38], [-41,-27], [-12,1], [21,37], [65,57]] },
];

function Constellations() {
  return constellations.map(({ x, y, points, branch = [] }, i) => {
    const stars = [...points, ...branch].filter(([x, y], index, all) =>
      all.findIndex(([a, b]) => x === a && y === b) === index);
    const path = [points, branch].filter(line => line.length).map(line => "M" + line.join(" ")).join("");
    return (
      <svg key={x} x={x} y={y} width="1" height="1" overflow="visible">
        <g className="constellation" style={{ animationDelay: `-${i * 3}s` }}>
          <path d={path} fill="none" stroke="currentColor" strokeOpacity=".34" strokeWidth=".85" />
          <path className="trace" d={path} pathLength="1" fill="none" stroke="currentColor" />
          {stars.map(([cx, cy], j) => (
            <g key={j}>
              <circle cx={cx} cy={cy} r={j ? 5 : 10} fill="url(#starlight)" />
              <circle cx={cx} cy={cy} r={j ? 1.6 : 2.25} fill="#edf6ff" />
            </g>
          ))}
        </g>
      </svg>
    );
  });
}

export default function BackgroundScene() {
  return (
    <svg className="sky" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="starlight">
          <stop stopColor="currentColor" stopOpacity=".65" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <pattern id="stars" width="800" height="800" patternUnits="userSpaceOnUse">
          <g stroke="currentColor" strokeLinecap="round">
            <path d={stars.slice(0, 260).join("")} opacity=".27" strokeWidth=".8" />
            <path d={stars.slice(260, 380).join("")} opacity=".5" strokeWidth="1" />
            <path d={stars.slice(380).join("")} opacity=".85" strokeWidth="1.45" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#stars)" opacity=".78" />
      <Constellations />
    </svg>
  );
}
