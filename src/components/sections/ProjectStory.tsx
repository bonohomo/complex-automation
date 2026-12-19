import { ClipboardCheck, FilePenLine } from "lucide-react";
import { Button } from "../ui/Button";
import { Label } from "../ui/Label";
import { useInView } from "../../hooks/useInView";

const projectStages = [
  {
    icon: FilePenLine,
    period: "Март — июль 2024",
    title: "Рабочая документация",
    description:
      "Консультировали проектировщиков по разделам АК и АТХ для системы автоматического учёта топлива.",
  },
  {
    icon: ClipboardCheck,
    period: "Апрель — сентябрь 2025",
    title: "Авторский надзор",
    description:
      "При внедрении системы проверяли, соответствуют ли работы на складе проектной документации.",
  },
];

export function ProjectStory() {
  const { ref, visible } = useInView<HTMLOListElement>();

  return (
    <section className="container project-story" id="perm" aria-labelledby="perm-title">
      <div className="project-story__intro">
        <Label>Проект в деталях · Пермь</Label>
        <h2 className="project-story__title" id="perm-title">
          Автоматический учёт топлива на складе ГСМ
        </h2>
        <p className="project-story__description">
          На действующем складе в Перми требовалось автоматизировать учёт
          топлива. Мы подключились к проекту дважды — при подготовке документации
          и на этапе внедрения системы.
        </p>
      </div>
      <ol className="project-story__steps" ref={ref} data-visible={visible} aria-label="Этапы работы над проектом">
        {projectStages.map(({ icon: Icon, period, title, description }, index) => (
          <li className="project-story__step" key={title}>
            <div className="project-story__stage">
              <Icon aria-hidden="true" size={24} strokeWidth={1.6} />
              Этап {index + 1}
              <span className="project-story__period">{period}</span>
            </div>
            <h3 className="project-story__heading">{title}</h3>
            <p className="project-story__description">{description}</p>
          </li>
        ))}
      </ol>
      <Button>Обсудить похожую задачу</Button>
    </section>
  );
}
