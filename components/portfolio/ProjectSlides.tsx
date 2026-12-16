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
          className={project === selected ? "change" : undefined}
          aria-hidden={project !== selected}
        >
          <strong>
            <MapPin size={19} />
            {project.location}
          </strong>
          <h3>{project.title}</h3>
          <p>{project.scope}</p>
          <small className="project-customer">
            Заказчик — {project.customer}
          </small>
          <small>{project.dates}</small>
        </div>
      ))}
    </div>
  );
}
