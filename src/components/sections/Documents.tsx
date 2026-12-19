import { Link } from "react-router-dom";
import { ArrowUpRight, FileText } from "lucide-react";
import { Label } from "../ui/Label";

const docs = [
  ["sro.pdf", "Выписка из реестра членов СРО"],
  [
    "register.pdf",
    "Уведомление НОПРИЗ о включении в реестр специалистов",
  ],
  [
    "qualification.pdf",
    "Свидетельство о квалификации главного инженера проекта",
  ],
  ["management.webp", "Сертификат по управлению проектами PMI PMBOK"],
  ["training.pdf", "Свидетельство об обучении по автоматике нефтепроводов"],
  ["reference-list.pdf", "Референс лист"],
];

interface DocumentsProps {
  standalone?: boolean;
}

export function Documents({ standalone = false }: DocumentsProps) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="docs" className="surface-muted documents">
      <div className="container layout-split">
        <div>
          <Label>СРО и достижения</Label>
          <Title className="section-heading">Документы и&nbsp;квалификация</Title>
          {!standalone && (
            <Link className="text-link documents__info" to="/documents">
              О документах <ArrowUpRight className="documents__link-icon" size={18} />
            </Link>
          )}
          {standalone && (
            <p className="documents__info">
              Выписка из реестра относится к организации. Уведомление,
              свидетельства и сертификат подтверждают квалификацию и обучение
              специалиста. Каждый файл открывается в новой вкладке.
            </p>
          )}
        </div>
        <div>
          {docs.map(([src, name]) => (
            <a
              className="documents__item"
              key={src}
              href={"/docs/" + src}
              target="_blank"
              rel="noreferrer"
            >
              <FileText className="documents__icon" />
              <b>{name}</b>
              <small className="documents__format">{src.split(".")[1].toUpperCase()}</small>
              <ArrowUpRight className="documents__arrow" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
