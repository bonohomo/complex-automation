import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  title: string;
  children: ReactNode;
  close: () => void;
}

export function Modal({
  title,
  children,
  close,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog className="modal"
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="modal__body">
        <button className="icon-button modal__close" aria-label="Закрыть" onClick={close}>
          <X />
        </button>
        <h3 className="modal__title">{title}</h3>
        {children}
      </div>
    </dialog>
  );
}
