import * as yup from "yup";
import {
  ADDITIONAL_PHONE_TYPES,
  normalizePhone,
} from "../utils/validation";

const isValidIranianPhone = (value) => {
  if (!value) return true;
  return /^09\d{9}$/.test(normalizePhone(value));
};

const optionalPhoneSchema = yup
  .string()
  .trim()
  .test("valid-iranian-phone", "validation.phoneInvalid", isValidIranianPhone)
  .default("");

const contactSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .min(3, "validation.fullNameMin")
    .required("validation.fullNameRequired"),
  phone: yup
    .string()
    .trim()
    .required("validation.phoneRequired")
    .test(
      "valid-iranian-phone",
      "validation.phoneInvalid",
      isValidIranianPhone,
    )
    .default(""),
  additionalPhones: yup
    .array()
    .of(
      yup.object({
        type: yup.string().oneOf(ADDITIONAL_PHONE_TYPES).required(),
        number: optionalPhoneSchema,
      }),
    )
    .max(ADDITIONAL_PHONE_TYPES.length)
    .default([]),
  email: yup
    .string()
    .trim()
    .email("validation.emailInvalid")
    .defined()
    .default(""),
  company: yup.string().defined().default(""),
  job: yup.string().defined().default(""),
  notes: yup.string().defined().default(""),
  avatar: yup.string().defined().default(""),
  isFavorite: yup.boolean().default(false),
});

export default contactSchema;
