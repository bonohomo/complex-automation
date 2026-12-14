import { ProjectStats } from "./ProjectStats";
import { Directions, ProjectStory, BudgetExample } from "./HomeSections";
import {
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  Navigate,
} from "react-router-dom";
import { CompanyPage, BlogPage, ArticlePage } from "./Pages";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Phone,
  Menu,
  X,
  MapPinned,
  FileText,
  MessagesSquare,
  ChartNoAxesCombined,
  Layers,
} from "lucide-react";
import { Button, Label } from "./ui";
import { Portfolio } from "./Portfolio";
import { Contact, email, phone, tel } from "./Contact";

const links = [
  ["about", "О компании"],
  ["projects", "Проекты"],
  ["documents", "Документы"],
  ["blog", "Блог"],
  ["contacts", "Контакты"],
];
function Brand() {
  return (
    <Link to="/" className="brand">
      <img src="/mark.svg" alt="" />
      Комплексная
      <br />
      автоматизация
    </Link>
  );
}
function Nav({ close }: { close?: () => void }) {
  return (
    <nav>
      {links.map(([id, name]) => (
        <NavLink key={id} onClick={close} to={"/" + id}>
          {name}
        </NavLink>
      ))}
    </nav>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={open ? "open" : ""}>
      <div className="wrap">
        <Brand />
        <Nav close={() => setOpen(false)} />
        <a className="phone" href={tel} aria-label={"Позвонить " + phone}>
          <Phone size={18} />
          <span>{phone}</span>
        </a>
        <button
          aria-label="Меню"
          aria-expanded={open}
          className="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Hero() {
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
function Benefits() {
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
const docs = [
  ["sro.pdf", "Выписка из реестра членов СРО"],
  [
    "register.pdf",
    "Уведомление НОПРИЗ о включении в реестр специалистов · копия без адреса",
  ],
  [
    "qualification.pdf",
    "Свидетельство о квалификации главного инженера проекта",
  ],
  ["management.webp", "Сертификат по управлению проектами PMI PMBOK"],
  ["training.pdf", "Свидетельство об обучении по автоматике нефтепроводов"],
];
function Documents({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="docs" className="pale">
      <div className="wrap split">
        <div>
          <Label>СРО и достижения</Label>
          <Title className="section-title">Документы и&nbsp;квалификация</Title>
          {!standalone && (
            <Link className="text doc-link" to="/documents">
              О документах <ArrowUpRight size={18} />
            </Link>
          )}
          {standalone && (
            <p className="doc-link">
              Наша команда регулярно подтверждает свою квалификацию: специалисты проходят периодическую аттестацию по промышленной безопасности каждые 5 лет. Действующий комплект документов даёт право вести работы на опасных производственных объектах — мы полностью соответствуем установленным требованиям и готовы к реализации ответственных проектов.
            </p>
          )}
        </div>
        <div>
          {docs.map(([src, name]) => (
            <a
              className="doc"
              key={src}
              href={"/docs/" + src}
              target="_blank"
              rel="noreferrer"
            >
              <FileText />
              <b>{name}</b>
              <small>{src.split(".")[1].toUpperCase()}</small>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer id="contacts">
      <div className="wrap">
        <div>
          <Brand />
          <Nav />
        </div>
        <div>
          <a href={tel}>{phone}</a>
          <a href={"mailto:" + email}>{email}</a>
          <span>
            607657, Нижегородская обл., г. Кстово,
            <br />
            пр-т Капитана Рачкова, д. 21, пом. 2, оф. 4
          </span>
        </div>
        <div>
          <small>© 2026 ООО «Комплексная автоматизация»</small>
          <small>ИНН 5250077069 · ОГРН 1225200034399</small>
        </div>
      </div>
    </footer>
  );
}
function Home() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <ProjectStats />
      </div>
      <Benefits />
      <Directions />
      <Portfolio />
      <ProjectStory />
      <Documents />
      <BudgetExample />
      <Contact />
    </>
  );
}
function Kit() {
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

export default function App() {
  const { pathname, hash, search } = useLocation();
  const path = pathname.replace(/\/$/, "");
  useEffect(() => {
    const title = document.querySelector("main h1")?.textContent;
    document.title =
      (path && title ? title : "Автоматизация промышленных предприятий") +
      " — Комплексная автоматизация";
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [path, hash, search]);
  if (path === "/ui-kit" || search === "?kit") return <Kit />;
  if (!path && ["#blog", "#about", "#contacts"].includes(hash))
    return <Navigate replace to={"/" + hash.slice(1)} />;
  return (
    <>
      <Header key={path} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<CompanyPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="/projects" element={<Portfolio standalone />} />
          <Route path="/documents" element={<Documents standalone />} />
          <Route path="/contacts" element={<Contact standalone />} />
          <Route
            path="*"
            element={
              <section className="wrap">
                <h1>Страница не найдена</h1>
                <Button href="/">На главную</Button>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
