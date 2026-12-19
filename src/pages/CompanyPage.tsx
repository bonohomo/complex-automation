import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Label } from "../components/ui/Label";
import { Contact } from "../components/sections/Contact";

export function CompanyPage() {
  return (
    <>
      <section className="company-hero">
        <div className="container company-hero__inner">
          <Label>О компании</Label>
          <h1 className="company-hero__title">
            Комплексная
            <br />
            <em>автоматизация</em>
          </h1>
          <p>
            Мы — проектная компания из Кстова Нижегородской области.
            Разрабатываем системы управления для новых и действующих
            производств, включая опасные промышленные объекты.
          </p>
          <div className="action-group company-hero__actions">
            <Button href="/contacts">Обсудить задачу</Button>
            <Link to="/projects">
              Наши проекты <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
      <section className="container layout-split prose company">
        <div>
          <Label>Подход</Label>
          <h2>Как мы работаем</h2>
        </div>
        <div>
          <h3>Изучаем производство</h3>
          <p>
            Обсуждаем с инженерами предприятия, какие процессы нужно
            автоматизировать. При реконструкции уточняем, какое оборудование
            останется в работе и как подключить к нему новые системы.
          </p>
          <h3>Сравниваем варианты</h3>
          <p>
            Для каждого варианта оцениваем состав оборудования, объём монтажа и
            затраты на эксплуатацию. Объясняем, как выбранная схема повлияет на
            проект и его стоимость.
          </p>
          <h3>Готовим документацию</h3>
          <p>
            Разрабатываем проектную и рабочую документацию, пишем прикладные
            программы для АСУ ТП. При необходимости ведём авторский надзор.
          </p>
          <Link className="text-link" to="/documents">
            Документы и квалификация <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="surface-muted company-quote">
        <div className="container">
          <Label>Девиз компании</Label>
          <blockquote className="company-quote__text">
            «Находить самые оптимальные с технической, экономической и
            юридической точек зрения решения для выполнения задач заказчика».
          </blockquote>
        </div>
      </section>
      <Contact />
    </>
  );
}
