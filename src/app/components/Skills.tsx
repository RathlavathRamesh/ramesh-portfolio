import { skills } from "../constants/skills";

export default function Skills() {
  return (
    <dl className="skills" id="skills">
      {skills.map(([area, stack]) => (
        <div key={area}>
          <dt>{area}</dt>
          <dd>{stack}</dd>
        </div>
      ))}
    </dl>
  );
}
