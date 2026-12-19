import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Brand } from "./Brand";
import { Nav } from "./Nav";
import { phone, tel } from "../../data/contacts";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={open ? "header header--open" : "header"}>
      <div className="container header__inner">
        <Brand className="header__logo" />
        <Nav className="header__nav" close={() => setOpen(false)} />
        <a className="header__phone" href={tel} aria-label={"Позвонить " + phone}>
          <Phone className="header__phone-icon" size={18} />
          <span className="header__phone-number">{phone}</span>
        </a>
        <button
          aria-label="Меню"
          aria-expanded={open}
          className="header__toggle"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
