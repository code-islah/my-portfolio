import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { postAnalyticsEvent } from "./utils/analytics";
import {
  aboutParagraphs,
  capabilityMap,
  certifications,
  experience,
  focusNotes,
  moreProjects,
  navItems,
  openRoles,
  primaryStack,
  profile,
  profileFacts,
  projects,
  skillCategories
} from "./data/content";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const apiBaseUrl = useMemo(
    () => import.meta.env.VITE_API_BASE_URL || "https://my-portfolio-nmz0.onrender.com",
    []
  );

  const track = (event, meta = {}) => {
    postAnalyticsEvent(apiBaseUrl, { event, meta });
  };

  useEffect(() => {
    const animatedNodes = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      animatedNodes.forEach((node) => node.classList.add("in-view"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    animatedNodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const seen = new Set();

    if (!("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !seen.has(entry.target.id)) {
            seen.add(entry.target.id);
            track("section_view", { section: entry.target.id });
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [apiBaseUrl]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setFeedback({ type: "", message: "" });

    track("contact_submit_attempt", { source: "contact_form" });

    try {
      const response = await axios.post(`${apiBaseUrl}/api/contact`, formData);
      setFeedback({
        type: "success",
        message: response.data.message || "Thank you for your message! I'll get back to you soon."
      });
      setFormData({ name: "", email: "", message: "" });
      track("contact_submit_success", { source: "contact_form" });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.response?.data?.message ||
          "Could not send message right now. Please try again."
      });
      track("contact_submit_error", {
        source: "contact_form",
        reason: error.response?.status || "unknown"
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#home">
        Skip to content
      </a>

      <header className="nav-wrap">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#home" onClick={() => track("nav_click", { target: "home" })}>
            <span className="brand-mark" aria-hidden="true">
              M
            </span>
            <span>{profile.name}</span>
          </a>
          <div className="nav-links">
            {navItems.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={() => track("nav_click", { target: item.target })}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="dojo-layout">
        <section id="home" className="hero section panel dojo-hero reveal">
          <div>
            <p className="eyebrow">Junior full-stack developer</p>
            <h1>Hi, I&apos;m {profile.name}</h1>
            <p className="hero-text">{profile.tagline}</p>
            <p className="hero-text">{profile.summary}</p>
            <div className="hero-actions">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={() => track("cta_click", { action: "view_projects" })}
              >
                View Projects
              </a>
              <a
                href={profile.github}
                className="btn btn-outline"
                target="_blank"
                rel="noreferrer"
                onClick={() => track("cta_click", { action: "github" })}
              >
                GitHub
              </a>
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={() => track("cta_click", { action: "contact" })}
              >
                Contact Me
              </a>
              <a
                href={profile.resume}
                className="btn btn-outline"
                download
                onClick={() => track("resume_download", { source: "hero" })}
              >
                Resume
              </a>
            </div>
          </div>
          <div className="hero-feed">
            <div className="feed-topbar" aria-hidden="true">
              <span />
              <span />
              <span />
              <p>focus.js</p>
            </div>
            <p className="eyebrow">Current focus</p>
            <ul>
              {focusNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="dojo-sidebar reveal" aria-label="Profile summary">
          <div className="profile-head">
            <img
              className="avatar-photo"
              src="/project-images/dp.jpg"
              alt="Portrait of Md Alamin"
              width="64"
              height="64"
              loading="eager"
              decoding="async"
            />
            <div>
              <p className="eyebrow">Profile</p>
              <h2>{profile.name}</h2>
              <p className="muted">{profile.role}</p>
            </div>
          </div>

          <p className="availability-pill">
            <span aria-hidden="true" className="pulse-dot" />
            Open to junior roles and internships
          </p>

          <div className="stat-grid">
            {profileFacts.map((fact, index) => (
              <article key={fact.label} style={{ "--reveal-index": index }}>
                <p>{fact.label}</p>
                <h3>{fact.value}</h3>
              </article>
            ))}
          </div>

          <div className="rank-panel">
            <p className="eyebrow">Capability map</p>
            {capabilityMap.map((item, index) => (
              <div key={item.stack} className="rank-row" style={{ "--reveal-index": index }}>
                <div className="rank-meta">
                  <span>{item.stack}</span>
                  <span>{item.level}</span>
                </div>
                <div className="skill-signal">
                  <strong>{item.signal}</strong>
                  <div className="tool-chips" aria-label={`${item.stack} tools`}>
                    {item.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <div className="content-stream">
          <section id="availability" className="section availability reveal">
            <div className="availability-card">
              <div>
                <p className="eyebrow">Availability</p>
                <h2>Currently open to junior software engineering and internship opportunities</h2>
                <p className="meta-line">
                  Junior full-stack, frontend and backend roles / internships / remote friendly
                </p>
              </div>
              <div className="availability-actions">
                <a
                  className="btn btn-primary"
                  href={profile.resume}
                  download
                  onClick={() => track("resume_download", { source: "availability" })}
                >
                  Download Resume
                </a>
                <a
                  className="btn btn-outline"
                  href={`mailto:${profile.email}`}
                  onClick={() => track("email_click", { source: "availability" })}
                >
                  Email Directly
                </a>
              </div>
            </div>
          </section>

          <section id="about" className="section">
            <div className="section-heading reveal">
              <p className="eyebrow">About me</p>
              <h2>How I got here</h2>
            </div>
            <div className="about-copy reveal">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="skills" className="section">
            <div className="section-heading reveal">
              <p className="eyebrow">Skills</p>
              <h2>What I work with</h2>
            </div>

            <div className="primary-stack reveal" aria-label="Primary stack">
              <p className="eyebrow">Primary stack</p>
              <div className="primary-stack-chips">
                {primaryStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="skill-grid">
              {skillCategories.map((category, index) => (
                <article
                  key={category.name}
                  className="skill-card reveal"
                  style={{ "--reveal-index": index }}
                >
                  <div className="card-header">
                    <h3>{category.name}</h3>
                    <span>{category.level}</span>
                  </div>
                  <p className="meta-line">{category.note}</p>
                  <div className="tool-chips">
                    {category.items.map((item) => (
                      <span key={item.name} className={item.state ? "chip-learning" : undefined}>
                        {item.name}
                        {item.state ? ` - ${item.state.toLowerCase()}` : ""}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className="section">
            <div className="section-heading reveal">
              <p className="eyebrow">My projects</p>
              <h2>Selected Work</h2>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className="project-card reveal"
                  style={{ "--reveal-index": index }}
                >
                  {project.image ? (
                    <img
                      className="project-image"
                      src={project.image}
                      alt={`Screenshot of the ${project.title} interface`}
                      width="960"
                      height="600"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="project-image project-image-fallback" aria-hidden="true">
                      <span>{project.title}</span>
                    </div>
                  )}
                  <div className="card-header">
                    <h3>{project.title}</h3>
                    <span>{project.tag}</span>
                  </div>
                  <p className="project-tagline">{project.tagline}</p>
                  <p>{project.description}</p>
                  <p className="project-why">
                    <strong>Why it matters:</strong> {project.why}
                  </p>
                  <div className="tool-chips" aria-label={`${project.title} technologies`}>
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <details className="case-study">
                    <summary>Key technical features</summary>
                    <ul>
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    {project.extraLinks && (
                      <div className="extra-links">
                        {project.extraLinks.map((link) => (
                          <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </details>
                  <div className="project-actions">
                    {project.liveUrl && (
                      <a
                        className="btn btn-primary project-btn"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open the live ${project.title} demo`}
                        onClick={() => track("project_live_click", { project: project.title })}
                      >
                        Live
                      </a>
                    )}
                    <a
                      className="btn btn-outline project-btn"
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View the ${project.title} source code on GitHub`}
                      onClick={() => track("project_source_click", { project: project.title })}
                    >
                      Source
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="more-projects reveal">
              <p className="eyebrow">Also built</p>
              <ul>
                {moreProjects.map((project) => (
                  <li key={project.title}>
                    <strong>{project.title}</strong>
                    <span>{project.description}</span>
                    <span className="more-links">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open the live ${project.title} demo`}
                      >
                        Live
                      </a>
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View the ${project.title} source code on GitHub`}
                      >
                        Source
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="experience" className="section">
            <div className="section-heading reveal">
              <p className="eyebrow">Experience and professional development</p>
              <h2>How I have been building experience</h2>
            </div>
            <div className="timeline">
              {experience.map((item, index) => (
                <article
                  className="timeline-item reveal"
                  key={item.title}
                  style={{ "--reveal-index": index }}
                >
                  <div className="card-header">
                    <h3>{item.title}</h3>
                    <span>{item.kind}</span>
                  </div>
                  <p className="meta">
                    {item.org} | {item.period}
                  </p>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>

            <div className="section-heading reveal cert-heading">
              <p className="eyebrow">Certifications and learning</p>
              <h2>Structured learning</h2>
            </div>
            <div className="cert-grid">
              {certifications.map((item, index) => (
                <article
                  className="cert-card reveal"
                  key={item.title}
                  style={{ "--reveal-index": index }}
                >
                  <div className="card-header">
                    <h3>{item.title}</h3>
                    <span>{item.status}</span>
                  </div>
                  <p className="meta">{item.org}</p>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="section contact">
            <div className="section-heading reveal">
              <p className="eyebrow">Get in touch</p>
              <h2>Let&apos;s talk about a junior role or internship</h2>
              <p className="meta-line">
                Currently open to junior software engineering and internship opportunities.
              </p>
            </div>

            <div className="open-roles reveal" aria-label="Roles I am open to">
              {openRoles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </div>

            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />

              <div className="contact-quick-links">
                <a href={`mailto:${profile.email}`}>Email</a>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>

              <button type="submit" className="btn btn-primary" disabled={isSending}>
                {isSending ? "Sending..." : "Send Message"}
              </button>

              {feedback.message && (
                <p className={`feedback ${feedback.type}`} role="status">
                  {feedback.message}
                </p>
              )}
            </form>
          </section>
        </div>
      </main>

      <footer className="site-footer reveal">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile: code-islah">
            GitHub
          </a>
          <a
            href={profile.githubSecondary}
            target="_blank"
            rel="noreferrer"
            aria-label="Second GitHub profile: alamin-coder284"
          >
            GitHub (alt)
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile of Md Alamin"
          >
            LinkedIn
          </a>
          <a
            href={profile.fiverr}
            target="_blank"
            rel="noreferrer"
            aria-label="Fiverr profile of Md Alamin"
          >
            Fiverr
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
