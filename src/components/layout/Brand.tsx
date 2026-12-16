import { Link } from "react-router-dom";

export function Brand() {
  return (
    <Link to="/" className="brand">
      <img src="/mark.svg" alt="" />
      Комплексная
      <br />
      автоматизация
    </Link>
  );
}
