import projects from "./projects.json";
import { useInView } from "./useInView";
import "./stats.css";

const total = projects.length;
const modernized = projects.filter((p) =>
  p.kind.startsWith("Модернизация"),
).length;
const inHouse = projects.filter((p) => p.share === "100%").length;
const percent = Math.round((modernized / total) * 100);
const starts = projects.map((p) => p.dates.slice(3, 7));
const years = [...new Set(starts)].sort().map((year) => ({
  year,
  count: starts.filter((start) => start === year).length,
}));
const peak = Math.max(...years.map((item) => item.count));

export function ProjectStats() {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <div
      className="stats"
      ref={ref}
      data-visible={visible}
      role="group"
      aria-label="Опыт компании"
    >
      <figure>
        <figcaption>
          <strong>{total}</strong>Проекты по году начала
        </figcaption>
        <div className="years">
          {years.map(({ year, count }) => (
            <div key={year}>
              <div
                className="column"
                style={{ height: (count / peak) * 100 + "%" }}
              >
                <b>{count}</b>
              </div>
              <small>{year}</small>
            </div>
          ))}
        </div>
      </figure>
      <figure>
        <figcaption>
          <strong>{percent}%</strong>Модернизация объектов
          <br />
          <small>
            {modernized} из {total} проектов
          </small>
        </figcaption>
        <svg viewBox="0 0 80 80" aria-hidden="true" className="ring">
          <circle cx="40" cy="40" r="34" />
          <circle
            cx="40"
            cy="40"
            r="34"
            pathLength="100"
            strokeDasharray={(modernized / total) * 100 + " 100"}
          />
        </svg>
      </figure>
      <figure>
        <figcaption>
          <strong>
            {inHouse} <small>из {total}</small>
          </strong>
          Выполнены полностью своими силами
        </figcaption>
        <div className="dots" aria-hidden="true">
          {Array.from({ length: total }, (_, index) => (
            <i className={index < inHouse ? "filled" : ""} key={index} />
          ))}
        </div>
      </figure>
    </div>
  );
}
