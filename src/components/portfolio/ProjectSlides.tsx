import { MapPin } from "lucide-react";
import { mapped, type Project } from "../../data/portfolio";

interface ProjectSlidesProps {
  selected: Project;
}

export function ProjectSlides({ selected }: ProjectSlidesProps) {
  return (
    <div className="project-slides">
      {mapped.map((project) => (
        <div
          key={project.id}
          className={project === selected ? "project-slides__item fade-in" : "project-slides__item"}
          aria-hidden={project !== selected}
        >
          <strong className="project-slides__location">
            <MapPin size={19} />
            {project.location}
          </strong>
          <h3 className="project-slides__title">{project.title}</h3>
          <p className="project-slides__scope">{project.scope}</p>
          <small className="project-slides__customer">
            Заказчик — {project.customer}
          </small>
          <small>{project.dates}</small>
        </div>
      ))}
    </div>
  );
}
