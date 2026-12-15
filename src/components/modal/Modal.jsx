/* eslint-disable react/prop-types */
import { useEffect, useId } from "react";

function Modal({
  title,
  description,
  onClose,
  canClose = true,
  children,
  panelClassName = "max-w-2xl max-h-[92vh] overflow-y-auto border-sky-400 p-4 sm:p-6 dark:border-sky-500/70",
  headerClassName = "mb-5",
  titleClassName = "text-xl font-bold",
  descriptionClassName = "mt-1 text-sm text-slate-500 dark:text-slate-400",
}) {
  const titleId = useId();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && canClose) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canClose, onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && canClose) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`my-auto w-full rounded-3xl border bg-white shadow-2xl dark:bg-slate-900 ${panelClassName}`}
      >
        <div className={headerClassName}>
          <h2
            id={titleId}
            className={`tracking-tight text-slate-900 dark:text-white ${titleClassName}`}
          >
            {title}
          </h2>
          {description && (
            <p className={descriptionClassName}>
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
export default Modal;
