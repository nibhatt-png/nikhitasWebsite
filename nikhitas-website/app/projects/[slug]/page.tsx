import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SparkleMain from "../../components/SparkleMain";
import { projects } from "../../data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  return { title: `${project.title} — Nikhita Bhatt`, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);

  return (
    <SparkleMain className="project-page">
      <div className="project-page-content">
        <div className="project-bar">
          <div className="project-bar-inner">
            <Link href="/#projects">← back to projects</Link>
          </div>
        </div>
        <article className="project-article">
          <p className="project-org">{project.org}</p>
          <h1>{project.title}</h1>
          <p className="project-summary">{project.summary}</p>
          <div className="project-links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener">
                {link.label} ↗
              </a>
            ))}
          </div>
          <h2>The problem</h2>
          <p>{project.problem}</p>
          <h2>What I built</h2>
          <ul>
            {project.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>Results</h2>
          <ul>
            {project.results.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>Built with</h2>
          <p>{project.stack}</p>
        </article>
      </div>
    </SparkleMain>
  );
}
