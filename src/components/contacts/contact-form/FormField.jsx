/* eslint-disable react/prop-types */
function FormField({
  id,
  label,
  Icon,
  error,
  className = "",
  action,
  children,
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <div className="mb-1.5 flex min-h-6 items-center gap-2">
        <label
          htmlFor={id}
          className="flex min-w-0 items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          {Icon && (
            <Icon aria-hidden="true" size={16} className="text-slate-400" />
          )}
          {label}
        </label>
        {action}
      </div>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs text-rose-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
