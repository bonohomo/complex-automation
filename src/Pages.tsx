import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Button, Label } from "./ui";
import { articles, type ArticleBlock } from "./articles";
import { Contact } from "./Contact";

export function CompanyPage() {
  return (
    <>
      <section className="intro">
        <div className="wrap">
          <Label>О компании</Label>
          <h1>
            Комплексная
            <br />
            <em>автоматизация</em>
          </h1>
          <p>
            Мы — проектная компания из Кстова Нижегородской области.
            Разрабатываем системы управления для новых и действующих
            производств, включая опасные промышленные объекты.
          </p>
          <div className="actions">
            <Button href="/contacts">Обсудить задачу</Button>
            <Link to="/projects">
              Наши проекты <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap split prose">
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
          <Link className="text" to="/documents">
            Документы и квалификация <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="pale">
        <div className="wrap">
          <Label>Девиз компании</Label>
          <blockquote>
            «Находить самые оптимальные с технической, экономической и
            юридической точек зрения решения для выполнения задач заказчика».
          </blockquote>
        </div>
      </section>
      <Contact />
    </>
  );
}

export function BlogPage() {
  return (
    <section className="wrap prose">
      <Label>Публикации</Label>
      <h1>Блог</h1>
      {articles.length === 0 && <p>Публикаций пока нет.</p>}
      {articles.map((article) => (
        <Link
          key={article.slug}
          className={article.image ? "story split" : "story"}
          style={article.image ? undefined : { display: "block" }}
          to={"/blog/" + article.slug}
        >
          {article.image && <img src={article.image} alt="" loading="lazy" />}
          <div>
            <Label>
              {article.category}
              {article.date && " · " + article.date}
            </Label>
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <span className="text">
              Читать статью <ArrowRight size={18} />
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}

function ArticleSection({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "heading":
      return <h2>{block.text}</h2>;
    case "paragraph":
      return <p>{block.text}</p>;
    case "cta":
      return (
        <aside className="pale">
          {block.title && <h3>{block.title}</h3>}
          <Button href="/contacts">{block.text}</Button>
        </aside>
      );
    case "pdf":
      return (
        <a className="text" href={block.href} target="_blank" rel="noreferrer">
          <FileText size={19} />
          {block.text} <ArrowUpRight size={16} />
        </a>
      );
    case "table":
      return (
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                {block.headers.map((name, i) => (
                  <th scope="col" key={i}>{name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => <td key={j}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  return (
    <section className="wrap prose reading">
      <Link className="text" to="/blog">
        ← Все статьи
      </Link>
      <h1>{article?.title ?? "Статья не найдена"}</h1>
      {article?.date && <small>{article.date}</small>}
      {article?.content.map((block, index) => (
        <ArticleSection key={index} block={block} />
      ))}
    </section>
  );
}
