import { MapPinned } from "lucide-react";
import { Button } from "../ui/Button";
import { Label } from "../ui/Label";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <Label>Инженерное проектирование</Label>
        <h1>
          Автоматизация
          <br />
          промышленных
          <br />
          <em>предприятий</em>
        </h1>
        <p>
          Проектируем системы управления и&nbsp;безопасности для нефтебаз, НПЗ
          и&nbsp;других опасных производственных объектов.
        </p>
        <div className="actions">
          <Button>Получить консультацию</Button>
          <a href="#projects">
            <MapPinned size={21} />
            Карта проектов
          </a>
        </div>
      </div>
    </section>
  );
}
