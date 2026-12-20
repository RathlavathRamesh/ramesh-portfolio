import { FiDownload } from "react-icons/fi";
import { experiences } from "../constants/experiences";
import { resume } from "../constants/contact";

export default function Experience() {
  return (
    <section id="experience" className="band" aria-labelledby="experience-title">
      <div className="shell section split">
        <div className="section-head">
          <h2 id="experience-title">
            Experience<span>.</span>
          </h2>
          <a className="inline-link" href={resume} download>
            <FiDownload /> Download resume
          </a>
        </div>
        <ol className="timeline">
          {experiences.map(({ role, company, dates, description }) => (
            <li key={role}>
              <div className="period">
                <span>{company}</span>
                <span className="dates">{dates}</span>
              </div>
              <h3>{role}</h3>
              {description.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
