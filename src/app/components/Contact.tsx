"use client";

import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { email, profiles } from "../constants/contact";

export default function Contact() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the email address to copy it.");
    }
    setTimeout(() => setMessage(""), 3000);
  }

  return (
    <section className="band" id="contact" aria-labelledby="contact-title">
      <div className="section shell connect">
        <div>
          <div className="status">
            <span />
            Open to opportunities
          </div>
          <h2 id="contact-title">
            Let’s talk<span>.</span>
          </h2>
          <p>I’m interested in AI engineering, applied ML and forward deployed roles.</p>
          <div className="email">
            <a href={"mailto:" + email}>
              {email}
              <FiArrowUpRight />
            </a>
            <button
              className="icon-btn"
              aria-label="Copy email address"
              title="Copy email"
              onClick={copy}
            >
              {message === "Email copied" ? <FiCheck /> : <FiCopy />}
            </button>
            <small role="status">{message}</small>
          </div>
        </div>
        <div className="profiles">
          {Object.entries(profiles).map(([site, href]) => (
            <a key={site} href={href} target="_blank" rel="noreferrer">
              {site} <FiArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
