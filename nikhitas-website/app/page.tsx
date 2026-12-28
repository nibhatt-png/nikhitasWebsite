import About from "./components/About";
import Contact from "./components/Contact";
import ExperienceSection from "./components/ExperienceSection";
import GardenBackground from "./components/GardenBackground";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import ProjectGrid from "./components/ProjectGrid";
import SparkleMain from "./components/SparkleMain";

export default function Home() {
  return (
    <SparkleMain className="garden-page">
      <GardenBackground />
      <Nav />
      <Hero />
      <About />
      <ExperienceSection />
      <ProjectGrid />
      <Contact />
    </SparkleMain>
  );
}
