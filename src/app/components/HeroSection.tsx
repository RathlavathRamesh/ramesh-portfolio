import Image from "next/image";
import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import {
  SiDocker,
  SiFastapi,
  SiGithub,
  SiHuggingface,
  SiLinkedin,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiTypescript,
} from "react-icons/si";
import { profiles } from "../constants/contact";

const stack = [
  ["Python", SiPython],
  ["PyTorch", SiPytorch],
  ["Hugging Face", SiHuggingface],
  ["FastAPI", SiFastapi],
  ["PostgreSQL", SiPostgresql],
  ["Docker", SiDocker],
  ["Next.js", SiNextdotjs],
  ["TypeScript", SiTypescript],
] as const;

function Portrait() {
  return (
    <div className="portrait">
      <div className="field" />
      <svg className="orbits" viewBox="0 0 720 690" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="lines" x1="0" y1="0" x2="1" y2=".7">
            <stop stopColor="currentColor" stopOpacity=".08" />
            <stop offset=".33" stopColor="currentColor" stopOpacity=".95" />
            <stop offset=".55" stopColor="currentColor" stopOpacity=".4" />
            <stop offset=".9" stopColor="currentColor" stopOpacity=".98" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".12" />
          </linearGradient>
          {/* Keep the portrait as supplied. Only its black backdrop is clipped at display time. */}
          <clipPath id="silhouette" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.00090744 .00070077)"
              d="M0 1427V1129 Q170 1073 295 1020 Q320 1008 362 956L362 916 Q326 861 307 766 C276 764 264 701 255 666 C220 565 270 584 294 619 C282 560 232 423 236 390 Q243 329 311 226 Q389 141 543 134 Q693 137 770 238 Q866 334 841 450 L816 611 Q882 549 867 641 Q844 768 790 765 Q779 848 753 887 L758 951 Q791 999 826 1021 Q937 1064 1102 1117V1427Z"
            />
          </clipPath>
        </defs>
        <g className="rings" stroke="url(#lines)" strokeWidth=".95">
          {Array.from({ length: 46 }, (_, i) => (
            <ellipse
              key={i}
              cx="361"
              cy="345"
              rx={337 - i * 1.85}
              ry={167 + i * 2.8}
              transform={`rotate(${-38 + i * 0.96} 361 345)`}
            />
          ))}
        </g>
        <g stroke="currentColor" opacity=".5">
          <path d="M94 143h14m-7-7v14m525 289h14m-7-7v14M551 67h10m-5-5v10M42 381h9m-4.5-4.5v9" />
        </g>
      </svg>
      <Image
        className="headshot"
        src="/ramesh.webp"
        width={1102}
        height={1427}
        unoptimized
        preload
        alt="Ramesh Nayak Rathlavath"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section id="home" aria-labelledby="name">
        <div className="shell hero">
          <div className="hero-copy">
            <div className="status">
              <span />
              Open to opportunities
            </div>
            <h1 id="name">
              Ramesh Nayak
              <br />
              Rathlavath<span>.</span>
            </h1>
            <p className="intro">
              <strong>AI Engineer at Centific.</strong> I build multi&#8209;agent systems,
              real&#8209;time voice AI and tools that trace where agents fail.
            </p>
            <div className="actions">
              <a href="#projects" className="btn primary">
                View projects <FiArrowDownRight />
              </a>
              <a href="#contact" className="btn">
                Get in touch <FiArrowUpRight />
              </a>
            </div>
            <div className="socials">
              <a href={profiles.GitHub} aria-label="GitHub" target="_blank" rel="noreferrer">
                <SiGithub aria-hidden="true" />
              </a>
              <a href={profiles.LinkedIn} aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <SiLinkedin aria-hidden="true" />
              </a>
              <a
                href={profiles["Hugging Face"]}
                aria-label="Hugging Face"
                target="_blank"
                rel="noreferrer"
              >
                <SiHuggingface aria-hidden="true" />
              </a>
              <span>
                <FiMapPin /> Hyderabad, India
              </span>
            </div>
          </div>
          <Portrait />
        </div>
      </section>
      <div className="stack">
        <ul aria-label="Technologies I use" className="shell">
          {stack.map(([label, Icon]) => (
            <li key={label}>
              <Icon aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
