import { Link } from "react-router-dom";

interface BrandProps {
  className?: string;
}

export function Brand({ className }: BrandProps) {
  return (
    <Link to="/" className={className ? `brand ${className}` : "brand"}>
      <img className="brand__image" src="/mark.svg" alt="" />
      Комплексная
      <br />
      автоматизация
    </Link>
  );
}
