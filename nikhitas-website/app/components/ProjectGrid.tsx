import Link from "next/link";
import { projects } from "../data/site";

export default function ProjectGrid() {
  return (
    <section id="projects" aria-label="Projects" className="section">
      <div className="section-inner">
        <h2 className="section-title projects-title">projects</h2>
        <ul className="packet-grid">
          {projects.map((project) => (
            <li key={project.slug} className="packet">
              <Link
                href={`/projects/${project.slug}`}
                className="packet-link"
                aria-label={`${project.title}: read more`}
              >
                <span aria-hidden="true" className="packet-flap" />
                <span className="packet-body">
                  <span className="packet-title">{project.title}</span>
                  <span className="packet-org">{project.org}</span>
                  <span className="packet-summary">{project.summary}</span>
                  <span className="packet-stack">{project.stack}</span>
                  <span className="packet-more">Read more →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
