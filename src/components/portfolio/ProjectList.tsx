import { ArrowRight } from "lucide-react";
import { projects, type Project } from "../../data/portfolio";

interface ProjectListProps {
  search: string;
  setSearch: (value: string) => void;
  onOpen: (project: Project) => void;
}

export function ProjectList({ search, setSearch, onOpen }: ProjectListProps) {
  const query = search.trim().toLowerCase();
  const results = projects.filter((project) =>
    [
      project.id, project.title, project.customer, project.location,
      project.description, project.kind, project.scope, project.dates, project.share,
    ].join(" ").toLowerCase().includes(query),
  );

  return (
    <div className="project-list fade-in">
      <input className="project-list__search ym-disable-keys ym-hide-content"
        placeholder="Проект, город или заказчик"
        aria-label="Поиск по проектам"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p className="project-list__count">Найдено проектов — {results.length}</p>
      {results.map((p) => (
        <button className="project-list__button" key={p.id} onClick={() => onOpen(p)}>
          <small>№ {p.id}</small>
          <span className="project-list__field">
            <b>{p.title}</b>
            <small className="project-list__customer">Заказчик — {p.customer}</small>
          </span>
          <span className="project-list__field">{p.location || "Без привязки"}</span>
          <ArrowRight className="project-list__arrow" />
        </button>
      ))}
      {!results.length && (
        <button className="project-list__button" onClick={() => setSearch("")}>Сбросить поиск</button>
      )}
    </div>
  );
}
