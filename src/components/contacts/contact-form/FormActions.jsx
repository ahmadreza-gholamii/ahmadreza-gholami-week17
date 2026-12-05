import PropTypes from "prop-types";
import { FiArrowLeft, FiArrowRight, FiCheck, FiLoader } from "react-icons/fi";

const buttonClassName =
  "inline-flex min-h-10 min-w-20 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-3 py-2 text-sm font-semibold transition";
const cancelClassName =
  "border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-500/60 dark:text-rose-400 dark:hover:bg-rose-500/10";
const backClassName =
  "border-sky-300 text-sky-700 hover:bg-sky-50 dark:border-sky-500/60 dark:text-sky-400 dark:hover:bg-sky-500/10";
const primaryClassName =
  "border-sky-600 bg-sky-600 text-white shadow-sm hover:border-sky-500 hover:bg-sky-500";

function FormActions({
  mode,
  primaryLabel,
  isSubmitting,
  onCancel,
  onBack,
  onPrimary,
}) {
  const hasBack = mode === "optional" || mode === "avatar";

  return (
    <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onCancel}
          className={`${buttonClassName} ${cancelClassName}`}
        >
          Cancel
        </button>
        {hasBack && (
          <button
            type="button"
            onClick={onBack}
            className={`${buttonClassName} ${backClassName}`}
          >
            <FiArrowLeft aria-hidden="true" size={14} /> Back
          </button>
        )}
      </div>
      <button
        type={mode === "avatar" || mode === "edit" ? "submit" : "button"}
        disabled={isSubmitting}
        onClick={
          mode === "avatar" || mode === "edit"
            ? undefined
            : (event) => {
                event.preventDefault();
                onPrimary();
              }
        }
        className={`${buttonClassName} ${primaryClassName} disabled:cursor-wait disabled:opacity-60`}
      >
        {isSubmitting ? "Saving..." : primaryLabel}
        {isSubmitting ? (
          <FiLoader aria-hidden="true" className="animate-spin" size={16} />
        ) : mode === "avatar" || mode === "edit" ? (
          <FiCheck aria-hidden="true" size={14} />
        ) : (
          <FiArrowRight aria-hidden="true" size={14} />
        )}
      </button>
    </div>
  );
}

export default FormActions;

FormActions.propTypes = {
  mode: PropTypes.oneOf(["first", "optional", "avatar", "edit"]).isRequired,
  primaryLabel: PropTypes.string.isRequired,
  isSubmitting: PropTypes.bool,
  onCancel: PropTypes.func.isRequired,
  onBack: PropTypes.func,
  onPrimary: PropTypes.func,
};
