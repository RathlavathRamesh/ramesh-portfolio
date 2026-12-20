import Certifications from "./Certifications";
import Education from "./Education";
import Skills from "./Skills";

export default function AboutSection() {
  return (
    <section className="section shell" id="about" aria-labelledby="about-title">
      <h2 id="about-title">
        About me<span>.</span>
      </h2>
      <div className="bio">
        <div>
          <p>
            I grew up in Telangana and studied computer science at RGUKT Basar. I joined Centific as
            an intern and stayed on as an AI engineer.
          </p>
          <p>
            I like working on both sides of an AI product. I’ve trained a language model from
            scratch to understand what happens inside it. I’ve also worked on shortening the pause
            between a question and an answer so a voice assistant feels natural to talk to.
          </p>
          <p>
            Today, I’m interested in forward deployed engineering. I want to work alongside the
            people who use a system and turn the cases where it fails into tests for the next
            release.
          </p>
          <Education />
        </div>
        <div>
          <h3>Technical skills</h3>
          <Skills />
          <Certifications />
        </div>
      </div>
    </section>
  );
}
