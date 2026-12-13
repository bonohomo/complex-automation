import { Link } from "react-router-dom";
import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";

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
export function Label({ children }: { children: ReactNode }) {
  return <div className="label">{children}</div>;
}
export function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inside">
        <button className="circle close" aria-label="Закрыть" onClick={close}>
          <X />
        </button>
        <h3>{title}</h3>
        {children}
      </div>
    </dialog>
  );
}
