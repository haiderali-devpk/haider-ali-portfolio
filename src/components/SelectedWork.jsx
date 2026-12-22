import { projects } from "../data/projects.js";
import SectionHead from "./SectionHead.jsx";
import "./SelectedWork.css";

export default function SelectedWork() {
  return (
    <section id="work">
      <div className="wrap">
        <SectionHead
          title="Selected"
          accent="work"
          index="01"
          label="Projects"
        />

        <div className="work-grid">
          {projects.map((project) => (
            <a
              className="work-card"
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Open " + project.title + " live project"}
              style={
                project.delay
                  ? { "--delay": project.delay }
                  : undefined
              }
            >
              <div className="work-media">
                <span className="work-badge">{project.badge}</span>
                <img
                  className={project.imageClassName}
                  src={project.image}
                  alt={project.imageAlt}
                />
                <div className="shade"></div>
                <span className="work-arrow">↗</span>
              </div>
              <div className="work-meta">
                <h3>{project.title}</h3>
                <span className="work-year">{project.year}</span>
              </div>
              <p className="work-desc">{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
