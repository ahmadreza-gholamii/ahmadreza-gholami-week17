/* eslint-disable react/prop-types */
import { useState } from "react";

function PermanentDeleteModal({ contact, onConfirm, setModalOpen }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const fullName = contact.fullName || contact.name || "this contact";

  const confirmDeletion = async () => {
    setIsSubmitting(true);
    setSubmitError("");
    try {
      await onConfirm();
      setModalOpen(false);
    } catch (error) {
      setSubmitError(
        error.message || "Could not permanently delete contact. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (event) => {
    if (!isSubmitting && event.target === event.currentTarget) {
      setModalOpen(false);
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="permanent-delete-contact-title"
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <h2
          id="permanent-delete-contact-title"
          className="text-lg font-semibold text-slate-900 dark:text-white"
        >
          Permanently delete contact?
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Delete {fullName} permanently? This action cannot be undone.
        </p>
        {submitError && (
          <p role="alert" className="mt-3 text-sm text-rose-600 dark:text-rose-300">
            {submitError}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setModalOpen(false)}
            className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200 disabled:opacity-60 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={confirmDeletion}
            className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? "Deleting..." : "Delete permanently"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PermanentDeleteModal;
