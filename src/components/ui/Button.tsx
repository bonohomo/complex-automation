import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export function Button({
  children,
  href = "#contact",
}: {
  children: ReactNode;
  href?: string;
}) {
  return (
    <Link className="button" to={href}>
      {children}
      <ArrowUpRight size={20} />
    </Link>
  );
}
