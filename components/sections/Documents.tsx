import { Link } from "react-router-dom";
import { ArrowUpRight, FileText } from "lucide-react";
import { Label } from "../ui/Label";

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

interface DocumentsProps {
  standalone?: boolean;
}

export function Documents({ standalone = false }: DocumentsProps) {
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
              Выписка из реестра относится к организации. Уведомление,
              свидетельства и сертификат подтверждают квалификацию и обучение
              специалиста. Каждый файл открывается в новой вкладке.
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
