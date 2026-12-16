import { MapPinned } from "lucide-react";
import { Brand } from "../components/layout/Brand";
import { Button } from "../components/ui/Button";
import { Label } from "../components/ui/Label";
import { ProjectStats } from "../components/sections/ProjectStats";

export function UiKitPage() {
  return (
    <main className="kit wrap">
      <Brand />
      <h1>Дизайн-система</h1>
      <Label>01 / Фирменная графика</Label>
      <img width="420" src="/logo.svg" alt="Логотип" />
      <p>
        В шапке используем компактную компоновку, в документах — горизонтальную.
        Минимальное свободное поле равно половине высоты знака.
      </p>
      <Label>02 / Цвет</Label>
      <div className="colors">
        {Object.entries({
          brand: "Логотип",
          ink: "Заголовки",
          accent: "Действия",
          muted: "Текст",
          pale: "Фон",
          line: "Границы",
        }).map(([key, name]) => (
          <div key={key}>
            <div style={{ background: "var(--" + key + ")" }} />
            {name}
            <br />
            {getComputedStyle(document.documentElement).getPropertyValue(
              "--" + key,
            )}
          </div>
        ))}
      </div>
      <Label>03 / Montserrat</Label>
      <h1>Заголовок H1</h1>
      <h2>Заголовок раздела H2</h2>
      <h3>Заголовок карточки H3</h3>
      <p>Основной текст · 16 px / 1,6 · 400</p>
      <small>Подпись · 13 px</small>
      <Label>04 / Компоненты</Label>
      <div className="actions">
        <Button href="/">К главной</Button>
        <a href="/#projects">
          <MapPinned />
          Карта проектов
        </a>
        <button disabled className="button">
          Недоступно
        </button>
      </div>
      <label>
        Предприятие
        <input placeholder="Название компании" />
      </label>
      <Label>05 / Сетка и движение</Label>
      <p>
        Ширина до 1320 px. Три колонки преимуществ, две колонки для документов и
        формы, одна на телефоне. Шаг отступов 8 px. Микроанимации 200–450 мс.
        Автопоказ карты через 9 секунд, остановка при ручном выборе.
      </p>
      <ProjectStats />
      <Button href="/#projects">Карта в работе</Button>
    </main>
  );
}
