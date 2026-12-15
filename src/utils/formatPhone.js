function formatIranianPhone(phone) {
  if (typeof phone !== "string") return phone;

  const digits = phone.replace(/\D/g, "");
  const isInternational = /^(?:0098|98)/.test(digits);
  const nationalNumber = isInternational
    ? `0${digits.replace(/^(?:0098|98)/, "")}`
    : digits;

  if (!/^09\d{9}$/.test(nationalNumber)) return phone;

  const localNumber = `${nationalNumber.slice(0, 4)} ${nationalNumber.slice(4, 7)} ${nationalNumber.slice(7)}`;
  return isInternational
    ? `+98 ${nationalNumber.slice(1, 4)} ${nationalNumber.slice(4, 7)} ${nationalNumber.slice(7)}`
    : localNumber;
}

export default formatIranianPhone;
