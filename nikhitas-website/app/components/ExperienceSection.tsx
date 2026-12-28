import Image from "next/image";
import { experience } from "../data/site";

export default function ExperienceSection() {
  return (
    <section id="experience" aria-label="Experience" className="section">
      <div aria-hidden="true" className="section-shade experience-shade" />
      <div className="section-inner experience-inner">
        <h2 className="section-title experience-title">experience</h2>
        <ol className="experience-list">
          {experience.map((item) => (
            <li key={`${item.place}-${item.role}`}>
              <article className="label-card">
                <div className="label-plant" aria-hidden="true">
                  <Image
                    src={item.plant}
                    alt=""
                    width={120}
                    height={220}
                    style={{ transform: `rotate(${item.plantTilt}deg)` }}
                  />
                </div>
                <div className="label-body">
                  <p className="label-dates">{item.dates}</p>
                  <h3>{item.role}</h3>
                  <p className="label-place">{item.place}</p>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
