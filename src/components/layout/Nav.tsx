import { NavLink } from "react-router-dom";

const links = [
  ["about", "О компании"],
  ["projects", "Проекты"],
  ["documents", "Документы"],
  ["blog", "Блог"],
  ["contacts", "Контакты"],
];

export function Nav({ close }: { close?: () => void }) {
  return (
    <nav>
      {links.map(([id, name]) => (
        <NavLink key={id} onClick={close} to={"/" + id}>
          {name}
        </NavLink>
      ))}
    </nav>
  );
}
