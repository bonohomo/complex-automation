import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import { Label } from "../ui/Label";
import { useInView } from "../../hooks/useInView";

const directions = [
  {
    title: "Управление производством",
    description:
      "Проектируем автоматизированные системы управления технологическими процессами (АСУ ТП). Разрабатываем алгоритмы управления и программное обеспечение для рабочих мест операторов.",
    project: 12,
  },
  {
    title: "Контроль загазованности",
    description:
      "Разрабатываем документацию для систем контроля содержания вредных веществ в воздухе на промышленных площадках и в производственных помещениях.",
    project: 11,
  },
  {
    title: "Учёт топлива",
    description:
      "Проектируем автоматический учёт топлива для действующих складов горюче-смазочных материалов. Сопровождаем внедрение системы в рамках авторского надзора.",
    project: 9,
  },
  {
    title: "Инженерные системы зданий",
    description:
      "Готовим рабочую документацию для систем связи, пожарной сигнализации и электроснабжения на новых объектах и при реконструкции зданий.",
    project: 5,
  },
];
export function Directions() {
  const { ref, visible } = useInView<HTMLElement>();
  const [active, setActive] = useState<number | null>(0);
  return (
    <section ref={ref} data-visible={visible} className="directions">
      <div className="container layout-split">
        <div>
          <Label>Направления</Label>
          <h2 className="directions__title">
            Что мы <br className="directions__break" />
            проектируем
          </h2>
          <svg
            className="directions__blueprint"
            viewBox="0 0 460 150"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeDasharray="7 5"
              d="M0 125H460M74 21V146M255 0V146M355 35V146M0 50H415"
            />
            <g strokeWidth="1.4">
              <path
                pathLength="1"
                d="M15 125V68Q74 36 133 68V125ZM15 68H133M26 62V48H122V62M26 54H122M40 48V59M56 48V55M74 48V55M92 48V55M109 48V60M15 113L113 68M15 117L121 68M23 108L121 63M116 75V125M124 75V125"
              />
              <path
                pathLength="1"
                d="M168 125V23Q181 7 194 23V125ZM168 30H194M168 37H194M159 51H203V61H159ZM159 86H203V96H159ZM182 17V7H255V35M182 17V12H250V35"
              />
              <path
                pathLength="1"
                d="M213 125V45Q255 21 297 45V125ZM213 45H297M213 53H297M224 125V55M230 125V55M305 125V88H421V125ZM315 88V75H411V88M315 80H411M330 75V88M355 75V88M380 75V88M393 75V88M347 75V43H363V75M345 43H365V38H345Z"
              />
              <path
                pathLength="1"
                d="M0 131H455M65 125V102H146V72H206V115H330V98H443M71 125V108H152V78H200V121H336V104H443"
              />
            </g>
            <path
              pathLength="1"
              d="M7 35H140M7 30V40M140 30V40M300 20H430M300 15V25M430 15V25"
            />
          </svg>
        </div>
        <div>
          {directions.map(({ title, description, project }, i) => {
            const open = active === i;
            return (
              <div key={title} className="directions__item">
                <h3>
                  <button className="directions__toggle"
                    aria-expanded={open}
                    aria-controls={"direction-" + i}
                    onClick={() => setActive(open ? null : i)}
                  >
                    <small className="directions__number">0{i + 1}</small>
                    {title}
                    <Plus className="directions__icon" />
                  </button>
                </h3>
                <div
                  aria-hidden={!open}
                  id={"direction-" + i}
                  className="directions__panel"
                >
                  <div className="directions__clip">
                    <div className="directions__body">
                      <p className="directions__description">{description}</p>
                      <Link className="directions__link"
                        tabIndex={open ? 0 : -1}
                        to={"/projects?project=" + project}
                      >
                        Посмотреть пример <ArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
