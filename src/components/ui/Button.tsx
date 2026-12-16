import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
}

export function Button({
  children,
  href = "#contact",
}: ButtonProps) {
  return (
    <Link className="button" to={href}>
      {children}
      <ArrowUpRight size={20} />
    </Link>
  );
}
