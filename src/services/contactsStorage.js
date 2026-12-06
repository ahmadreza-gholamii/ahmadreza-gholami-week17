const STORAGE_KEY = "contacts";

const readContacts = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Could not read contacts:", error);
    throw new Error("Could not load contacts");
  }
};

const writeContacts = (contacts) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  } catch (error) {
    console.error("Could not save contacts:", error);
    throw new Error("Could not save contacts");
  }
};

export const getContacts = async () => {
  return readContacts();
};

export const createContact = async (contact) => {
  const contacts = readContacts();
  const newContact = {
    ...contact,
    id: crypto.randomUUID(),
  };
  writeContacts([...contacts, newContact]);
  return newContact;
};

export const updateContact = async (id, updatedData) => {
  const contacts = readContacts();
  const contact = contacts.find((item) => item.id === id);
  if (!contact) throw new Error("Contact not found");
  const updatedContact = { ...contact, ...updatedData };
  writeContacts(
    contacts.map((item) => (item.id === id ? updatedContact : item)),
  );
  return updatedContact;
};

export const deleteContact = async (id) => {
  const contacts = readContacts();
  const filteredContacts = contacts.filter((item) => item.id !== id);
  if (filteredContacts.length === contacts.length) {
    throw new Error("Contact not found");
  }
  writeContacts(filteredContacts);
};
