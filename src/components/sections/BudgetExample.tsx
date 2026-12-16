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
