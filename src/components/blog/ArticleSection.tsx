import { FileText, ArrowUpRight } from "lucide-react";
import { Button } from "../ui/Button";
import { type ArticleBlock } from "../../data/articles";

interface ArticleSectionProps {
  block: ArticleBlock;
}

export function ArticleSection({ block }: ArticleSectionProps) {
  switch (block.type) {
    case "heading":
      return <h2 className="article__heading">{block.text}</h2>;
    case "paragraph":
      return <p>{block.text}</p>;
    case "cta":
      return (
        <aside className="surface-muted article__cta">
          {block.title && <h3 className="article__cta-title">{block.title}</h3>}
          <Button href="/contacts">{block.text}</Button>
        </aside>
      );
    case "pdf":
      return (
        <a className="text-link" href={block.href} target="_blank" rel="noreferrer">
          <FileText size={19} />
          {block.text} <ArrowUpRight size={16} />
        </a>
      );
    case "table":
      return (
        <div style={{ overflowX: "auto" }}>
          <table className="article__table">
            <thead>
              <tr>
                {block.headers.map((name, i) => (
                  <th className="article__cell" scope="col" key={i}>{name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => <td className="article__cell" key={j}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
