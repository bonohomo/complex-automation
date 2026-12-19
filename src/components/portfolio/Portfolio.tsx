import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowLeft, List, Map as MapIcon, Pause, Play, Plus } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import { Label } from "../ui/Label";
import { projects, mapped, markers, type Project } from "../../data/portfolio";
import { ProjectMap } from "./ProjectMap";
import { ProjectList } from "./ProjectList";
import { ProjectSlides } from "./ProjectSlides";
import { ProjectDetails } from "./ProjectDetails";

const slideDuration = 9000;

interface PortfolioProps {
  standalone?: boolean;
}

export function Portfolio({ standalone = false }: PortfolioProps) {
  const Title = standalone ? "h1" : "h2";
  const [params] = useSearchParams();
  const example = mapped.find((p) => p.id === Number(params.get("project")));
  const [selected, setSelected] = useState<Project | undefined>(
    example ?? mapped.find((p) => p.id === 7) ?? mapped[0],
  );
  const [details, setDetails] = useState<Project | null>(null);
  const [list, setList] = useState(false);
  const [search, setSearch] = useState("");
  const [playing, setPlaying] = useState(
    !example && !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const { ref: section, visible } = useInView<HTMLElement>();
  const index = selected ? mapped.indexOf(selected) : -1;
  function step(direction: number) {
    if (!mapped.length) return;
    setSelected(mapped[(index + direction + mapped.length) % mapped.length]);
  }
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (preference.matches) setPlaying(false);
    };
    preference.addEventListener("change", stop);
    return () => preference.removeEventListener("change", stop);
  }, []);
  useEffect(() => {
    if (mapped.length < 2 || !playing || list || !visible || details) return;
    const timer = setTimeout(() => step(1), slideDuration);
    return () => clearTimeout(timer);
  }, [playing, list, visible, details, index]);

  function choose(project: Project) {
    setPlaying(false);
    setSelected(project);
    setList(false);
  }

  return (
    <section id="projects" ref={section} className="surface-muted portfolio">
      <div className="container">
        <Label>Портфолио · Городов на карте — {markers.length}</Label>
        <div className="section-header">
          <Title className="section-heading portfolio__title">
            География проектов&nbsp;<sup className="portfolio__count">{projects.length}</sup>
          </Title>
          {selected && (
            <div className="view-switch">
              <button className="view-switch__button" aria-pressed={!list} onClick={() => setList(false)}>
                <MapIcon />
                Карта
              </button>
              <button
                className="view-switch__button"
                aria-pressed={list}
                onClick={() => {
                  setList(true);
                  setPlaying(false);
                }}
              >
                <List />
                Список
              </button>
            </div>
          )}
        </div>
        {list || !selected ? (
          <ProjectList search={search} setSearch={setSearch} onOpen={setDetails} />
        ) : (
          <>
            <div className="portfolio__atlas fade-in" onClick={() => setPlaying(false)}>
              <ProjectMap selected={selected} onSelect={choose} />
              <article className="portfolio__card">
                <ProjectSlides selected={selected} />
                <button className="text-link portfolio__details" onClick={() => setDetails(selected)}>
                  О проекте <Plus size={19} />
                </button>
                <div className="portfolio__controls">
                  {playing && visible && !details && (
                    <span
                      key={selected.id}
                      aria-hidden="true"
                      className="portfolio__timer"
                      style={{ animationDuration: slideDuration + "ms" }}
                    />
                  )}
                  <button
                    className="icon-button"
                    aria-label="Назад"
                    onClick={() => step(-1)}
                  >
                    <ArrowLeft />
                  </button>
                  <span>
                    {String(index + 1).padStart(2, "0")} / {mapped.length}
                  </span>
                  <button
                    className="icon-button"
                    aria-label="Вперёд"
                    onClick={() => step(1)}
                  >
                    <ArrowRight />
                  </button>
                  <button
                    className="icon-button portfolio__play"
                    aria-label={playing ? "Пауза" : "Автопоказ"}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPlaying(!playing);
                    }}
                  >
                    {playing ? <Pause /> : <Play />}
                  </button>
                </div>
              </article>
            </div>
            <p className="portfolio__note">
              Нажмите на город ещё раз, чтобы увидеть следующий проект в нём.{" "}
              <button
                className="portfolio__show-all"
                onClick={() => {
                  setList(true);
                  setPlaying(false);
                  section.current?.scrollIntoView();
                }}
              >
                Все {projects.length} проектов, включая работы без привязки к
                городу <ArrowRight size={16} />
              </button>
            </p>
          </>
        )}
        {details && (
          <ProjectDetails
            details={details}
            standalone={standalone}
            close={() => setDetails(null)}
          />
        )}
      </div>
    </section>
  );
}
