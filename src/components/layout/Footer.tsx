import { Analytics } from "./Analytics";
import { Brand } from "./Brand";
import { Nav } from "./Nav";
import { phone, tel, email } from "../../data/contacts";

export function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="container footer__inner">
        <div className="footer__row">
          <Brand className="footer__logo" />
          <Nav className="footer__nav" />
        </div>
        <div className="footer__row">
          <a href={tel}>{phone}</a>
          <a href={"mailto:" + email}>{email}</a>
          <span>
            607657, Нижегородская обл., г. Кстово,
            <br />
            пр-т Капитана Рачкова, д. 21, пом. 2, оф. 4
          </span>
        </div>
        <div className="footer__row">
          <a href="/privacy.html" target="_blank" rel="noreferrer">Политика обработки персональных данных</a>
          {process.env.YANDEX_METRIKA_ENABLED === "true" && <Analytics />}
        </div>
        <div className="footer__row">
          <small className="footer__legal">© 2026 ООО «Комплексная автоматизация»</small>
          <small className="footer__legal">ИНН 5250077069 · ОГРН 1225200034399</small>
        </div>
      </div>
    </footer>
  );
}
