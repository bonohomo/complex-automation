import { Link, useParams } from "react-router-dom";
import { ArticleSection } from "../components/blog/ArticleSection";
import { articles } from "../data/articles";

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
