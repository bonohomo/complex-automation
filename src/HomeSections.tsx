import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, FilePenLine, Plus } from "lucide-react";
import { Button, Label } from "./ui";
import { useInView } from "./useInView";
import { articles } from "./articles";
import "./home.css";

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
      <div className="wrap split">
        <div>
          <Label>Направления</Label>
          <h2>
            Что мы <br />
            проектируем
          </h2>
          <svg
            className="blueprint"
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
              <div key={title} className="direction">
                <h3>
                  <button
                    aria-expanded={open}
                    aria-controls={"direction-" + i}
                    onClick={() => setActive(open ? null : i)}
                  >
                    <small>0{i + 1}</small>
                    {title}
                    <Plus />
                  </button>
                </h3>
                <div
                  aria-hidden={!open}
                  id={"direction-" + i}
                  className="panel"
                >
                  <div>
                    <div className="panel-body">
                      <p>{description}</p>
                      <Link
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

const projectStages = [
  {
    icon: FilePenLine,
    period: "Март — июль 2024",
    title: "Рабочая документация",
    description:
      "Консультировали проектировщиков по разделам АК и АТХ для системы автоматического учёта топлива.",
  },
  {
    icon: ClipboardCheck,
    period: "Апрель — сентябрь 2025",
    title: "Авторский надзор",
    description:
      "При внедрении системы проверяли, соответствуют ли работы на складе проектной документации.",
  },
];

export function ProjectStory() {
  const { ref, visible } = useInView<HTMLOListElement>();

  return (
    <section className="wrap case" id="perm" aria-labelledby="perm-title">
      <div className="case-intro">
        <Label>Проект в деталях · Пермь</Label>
        <h2 id="perm-title">
          Автоматический учёт топлива на складе ГСМ
        </h2>
        <p>
          На действующем складе в Перми требовалось автоматизировать учёт
          топлива. Мы подключились к проекту дважды — при подготовке документации
          и на этапе внедрения системы.
        </p>
      </div>
      <ol ref={ref} data-visible={visible} aria-label="Этапы работы над проектом">
        {projectStages.map(({ icon: Icon, period, title, description }, index) => (
          <li key={title}>
            <div className="case-stage">
              <Icon aria-hidden="true" size={24} strokeWidth={1.6} />
              Этап {index + 1}
              <span>{period}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <Button>Обсудить похожую задачу</Button>
    </section>
  );
}

const equipmentCost = 5362125;
const estimates = [
  { name: "RS-485", length: 4785, total: 6797625 },
  { name: "4–20 мА", length: 14875, total: 9824625 },
];
export function BudgetExample() {
  const { ref, visible } = useInView<HTMLElement>();
  const [mode, setMode] = useState<"total" | "length">("total");
  const budget = mode === "total";
  const max = Math.max(...estimates.map((item) => item[mode]));
  return (
    <section className="estimate" id="estimate" aria-labelledby="estimate-title">
      <div className="wrap estimate-layout">
        <div>
          <Label>Из инженерного блога</Label>
          <h2 id="estimate-title">Как длина кабеля меняет смету</h2>
          <p>
            Сравнили два варианта системы контроля загазованности для одной
            нефтебазы. Оборудование стоило одинаково, но дополнительные{" "}
            <strong>10 090 м</strong> кабеля вместе с монтажом увеличили смету
            на <strong>3 027 000 ₽</strong>.
          </p>
        </div>
        <figure ref={ref} data-visible={visible}>
          <figcaption>Сравнение двух вариантов</figcaption>
          <div
            className="switch"
            role="group"
            aria-label="Показатель для сравнения"
          >
            <button aria-pressed={budget} onClick={() => setMode("total")}>
              Бюджет
            </button>
            <button aria-pressed={!budget} onClick={() => setMode("length")}>
              Длина кабеля
            </button>
          </div>
          {estimates.map((item) => (
            <div key={item.name} className="cost">
              <div>
                {item.name}
                <b>
                  {item[mode].toLocaleString("ru-RU")} {budget ? "₽" : "м"}
                </b>
              </div>
              <div
                className="bar"
                style={{ width: (item[mode] / max) * 100 + "%" }}
              >
                <span
                  style={{
                    width: budget
                      ? (equipmentCost / item.total) * 100 + "%"
                      : "0%",
                  }}
                />
              </div>
            </div>
          ))}
          <div className="legend" aria-live="polite">
            {budget ? (
              <>
                <span>Оборудование</span>
                <span>Кабель и монтаж</span>
              </>
            ) : (
              <b>
                Разница —{" "}
                {(estimates[1].length - estimates[0].length).toLocaleString(
                  "ru-RU",
                )}{" "}
                м
              </b>
            )}
          </div>
          <small>
            Расчёт для одного объекта. Цены взяты из сравнительного анализа.
          </small>
        </figure>
        {articles.some((article) => article.slug === "gas-control") && (
          <Link to="/blog/gas-control" className="text">
            Разобрать расчёт <ArrowRight size={18} />
          </Link>
        )}
      </div>
    </section>
  );
}
