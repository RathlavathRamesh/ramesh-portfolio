import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import { certifications } from "../constants/certifications";

export default function Certifications() {
  return (
    <details className="credentials" id="certifications">
      <summary>
        Certificates & training <FiPlus />
      </summary>
      {certifications.map(({ title, issuer, link }) => (
        <a key={title} href={link} target="_blank" rel="noreferrer">
          <span>
            {title}
            <small>{issuer}</small>
          </span>
          <FiArrowUpRight />
        </a>
      ))}
    </details>
  );
}
