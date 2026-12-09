/* eslint-disable react/prop-types */
import { useState } from "react";
import Modal from "./Modal";
import { useLanguage } from "../../context/LanguageContext";
import { localizeError } from "../../i18n/errors";

function ConfirmationModal({
  title,
  message,
  confirmLabel,
  pendingLabel,
  variant = "danger",
  errorMessageKey = "error.actionFailed",
  onConfirm,
  onClose,
}) {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const closeModal = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  const confirmAction = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      setSubmitError(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmButtonClass =
    variant === "success"
      ? "bg-emerald-600 hover:bg-emerald-500"
      : "bg-rose-600 hover:bg-rose-500";

  return (
    <Modal
      title={title}
      description={message}
      onClose={closeModal}
      panelClassName="max-w-md max-h-[92vh] overflow-y-auto border-slate-200 p-6 dark:border-slate-700"
      headerClassName=""
      titleClassName="text-lg font-semibold"
      descriptionClassName="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300"
    >
      {submitError && (
        <p
          role="alert"
          className="mt-3 text-sm text-rose-600 dark:text-rose-300"
        >
          {localizeError(submitError, t, errorMessageKey)}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={closeModal}
          className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200 disabled:opacity-60 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {t("common.cancel")}
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={confirmAction}
          className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition disabled:cursor-wait disabled:opacity-60 ${confirmButtonClass}`}
        >
          {isSubmitting ? pendingLabel : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

export default ConfirmationModal;
