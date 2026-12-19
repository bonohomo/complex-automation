import { Hero } from "../components/sections/Hero";
import { ProjectStats } from "../components/sections/ProjectStats";
import { Benefits } from "../components/sections/Benefits";
import { Directions } from "../components/sections/Directions";
import { Portfolio } from "../components/portfolio/Portfolio";
import { ProjectStory } from "../components/sections/ProjectStory";
import { Documents } from "../components/sections/Documents";
import { BudgetExample } from "../components/sections/BudgetExample";
import { Contact } from "../components/sections/Contact";

export function HomePage() {
  return (
    <>
      <Hero />
      <div className="container">
        <ProjectStats />
      </div>
      <Benefits />
      <Directions />
      <Portfolio />
      <ProjectStory />
      <Documents />
      <BudgetExample />
      <Contact />
    </>
  );
}
