import { NavLink } from "react-router-dom";

const links = [
  ["about", "О компании"],
  ["projects", "Проекты"],
  ["documents", "Документы"],
  ["blog", "Блог"],
  ["contacts", "Контакты"],
];

interface NavProps {
  close?: () => void;
}

export function Nav({ close }: NavProps) {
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
