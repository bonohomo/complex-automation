import { NavLink } from "react-router-dom";

const links = [
  ["about", "О компании"],
  ["projects", "Проекты"],
  ["documents", "Документы"],
  ["blog", "Блог"],
  ["contacts", "Контакты"],
];

interface NavProps {
  className?: string;
  close?: () => void;
}

export function Nav({ className, close }: NavProps) {
  return (
    <nav className={className ? `nav ${className}` : "nav"}>
      {links.map(([id, name]) => (
        <NavLink
          key={id}
          className={({ isActive }) =>
            isActive ? "nav__link nav__link--active" : "nav__link"
          }
          onClick={close}
          to={"/" + id}
        >
          {name}
        </NavLink>
      ))}
    </nav>
  );
}
