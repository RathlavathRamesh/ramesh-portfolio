"use client";

import { useRef } from "react";
import { FiArrowUpRight, FiArrowRight, FiGithub, FiX } from "react-icons/fi";
import { projects, type Project } from "../constants/projects";
import { profiles } from "../constants/contact";
import ProjectArt from "./ProjectArt";

function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = project.id + "-title";
  return (
    <article className="project">
      <ProjectArt id={project.id} />
      <div className="project-copy">
        <span className="eyebrow">{project.area}</span>
        <h3>
          <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            {project.name}
            <span className="arrow">
              <FiArrowUpRight />
            </span>
          </button>
        </h3>
        <p>{project.intro}</p>
        <ul className="tags">
          {project.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="case">
          <div className="case-head">
            <span className="eyebrow">{project.area}</span>
            <button
              className="icon-btn"
              aria-label="Close project"
              onClick={() => dialog.current?.close()}
            >
              <FiX />
            </button>
          </div>
          <h3 id={titleId}>{project.name}</h3>
          <p>{project.context}</p>
          <ol className="flow" aria-label="System flow">
            {project.flow.map((step, i) => (
              <li key={step}>
                {i > 0 && <FiArrowRight aria-hidden="true" />}
                {step}
              </li>
            ))}
          </ol>
          <h4>My contribution</h4>
          <p>{project.work}</p>
          <h4>Outcome</h4>
          <p>{project.result}</p>
          <ul className="tags">
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          {project.repo && (
            <a href={project.repo} className="inline-link" target="_blank" rel="noreferrer">
              <FiGithub /> Source on GitHub <FiArrowUpRight />
            </a>
          )}
        </div>
      </dialog>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="shell section" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title">
          Selected work<span>.</span>
        </h2>
        <a
          className="inline-link"
          target="_blank"
          rel="noreferrer"
          href={profiles.GitHub + "?tab=repositories"}
        >
          All repositories <FiArrowUpRight />
        </a>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <a
        className="more-work"
        href="https://github.com/RathlavathRamesh/MCP-PIDREAM-STREAMLITE-APP"
        target="_blank"
        rel="noreferrer"
      >
        <FiGithub />
        <strong>AI Learning Path Generator</strong>
        <span>Python / Streamlit / LangChain</span>
        <FiArrowUpRight />
      </a>
    </section>
  );
}
