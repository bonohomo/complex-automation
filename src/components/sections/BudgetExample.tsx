import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Label } from "../ui/Label";
import { useInView } from "../../hooks/useInView";
import { articles } from "../../data/articles";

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
    <section className="budget" id="estimate" aria-labelledby="estimate-title">
      <div className="container budget__layout">
        <div className="budget__intro">
          <Label>Из инженерного блога</Label>
          <h2 className="budget__title" id="estimate-title">Как длина кабеля меняет смету</h2>
          <p className="budget__description">
            Сравнили два варианта системы контроля загазованности для одной
            нефтебазы. Оборудование стоило одинаково, но дополнительные{" "}
            <strong className="budget__highlight">10 090 м</strong> кабеля вместе с монтажом увеличили смету
            на <strong className="budget__highlight">3 027 000 ₽</strong>.
          </p>
        </div>
        <figure className="budget__chart" ref={ref} data-visible={visible}>
          <figcaption className="budget__caption">Сравнение двух вариантов</figcaption>
          <div
            className="view-switch budget__switch"
            role="group"
            aria-label="Показатель для сравнения"
          >
            <button className="view-switch__button" aria-pressed={budget} onClick={() => setMode("total")}>
              Бюджет
            </button>
            <button className="view-switch__button" aria-pressed={!budget} onClick={() => setMode("length")}>
              Длина кабеля
            </button>
          </div>
          {estimates.map((item) => (
            <div key={item.name} className="budget__row">
              <div className="budget__summary">
                {item.name}
                <b>
                  {item[mode].toLocaleString("ru-RU")} {budget ? "₽" : "м"}
                </b>
              </div>
              <div
                className="budget__bar"
                style={{ width: (item[mode] / max) * 100 + "%" }}
              >
                <span
                  className="budget__equipment"
                  style={{
                    width: budget
                      ? (equipmentCost / item.total) * 100 + "%"
                      : "0%",
                  }}
                />
              </div>
            </div>
          ))}
          <div className="budget__legend" aria-live="polite">
            {budget ? (
              <>
                <span className="budget__key">Оборудование</span>
                <span className="budget__key">Кабель и монтаж</span>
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
          <small className="budget__disclaimer">
            Расчёт для одного объекта. Цены взяты из сравнительного анализа.
          </small>
        </figure>
        {articles.some((article) => article.slug === "gas-control") && (
          <Link to="/blog/gas-control" className="text-link budget__link">
            Разобрать расчёт <ArrowRight size={18} />
          </Link>
        )}
      </div>
    </section>
  );
}
