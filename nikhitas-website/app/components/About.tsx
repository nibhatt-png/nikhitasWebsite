import Image from "next/image";
import { about } from "../data/site";

export default function About() {
  return (
    <section id="about" aria-label="About me" className="section">
      <div aria-hidden="true" className="section-shade about-shade" />
      <div className="section-inner">
        <h2 className="section-title about-title">about me</h2>
        <div className="about-row">
          <figure className="headshot">
            <Image src="/assets/nikhita.jpg" alt="Nikhita Bhatt" width={800} height={800} sizes="280px" />
          </figure>
          <div className="about-text">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
