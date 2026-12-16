import { Brand } from "./Brand";
import { Nav } from "./Nav";
import { phone, tel, email } from "../../data/contacts";

export function Footer() {
  return (
    <footer id="contacts">
      <div className="wrap">
        <div>
          <Brand />
          <Nav />
        </div>
        <div>
          <a href={tel}>{phone}</a>
          <a href={"mailto:" + email}>{email}</a>
          <span>
            607657, Нижегородская обл., г. Кстово,
            <br />
            пр-т Капитана Рачкова, д. 21, пом. 2, оф. 4
          </span>
        </div>
        <div>
          <small>© 2026 ООО «Комплексная автоматизация»</small>
          <small>ИНН 5250077069 · ОГРН 1225200034399</small>
        </div>
      </div>
    </footer>
  );
}
