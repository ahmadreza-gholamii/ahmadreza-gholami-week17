import { useContext } from "react";
import { ContactsContext } from "../context/ContactsContext";

export function useContacts() {
  const context = useContext(ContactsContext);
  
  if (!context) {
    throw new Error("useContacts must be used inside ContactsProvider");
  }
  return context;
}
