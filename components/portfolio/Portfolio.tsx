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
    <section id="projects" ref={section} className="pale">
      <div className="wrap">
        <Label>Портфолио · Городов на карте — {markers.length}</Label>
        <div className="heading">
          <Title className="section-title">
            География проектов&nbsp;<sup>{projects.length}</sup>
          </Title>
          {selected && (
            <div className="switch">
              <button aria-pressed={!list} onClick={() => setList(false)}>
                <MapIcon />
                Карта
              </button>
              <button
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
            <div className="atlas change" onClick={() => setPlaying(false)}>
              <ProjectMap selected={selected} onSelect={choose} />
              <article>
                <ProjectSlides selected={selected} />
                <button className="text" onClick={() => setDetails(selected)}>
                  О проекте <Plus size={19} />
                </button>
                <div className="steps">
                  {playing && visible && !details && (
                    <span
                      key={selected.id}
                      aria-hidden="true"
                      className="timer"
                      style={{ animationDuration: slideDuration + "ms" }}
                    />
                  )}
                  <button
                    className="circle"
                    aria-label="Назад"
                    onClick={() => step(-1)}
                  >
                    <ArrowLeft />
                  </button>
                  <span>
                    {String(index + 1).padStart(2, "0")} / {mapped.length}
                  </span>
                  <button
                    className="circle"
                    aria-label="Вперёд"
                    onClick={() => step(1)}
                  >
                    <ArrowRight />
                  </button>
                  <button
                    className="circle"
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
            <p className="note">
              Нажмите на город ещё раз, чтобы увидеть следующий проект в нём.{" "}
              <button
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
