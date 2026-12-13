import { type FormEvent, useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { Label } from "./ui";
export const email = "dmitry.anischenko@complex-automation.ru";
export const phone = "+7 (930) 819-97-01";
export const tel = "tel:+79308199701";

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setDraft(
      [
        "Прошу проконсультировать по проектированию.",
        "Имя — " + data.get("name"),
        "Контакт — " + data.get("contact"),
        "Предприятие — " + (data.get("company") || "не указано"),
        String(data.get("task")),
      ].join("\n"),
    );
  }
  return (
    <section id="contact">
      <div className="wrap split">
        <div>
          <Label>Консультация</Label>
          <Title className="section-title">
            {standalone ? "Контакты" : "Обсудим ваш проект?"}
          </Title>
          {standalone && (
            <p>
              607657, Нижегородская обл., г. Кстово, пр-т Капитана Рачкова, д.
              21, пом. 2, оф. 4
            </p>
          )}
          <p>
            Расскажите, что нужно спроектировать или изменить на предприятии.
            Инженер подскажет, какие исходные данные понадобятся для оценки
            работ.
          </p>
          <a href={tel}>{phone}</a>
          <a href={"mailto:" + email}>{email}</a>
        </div>
        <form
          onSubmit={prepare}
          onChange={() => {
            setDraft("");
            setCopied(false);
          }}
        >
          <label>
            Ваше имя
            <input
              name="name"
              autoComplete="name"
              required
              pattern=".*\S.*"
              maxLength={70}
            />
          </label>
          <label>
            Телефон или электронная почта
            <input
              name="contact"
              required
              pattern="([^@\s]+@[^@\s]+[.][^@\s]+|\+?([ \(\)\-]*[0-9]){7,15})"
              title="Укажите телефон с кодом города или email"
              maxLength={120}
            />
          </label>
          <label>
            Предприятие <small>необязательно</small>
            <input name="company" autoComplete="organization" maxLength={120} />
          </label>
          <label>
            Задача <small>необязательно</small>
            <textarea name="task" rows={3} maxLength={500} />
          </label>
          {!draft ? (
            <>
              <button className="button">
                Подготовить заявку <ArrowUpRight />
              </button>
              <small>
                Заявка откроется для проверки. Вы отправите её через свою почту.
              </small>
            </>
          ) : (
            <div className="draft">
              <p>{draft}</p>
              <a
                className="button"
                href={
                  "mailto:" +
                  email +
                  "?subject=" +
                  encodeURIComponent("Консультация по проектированию") +
                  "&body=" +
                  encodeURIComponent(draft)
                }
              >
                Открыть почту <ArrowUpRight />
              </a>
              <button
                className="text"
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(draft);
                    setCopied(true);
                  } catch {
                    window.prompt("Скопируйте текст", draft);
                  }
                }}
              >
                <Copy size={16} />
                {copied ? "Скопировано" : "Скопировать текст"}
              </button>
              <small>
                Чтобы заявка дошла до инженера, отправьте письмо на {email}.
              </small>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
