import { Link } from "react-router-dom";
import { ArrowUpRight, MessagesSquare, ChartNoAxesCombined, Layers } from "lucide-react";
import { Label } from "../ui/Label";

const features = [
  {
    icon: MessagesSquare,
    title: "Быстрое согласование",
    text: "Вы обсуждаете задачу напрямую с инженером. Небольшая команда быстрее согласует объём работ и условия договора.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Меньше накладных расходов",
    text: "У нас нет лишних управленческих звеньев. Это помогает снизить стоимость договора без сокращения объёма проектирования.",
  },
  {
    icon: Layers,
    title: "Решение под ваш объект",
    text: "Учитываем существующее оборудование, режим работы и планы реконструкции. Сравниваем варианты по стоимости и техническим ограничениям.",
  },
];

export function Benefits() {
  return (
    <section className="benefits" id="about">
      <div className="container">
        <Label>О компании</Label>
        <div className="section-header">
          <h2>Почему выбирают нас</h2>
          <Link className="text-link" to="/about">
            Подробнее о компании <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="benefits__grid">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="benefits__item" key={title}>
              <Icon className="benefits__icon" size={42} strokeWidth={1.4} />
              <h3 className="benefits__title">{title}</h3>
              <p className="benefits__description">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
