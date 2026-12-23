import { type FormEvent, useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { Label } from "../ui/Label";
import { email, phone, tel } from "../../data/contacts";

interface ContactProps {
  standalone?: boolean;
}

export function Contact({ standalone = false }: ContactProps) {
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
    <section id="contact" className="contact">
      <div className="container layout-split">
        <div className="contact__intro">
          <Label>Консультация</Label>
          <Title className="section-heading">
            {standalone ? "Контакты" : "Обсудим ваш проект?"}
          </Title>
          {standalone && (
            <p className="contact__text">
              607657, Нижегородская обл., г. Кстово, пр-т Капитана Рачкова, д.
              21, пом. 2, оф. 4
            </p>
          )}
          <p className="contact__text">
            Расскажите, что нужно спроектировать или изменить на предприятии.
            Инженер подскажет, какие исходные данные понадобятся для оценки
            работ.
          </p>
          <a className="contact__link" href={tel}>{phone}</a>
          <a className="contact__link" href={"mailto:" + email}>{email}</a>
        </div>
        <form
          className="contact__form ym-hide-content"
          onSubmit={prepare}
          onChange={() => {
            setDraft("");
            setCopied(false);
          }}
        >
          <label className="contact__field">
            Ваше имя
            <input className="ym-disable-keys"
              name="name"
              autoComplete="name"
              required
              pattern=".*\S.*"
              maxLength={70}
            />
          </label>
          <label className="contact__field">
            Телефон или электронная почта
            <input className="ym-disable-keys"
              name="contact"
              required
              pattern="([^@\s]+@[^@\s]+[.][^@\s]+|\+?([ \(\)\-]*[0-9]){7,15})"
              title="Укажите телефон с кодом города или email"
              maxLength={120}
            />
          </label>
          <label className="contact__field">
            Предприятие <small>необязательно</small>
            <input className="ym-disable-keys" name="company" autoComplete="organization" maxLength={120} />
          </label>
          <label className="contact__field">
            Задача <small>необязательно</small>
            <textarea className="ym-disable-keys" name="task" rows={3} maxLength={500} />
          </label>
          <small>
            Данные остаются в браузере до открытия почты или копирования текста.{" "}
            <a href="/privacy.html" target="_blank" rel="noreferrer">
              <u>Политика обработки персональных данных</u>
            </a>
          </small>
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
            <div className="contact__draft">
              <p className="contact__text">{draft}</p>
              <button
                type="button"
                className="button"
                onClick={() => {
                  const subject = encodeURIComponent("Консультация по проектированию");
                  window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(draft)}`;
                }}
              >
                Открыть почту <ArrowUpRight />
              </button>
              <button
                className="text-link contact__copy"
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
