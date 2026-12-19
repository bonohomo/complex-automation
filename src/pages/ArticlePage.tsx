import { Link, useParams } from "react-router-dom";
import { ArticleSection } from "../components/blog/ArticleSection";
import { articles } from "../data/articles";

export function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  return (
    <section className="container prose article">
      <Link className="text-link" to="/blog">
        ← Все статьи
      </Link>
      <h1 className="article__title">{article?.title ?? "Статья не найдена"}</h1>
      {article?.date && <small>{article.date}</small>}
      {article?.content.map((block, index) => (
        <ArticleSection key={index} block={block} />
      ))}
    </section>
  );
}
