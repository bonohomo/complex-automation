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
    <div className="catalog change">
      <input
        placeholder="Проект, город или заказчик"
        aria-label="Поиск по проектам"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Найдено проектов — {results.length}</p>
      {results.map((p) => (
        <button key={p.id} onClick={() => onOpen(p)}>
          <small>№ {p.id}</small>
          <span>
            <b>{p.title}</b>
            <small className="project-customer">Заказчик — {p.customer}</small>
          </span>
          <span>{p.location || "Без привязки"}</span>
          <ArrowRight />
        </button>
      ))}
      {!results.length && (
        <button onClick={() => setSearch("")}>Сбросить поиск</button>
      )}
    </div>
  );
}
