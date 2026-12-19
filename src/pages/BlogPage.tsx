import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Label } from "../components/ui/Label";
import { articles } from "../data/articles";
import { Contact } from "../components/sections/Contact";

export function BlogPage() {
  return (
    <>
    <section className="container prose blog">
      <Label>Публикации</Label>
      <h1>Блог</h1>
      {articles.length === 0 && <p>Публикаций пока нет.</p>}
      {articles.map((article) => (
        <Link
          key={article.slug}
          className={article.image ? "blog-card blog-card--illustrated layout-split" : "blog-card"}
          style={article.image ? undefined : { display: "block" }}
          to={"/blog/" + article.slug}
        >
          {article.image && <img className="blog-card__image" src={article.image} alt="" loading="lazy" />}
          <div>
            <Label>
              {article.category}
              {article.date && " · " + article.date}
            </Label>
            <h2 className="blog-card__title">{article.title}</h2>
            <p>{article.description}</p>
            <span className="text-link">
              Читать статью <ArrowRight size={18} />
            </span>
          </div>
        </Link>
      ))}
    </section>
    <Contact />
    </>
  );
}
