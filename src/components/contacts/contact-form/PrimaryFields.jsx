/* eslint-disable react/prop-types */
import { FiPhone, FiUser } from "react-icons/fi";
import FormField from "./FormField";
import { useLanguage } from "../../../context/LanguageContext";

function PrimaryFields({ register, errors }) {
  const { t } = useLanguage();
  const inputClassName =
    "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-sky-500/10";

  return (
    <>
      <FormField
        id="fullName"
        label={
          <>
            {t("form.fullName")} <span className="text-rose-500">*</span>
          </>
        }
        Icon={FiUser}
        error={errors.fullName?.message && t(errors.fullName.message)}
      >
        <input
          id="fullName"
          {...register("fullName")}
          className={`${inputClassName} ${errors.fullName ? "border-rose-400" : ""}`}
          autoComplete="name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
        />
      </FormField>

      <FormField
        id="phone"
        label={
          <>
            {t("form.phone")} <span className="text-rose-500">*</span>
          </>
        }
        Icon={FiPhone}
        error={errors.phone?.message && t(errors.phone.message)}
      >
        <input
          id="phone"
          type="tel"
          {...register("phone")}
          className={`${inputClassName} ${errors.phone ? "border-rose-400" : ""}`}
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
      </FormField>
    </>
  );
}

export default PrimaryFields;
