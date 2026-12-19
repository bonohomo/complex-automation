import { useInView } from "../../hooks/useInView";
import { projects } from "../../data/portfolio";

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
      <figure className="stats__item">
        <figcaption className="stats__caption">
          <strong className="stats__value">{total}</strong>Проекты по году начала
        </figcaption>
        <div className="stats__years">
          {years.map(({ year, count }) => (
            <div className="stats__year" key={year}>
              <div
                className="stats__column"
                style={{ height: (count / peak) * 100 + "%" }}
              >
                <b className="stats__count">{count}</b>
              </div>
              <small className="stats__year-label">{year}</small>
            </div>
          ))}
        </div>
      </figure>
      <figure className="stats__item">
        <figcaption className="stats__caption">
          <strong className="stats__value">{percent}%</strong>Модернизация объектов
          <br />
          <small>
            {modernized} из {total} проектов
          </small>
        </figcaption>
        <svg viewBox="0 0 80 80" aria-hidden="true" className="stats__ring">
          <circle cx="40" cy="40" r="34" />
          <circle
            className="stats__arc"
            cx="40"
            cy="40"
            r="34"
            pathLength="100"
            strokeDasharray={(modernized / total) * 100 + " 100"}
          />
        </svg>
      </figure>
      <figure className="stats__item">
        <figcaption className="stats__caption">
          <strong className="stats__value">
            {inHouse} <small>из {total}</small>
          </strong>
          Выполнены полностью своими силами
        </figcaption>
        <div className="stats__dots" aria-hidden="true">
          {Array.from({ length: total }, (_, index) => (
            <i
              key={index}
              className={index < inHouse ? "stats__dot stats__dot--filled" : "stats__dot"}
            />
          ))}
        </div>
      </figure>
    </div>
  );
}
