/* eslint-disable react/prop-types */
import { useFieldArray } from "react-hook-form";
import {
  FiBriefcase,
  FiMoreHorizontal,
  FiPhone,
  FiPlus,
  FiStar,
  FiUser,
  FiX,
} from "react-icons/fi";
import FormField from "./FormField";
import { useLanguage } from "../../../context/LanguageContext";
import { ADDITIONAL_PHONE_TYPES } from "../../../utils/validation";

const phoneTypeIcons = {
  work: FiBriefcase,
  main: FiStar,
  other: FiMoreHorizontal,
};

function PrimaryFields({ register, control, errors }) {
  const { t } = useLanguage();
  const { fields, insert, remove } = useFieldArray({
    control,
    name: "additionalPhones",
  });
  const nextPhoneType = ADDITIONAL_PHONE_TYPES.find(
    (type) => !fields.some((field) => field.type === type),
  );
  const addPhone = () => {
    if (!nextPhoneType) return;

    const typeIndex = ADDITIONAL_PHONE_TYPES.indexOf(nextPhoneType);
    const insertionIndex = fields.findIndex(
      (field) =>
        ADDITIONAL_PHONE_TYPES.indexOf(field.type) > typeIndex,
    );
    insert(
      insertionIndex === -1 ? fields.length : insertionIndex,
      { type: nextPhoneType, number: "" },
    );
  };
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

      <div className="min-w-0">
        <div className="grid grid-cols-2 gap-3">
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
          {fields.map((field, index) => {
            const id = `additionalPhones.${index}.number`;
            const error = errors.additionalPhones?.[index]?.number;
            const Icon = phoneTypeIcons[field.type] || FiPhone;
            const label = t(`form.phone${field.type}`);

            return (
              <FormField
                key={field.id}
                id={id}
                label={label}
                Icon={Icon}
                error={error?.message && t(error.message)}
                className="phone-field-enter"
                action={
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    aria-label={t("form.removePhoneNamed", { name: label })}
                    title={t("form.removePhoneNamed", { name: label })}
                    className="ms-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-rose-300 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:text-rose-600 dark:text-rose-300/50 dark:hover:bg-rose-400/10 dark:hover:text-rose-200"
                  >
                    <FiX aria-hidden="true" size={15} />
                  </button>
                }
              >
                <input
                  id={id}
                  type="tel"
                  {...register(id)}
                  className={`${inputClassName} ${error ? "border-rose-400" : ""}`}
                  autoComplete="off"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${id}-error` : undefined}
                />
              </FormField>
            );
          })}
          {nextPhoneType && (
            <button
              type="button"
              onClick={addPhone}
              aria-label={t("form.addPhone")}
              title={t("form.addPhone")}
              className="flex h-8 w-8 self-end mb-2 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shadow-sm transition hover:bg-emerald-200 hover:text-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-300 dark:bg-emerald-400/15 dark:text-emerald-300 dark:hover:bg-emerald-400/25"
            >
              <FiPlus aria-hidden="true" size={16} />
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default PrimaryFields;
