import { FiArrowUp } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="shell">
      <span>© {new Date().getFullYear()} Ramesh Nayak Rathlavath</span>
      <a className="inline-link" href="#home">
        Back to top <FiArrowUp />
      </a>
    </footer>
  );
}
