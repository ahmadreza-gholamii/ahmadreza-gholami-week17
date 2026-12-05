/* eslint-disable react/prop-types */
import { useState } from "react";

function DeleteModal({
  user,
  selectedUsers = [],
  isGroupDelete = false,
  onConfirm,
  setModalOpen,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const fullName = user?.fullName || user?.name || "this contact";

  const confirmDeletion = async () => {
    setIsSubmitting(true);
    setSubmitError("");
    try {
      await onConfirm();
      setModalOpen(false);
    } catch (error) {
      setSubmitError(
        error.message || "Could not delete contact(s). Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      setModalOpen(false);
    }
  };
  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Confirm deletion
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {isGroupDelete
            ? `Are you sure you want to delete ${selectedUsers.length} selected contacts?`
            : `Are you sure you want to delete ${fullName}?`}
        </p>
        {submitError && (
          <p
            role="alert"
            className="mt-3 text-sm text-rose-600 dark:text-rose-300"
          >
            {submitError}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setModalOpen(false)}
            className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={confirmDeletion}
            className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default DeleteModal;
