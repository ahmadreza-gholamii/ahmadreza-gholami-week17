/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  findDuplicatePhonePath,
  getAdditionalPhonesForForm,
} from "../../utils/validation";
import ProgressIndicator from "./contact-form/ProgressIndicator";
import PrimaryFields from "./contact-form/PrimaryFields";
import OptionalFields from "./contact-form/OptionalFields";
import AvatarPicker from "./contact-form/AvatarPicker";
import FormActions from "./contact-form/FormActions";
import { useContacts } from "../../hooks/useContacts";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import contactSchema from "../../schema/contactSchema";
import { useLanguage } from "../../context/LanguageContext";
import { localizeError } from "../../i18n/errors";

const initialFormData = {
  fullName: "",
  phone: "",
  additionalPhones: [],
  email: "",
  company: "",
  job: "",
  notes: "",
  avatar: "",
  isFavorite: false,
};

function ContactForm({ setModalOpen, selectedContact, onSavingChange }) {
  const { contacts, saveContact } = useContacts();
  const { t } = useLanguage();
  const isEditing = Boolean(selectedContact);
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState(null);
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    trigger,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(contactSchema),
    mode: "onChange",
    defaultValues: initialFormData,
  });

  const fullName = watch("fullName") || "";
  const avatar = watch("avatar");
  const optionalValues = watch(["email", "company", "job", "notes"]);

  useEffect(() => {
    reset(
      selectedContact
        ? {
            ...initialFormData,
            ...selectedContact,
            fullName: selectedContact.fullName ?? selectedContact.name ?? "",
            additionalPhones: getAdditionalPhonesForForm(
              selectedContact.additionalPhones,
            ),
          }
        : initialFormData,
    );
    clearErrors();
    setSubmitError(null);
    setStep(1);
  }, [selectedContact, reset, clearErrors]);

  const validatePhoneNumbersAreUnique = () => {
    const additionalPhones = watch("additionalPhones") || [];
    const phonePaths = [
      "phone",
      ...additionalPhones.map((_, index) => `additionalPhones.${index}.number`),
    ];
    const duplicatePath = findDuplicatePhonePath(
      [
        { path: "phone", value: watch("phone") },
        ...additionalPhones.map((phone, index) => ({
          path: `additionalPhones.${index}.number`,
          value: phone.number,
        })),
      ],
      contacts,
      selectedContact,
    );
    if (duplicatePath) {
      setError(duplicatePath, {
        type: "manual",
        message: "validation.phoneDuplicate",
      });
      return false;
    }

    clearErrors(phonePaths);
    return true;
  };

  const submitHandler = async (data) => {
    if (!validatePhoneNumbersAreUnique()) return;

    setSubmitError(null);
    onSavingChange?.(true);

    try {
      await saveContact(
        {
          ...data,
          additionalPhones: data.additionalPhones.filter((phone) =>
            phone.number.trim(),
          ),
        },
        selectedContact,
      );
      setModalOpen(false);
    } catch (error) {
      setSubmitError(error);
    } finally {
      onSavingChange?.(false);
    }
  };

  const handleFormSubmit = handleSubmit(submitHandler);

  const goToOptionalStep = async () => {
    const isValid = await trigger([
      "fullName",
      "phone",
      "additionalPhones",
    ]);

    if (!isValid) return;
    if (!validatePhoneNumbersAreUnique()) return;

    setStep(2);
  };

  const goToAvatarStep = async () => {
    const isEmailValid = await trigger("email");
    if (!isEmailValid) return;
    setStep(3);
  };

  const skipToAvatarStep = () => {
    setStep(3);
  };

  const setAvatar = (avatar) => {
    setValue("avatar", avatar, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const hasOptionalValue = optionalValues.some((value) => value?.trim());

  const actionMode = isEditing
    ? "edit"
    : step === 1
      ? "first"
      : step === 2
        ? "optional"
        : "avatar";
  const isFinalStep = isEditing || step === 3;

  const primaryLabel = isEditing
    ? t("form.saveChanges")
    : step === 1
      ? t("form.next")
      : step === 2
        ? hasOptionalValue
          ? t("form.next")
          : t("form.skip")
        : t("form.create");

  return (
    <form onSubmit={handleFormSubmit}>
      {!isEditing && <ProgressIndicator step={step} />}

      <div
        key={isEditing ? "edit" : step}
        className="wizard-slide-in min-h-57.5"
        aria-live="polite"
      >
        {submitError && (
          <p
            role="alert"
            className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:bg-rose-400/10 dark:text-rose-300"
          >
            {localizeError(submitError, t, "error.saveFailed")}
          </p>
        )}
        {isEditing ? (
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <PrimaryFields register={register} control={control} errors={errors} />
            <div className="sm:col-span-2">
              <OptionalFields
                register={register}
                errors={errors}
                gridClassName="grid-cols-1 md:grid-cols-2"
              />
            </div>
            <div className="sm:col-span-2">
              <AvatarPicker
                value={avatar}
                fullName={fullName || t("contact.generic")}
                onChange={setAvatar}
                compact
              />
            </div>
          </div>
        ) : step === 1 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <PrimaryFields register={register} control={control} errors={errors} />
          </div>
        ) : step === 2 ? (
          <OptionalFields register={register} errors={errors} />
        ) : (
          <AvatarPicker
            value={avatar}
            fullName={fullName || t("contact.new")}
            onChange={setAvatar}
          />
        )}
      </div>
      <FormActions
        mode={actionMode}
        primaryLabel={primaryLabel}
        isSubmitting={isSubmitting}
        isFinalStep={isFinalStep}
        onCancel={() => setModalOpen(false)}
        onBack={step > 1 && !isEditing ? () => setStep(step - 1) : undefined}
        onPrimary={
          isFinalStep
            ? handleFormSubmit
            : step === 1
              ? goToOptionalStep
              : hasOptionalValue
                ? goToAvatarStep
                : skipToAvatarStep
        }
      />
    </form>
  );
}

export default ContactForm;
