const normalizePhone = (phone) => {
  return phone.replace(/\D/g, "").replace(/^(?:0098|98)/, "0");
};

const validateNoRepeat = (name, value, contacts, selectedContact) => {
  if (name === "phone" && value.trim()) {
    const normalizedValue = normalizePhone(value);
    const isDuplicate = contacts.some(
      (contact) =>
        normalizePhone(contact.phone) === normalizedValue &&
        contact.id !== selectedContact?.id,
    );
    return isDuplicate ? "validation.phoneDuplicate" : "";
  }
  return "";
};
export { validateNoRepeat, normalizePhone };
