import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  List,
  Map as MapIcon,
  Pause,
  Play,
  Plus,
} from "lucide-react";
import { useInView } from "./useInView";
import records from "./projects.json";
import cities from "./cities.json";
import { Label, Modal, Button } from "./ui";

type Project = (typeof records)[number] & {
  customer: string;
  article?: string;
};
const slideDuration = 9000;
const projects: Project[] = records;
const mapped = projects.filter((p) => p.city);
const forCity = (city: string) => mapped.filter((p) => p.city === city);

export function Portfolio({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const [params] = useSearchParams();
  const example = mapped.find((p) => p.id === Number(params.get("project")));
  const [selected, setSelected] = useState<Project>(example ?? projects[6]);
  const [details, setDetails] = useState<Project | null>(null);
  const [list, setList] = useState(false);
  const [search, setSearch] = useState("");
  const [playing, setPlaying] = useState(
    !example && !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const { ref: section, visible } = useInView<HTMLElement>();
  const index = mapped.indexOf(selected);
  function step(direction: number) {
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
    if (!playing || list || !visible || details) return;
    const timer = setTimeout(() => step(1), slideDuration);
    return () => clearTimeout(timer);
  }, [playing, list, visible, details, index]);

  function choose(project: Project) {
    setPlaying(false);
    setSelected(project);
    setList(false);
  }
  const results = projects.filter((project) =>
    Object.values(project)
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  return (
    <section id="projects" ref={section} className="pale">
      <div className="wrap">
        <Label>Портфолио · {cities.length} городов</Label>
        <div className="heading">
          <Title className="section-title">
            География проектов&nbsp;<sup>{projects.length}</sup>
          </Title>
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
        </div>
        {list ? (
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
              <button key={p.id} onClick={() => setDetails(p)}>
                <small>№ {p.id}</small>
                <span>
                  <b>{p.title}</b>
                  <small className="project-customer">Заказчик — {p.customer}</small>
                </span>
                <span>{p.city || "Без привязки"}</span>
                <ArrowRight />
              </button>
            ))}
            {!results.length && (
              <button onClick={() => setSearch("")}>Сбросить поиск</button>
            )}
          </div>
        ) : (
          <>
            <div className="atlas change" onClick={() => setPlaying(false)}>
              <div className="map" aria-label="Выберите город">
                {cities.map(({ name, x, y, above }) => {
                  const group = forCity(name);
                  const active = selected.city === name;
                  return (
                    <button
                      key={name}
                      style={{
                        left: (x / 936) * 100 + "%",
                        top: (y / 506) * 100 + "%",
                      }}
                      aria-label={name + ", проектов " + group.length}
                      aria-pressed={active}
                      className={above ? "pin above" : "pin"}
                      onClick={() =>
                        choose(
                          active
                            ? group[
                                (group.indexOf(selected) + 1) % group.length
                              ]
                            : group[0],
                        )
                      }
                    >
                      <span>{name}</span>
                    </button>
                  );
                })}
              </div>
              <article>
                <div key={selected.id} className="change">
                  <strong>
                    <MapPin size={19} />
                    {selected.city}
                  </strong>
                  <h3>{selected.title}</h3>
                  <p>{selected.scope}</p>
                  <small className="project-customer">
                    Заказчик — {selected.customer}
                  </small>
                  <small>{selected.dates}</small>
                  <button className="text" onClick={() => setDetails(selected)}>
                    О проекте <Plus size={19} />
                  </button>
                </div>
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
          <Modal title={details.title} close={() => setDetails(null)}>
            <p>
              {details.description ||
                "Наименование объекта не указано в референс-листе."}
            </p>
            <dl>
              {Object.entries({
                Проект: "№ " + details.id,
                Заказчик: details.customer,
                Город: details.city,
                Объект: details.kind,
                "Состав работ": details.scope,
                "Своими силами": (
                  <span className="share">
                    {details.share}
                    <meter
                      aria-label="Доля собственных работ"
                      min={0}
                      max={100}
                      value={parseInt(details.share)}
                    />
                  </span>
                ),
                Период: details.dates,
              }).map(
                ([label, value]) =>
                  value && (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ),
              )}
            </dl>
            {details.article && <a href={details.article}>Читать статью</a>}
            <div onClick={() => setDetails(null)}>
              <Button href={standalone ? "/contacts" : "#contact"}>
                Обсудить похожую задачу
              </Button>
            </div>
          </Modal>
        )}
      </div>
    </section>
  );
}
