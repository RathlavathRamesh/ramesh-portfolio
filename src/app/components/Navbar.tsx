"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { resume } from "../constants/contact";

const sections = ["Home", "Projects", "Experience", "About", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const blocks = sections.map((section) => document.getElementById(section.toLowerCase())!);
    function update() {
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      const current = blocks.filter((b) => b.getBoundingClientRect().top <= 135).pop();
      setActive(bottom ? "contact" : (current?.id ?? "home"));
    }
    function close(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        menu.current.focus();
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", close);
    };
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("rn-theme", theme);
    } catch {
      /* Session-only preference. */
    }
  }

  return (
    <header
      className="header"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
          setOpen(false);
      }}
    >
      <div className="shell topbar">
        <a
          className="brand"
          href="#home"
          aria-label="Ramesh Nayak Rathlavath, home"
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 70 36" width="60" height="32" aria-hidden="true">
            <path
              fill="currentColor"
              d="M2 33V3h15c14 0 15 19 3 20l9 10h-9L8.8 17H17a3.8 3.8 0 0 0 0-7.6H9V33ZM30 33V3h6.3L51 21.5V3h6.8v30h-6.3L36.8 14.5V33Z"
            />
            <circle cx="65" cy="29.5" r="3.8" fill="var(--accent)" />
          </svg>
        </a>
        <div className="nav-actions">
          <button className="theme icon-btn" aria-label="Toggle color theme" onClick={toggleTheme}>
            <FiSun className="sun" />
            <FiMoon className="moon" />
          </button>
          <a className="resume-link" href={resume} target="_blank" rel="noreferrer">
            Resume <FiArrowUpRight />
          </a>
          <button
            className="menu icon-btn"
            ref={menu}
            aria-controls="nav"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav id="nav" aria-label="Main" className={open ? "expanded" : ""}>
          {sections.map((label) => {
            const id = label.toLowerCase();
            return (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            );
          })}
        </nav>
      </div>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
    </header>
  );
}
