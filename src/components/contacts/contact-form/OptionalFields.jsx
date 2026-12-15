/* eslint-disable react/prop-types */
import { FiBriefcase, FiFileText, FiMail } from "react-icons/fi";
import FormField from "./FormField";
import { useLanguage } from "../../../context/LanguageContext";

function OptionalFields({
  register,
  errors,
  gridClassName = "sm:grid-cols-2",
}) {
  const { t } = useLanguage();
  const inputClassName =
    "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-sky-500/10";

  return (
    <div className={`grid gap-x-4 gap-y-4 ${gridClassName}`}>
      <FormField
        id="email"
        label={t("form.email")}
        Icon={FiMail}
        error={errors.email?.message && t(errors.email.message)}
      >
        <input
          id="email"
          type="email"
          {...register("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`${inputClassName} ${errors.email ? "border-rose-400" : ""}`}
          autoComplete="email"
        />
      </FormField>

      <FormField id="company" label={t("form.company")} Icon={FiBriefcase}>
        <input
          id="company"
          {...register("company")}
          className={inputClassName}
          autoComplete="organization"
        />
      </FormField>

      <FormField id="job" label={t("form.jobTitle")} Icon={FiBriefcase}>
        <input
          id="job"
          {...register("job")}
          className={inputClassName}
          autoComplete="organization-title"
        />
      </FormField>

      <FormField id="notes" label={t("form.notes")} Icon={FiFileText}>
        <textarea
          id="notes"
          {...register("notes")}
          rows={2}
          className={`${inputClassName} resize-y`}
        />
      </FormField>
    </div>
  );
}

export default OptionalFields;
