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
    <section id="about">
      <div className="wrap">
        <Label>О компании</Label>
        <div className="heading">
          <h2>Почему выбирают нас</h2>
          <Link className="text" to="/about">
            Подробнее о компании <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="features">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon size={42} strokeWidth={1.4} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
