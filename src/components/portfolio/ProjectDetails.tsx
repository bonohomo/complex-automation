import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { type Project } from "../../data/portfolio";

interface ProjectDetailsProps {
  details: Project;
  standalone: boolean;
  close: () => void;
}

export function ProjectDetails({ details, standalone, close }: ProjectDetailsProps) {
  return (
    <Modal title={details.title} close={close}>
      <p className="project-details__description">
        {details.description ||
          "Наименование объекта не указано в референс-листе."}
      </p>
      <dl className="project-details">
        {Object.entries({
          Проект: "№ " + details.id,
          Заказчик: details.customer,
          "Город на карте": details.point?.name,
          "Место работ": details.locality,
          Объект: details.kind,
          "Состав работ": details.scope,
          "Своими силами": (
            <span className="project-details__share">
              {details.share}
              <meter className="project-details__meter"
                aria-label="Доля собственных работ"
                min={0}
                max={100}
                value={parseInt(details.share)}
              />
            </span>
          ),
          Период: details.dates,
        }).map(
          ([label, value]) =>
            value && (
              <div className="project-details__row" key={label}>
                <dt className="project-details__label">{label}</dt>
                <dd className="project-details__value">{value}</dd>
              </div>
            ),
        )}
      </dl>
      {details.article && <a href={details.article}>Читать статью</a>}
      <div onClick={close}>
        <Button href={standalone ? "/contacts" : "#contact"}>
          Обсудить похожую задачу
        </Button>
      </div>
    </Modal>
  );
}
