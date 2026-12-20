import type { Project } from "../constants/projects";

// Deterministic SVG illustrations keep the project gallery independent of remote images.
function Radar() {
  return (
    <g transform="translate(300 130)" stroke="currentColor">
      {[35, 68, 101, 133, 166, 200, 237, 274].map((r) => (
        <circle
          key={r}
          r={r}
          opacity={r < 160 ? 0.42 : 0.13}
          strokeDasharray={r === 68 ? "3 3" : undefined}
        />
      ))}
      {Array.from({ length: 60 }, (_, i) => (
        <path
          key={i}
          d={i % 5 ? "M0 -127V-132" : "M0 -120V-133"}
          opacity=".7"
          transform={`rotate(${i * 6})`}
        />
      ))}
      <path
        d="M-300 0H300M0 -130V130M-133 -133L133 133M-133 133L133 -133"
        opacity=".3"
        strokeDasharray="3 5"
      />
      <g className="sweep">
        <path d="M0 0L-43 -126A133 133 0 0 1 122 -53Z" fill="url(#beam)" stroke="none" />
        <path d="M0 0L122 -53" strokeWidth="1.6" />
      </g>
      {[
        [0, 0],
        [-61, 38],
        [-107, -45],
        [64, -37],
        [30, 75],
        [145, 50],
        [-25, -68],
        [184, -91],
        [-156, 78],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="12" opacity=".22" />
          <circle r="7" opacity=".35" />
          <circle r="3" fill="currentColor" className="glow" />
        </g>
      ))}
    </g>
  );
}

function Voice() {
  return (
    <g stroke="currentColor">
      {Array.from({ length: 25 }, (_, i) => (
        <path
          key={i}
          strokeWidth=".9"
          opacity=".34"
          d={`M-25 130 Q70 ${118 - i * 3} 167 130 T300 130 Q369 ${-10 + i * 10} 438 130 T630 130`}
        />
      ))}
      {Array.from({ length: 101 }, (_, i) => {
        const x = i * 6;
        const height = Math.round(
          4 +
            108 *
              Math.exp(-(((x - 300) / 120) ** 2)) *
              (0.35 + 0.65 * Math.abs(Math.sin(i * 0.38) * Math.cos(i * 0.09))),
        );
        return (
          <path
            key={i}
            d={`M${x} ${130 - height}v${2 * height}`}
            strokeWidth="3"
            strokeLinecap="round"
            opacity={0.2 + height / 140}
          />
        );
      })}
      <path d="M0 130H600" className="glow" />
    </g>
  );
}

function Network() {
  return (
    <g stroke="currentColor" transform="translate(300 125)">
      {[-180, -120, -60, 0, 60, 120, 180].map((x, i) => {
        const gaps = [2, 3, 4, 5, 4, 3, 2][i];
        return (
          <g key={x}>
            {Array.from({ length: gaps * 2 + 1 }, (_, idx) => {
              const y = (idx - gaps) * 21;
              return (
                <g key={idx}>
                  {i < 6 &&
                    [-2, -1, 0, 1, 2].map(
                      (j) =>
                        Math.abs(idx - gaps + j) <= (i < 3 ? gaps + 1 : gaps - 1) && (
                          <path
                            key={j}
                            d={`M${x} ${y}l60 ${j * 21}`}
                            strokeOpacity={j === 0 ? 0.38 : 0.18}
                          />
                        ),
                    )}
                  <circle
                    cx={x}
                    cy={y}
                    r="3.2"
                    fill={i % 3 === 0 ? "currentColor" : "#30264c"}
                    className={idx === gaps ? "glow" : undefined}
                  />
                </g>
              );
            })}
          </g>
        );
      })}
      <path className="glow" d="M-180 21l60 -42 60 21 60 -21 60 42 60 0 60 -21" strokeWidth="2" />
    </g>
  );
}

function MapPin() {
  return (
    <g stroke="currentColor">
      {Array.from({ length: 30 }, (_, i) => (
        <path
          key={i}
          opacity=".4"
          transform={`translate(0 ${i * 12 - 175})`}
          d={`M-40 190 Q45 ${130 + i * 2} 116 150 T245 ${80 + i * 3} Q320 ${i * 2} 402 109 T640 95`}
        />
      ))}
      <g transform="translate(300 155)">
        {[21, 42, 67, 98].map((r) => (
          <ellipse key={r} rx={r} ry={r * 0.4} opacity={1 - r / 140} />
        ))}
        <path
          d="M0 0C-14 -21 -32 -39 -32 -58a32 32 0 1 1 64 0Q32 -39 0 0Z"
          fill="#09242c"
          strokeWidth="2"
        />
        <circle cy="-58" r="11" fill="currentColor" className="glow" />
      </g>
    </g>
  );
}

export default function ProjectArt({ id }: { id: Project["id"] }) {
  return (
    <div aria-hidden="true" className={"art " + id}>
      <svg viewBox="0 0 600 260" fill="none">
        {id === "radar" && (
          <>
            <defs>
              <linearGradient id="beam">
                <stop stopColor="currentColor" stopOpacity="0" />
                <stop offset="1" stopColor="currentColor" stopOpacity=".65" />
              </linearGradient>
            </defs>
            <Radar />
          </>
        )}
        {id === "voice" && <Voice />}
        {id === "ego" && <Network />}
        {id === "raksha" && <MapPin />}
      </svg>
    </div>
  );
}
