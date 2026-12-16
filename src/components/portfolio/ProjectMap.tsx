import { markers, type Project } from "../../data/portfolio";

interface ProjectMapProps {
  selected: Project;
  onSelect: (project: Project) => void;
}

export function ProjectMap({ selected, onSelect }: ProjectMapProps) {
  return (
    <div className="map" aria-label="Выберите город">
      {markers.map(({ id, name, x, y, above, group }) => {
        const active = selected.cityId === id;
        const next = (group.indexOf(selected) + 1) % group.length;
        return (
          <button
            key={id}
            style={{
              left: (x / 936) * 100 + "%",
              top: (y / 506) * 100 + "%",
            }}
            aria-label={name + ", проектов " + group.length}
            aria-pressed={active}
            className={above ? "pin above" : "pin"}
            onClick={() => onSelect(group[next])}
          >
            <span>{name}</span>
          </button>
        );
      })}
    </div>
  );
}
