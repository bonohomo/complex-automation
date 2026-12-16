import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Brand } from "./Brand";
import { Nav } from "./Nav";
import { phone, tel } from "../../data/contacts";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={open ? "open" : ""}>
      <div className="wrap">
        <Brand />
        <Nav close={() => setOpen(false)} />
        <a className="phone" href={tel} aria-label={"Позвонить " + phone}>
          <Phone size={18} />
          <span>{phone}</span>
        </a>
        <button
          aria-label="Меню"
          aria-expanded={open}
          className="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
