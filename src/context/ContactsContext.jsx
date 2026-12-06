import { createContext, useCallback, useEffect, useReducer } from "react";
import toast from "react-hot-toast";
import {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} from "../services/contactsStorage";
import { contactsReducer, initialState } from "../reducers/contactsReducer";

export const ContactsContext = createContext(null);

// eslint-disable-next-line react/prop-types
export function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(contactsReducer, initialState);

  const refreshContacts = useCallback(async () => {
    try {
      dispatch({ type: "FETCH_START" });
      const data = await getContacts();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: error.message });
      toast.error("Could not load contacts");
    }
  }, []);

  const saveContact = async (formData, selectedContact) => {
    try {
      if (selectedContact) {
        const updatedContact = await updateContact(selectedContact.id, {
          ...formData,
          updatedAt: new Date().toISOString(),
        });
        dispatch({
          type: "UPDATE_CONTACT",
          payload: updatedContact,
        });
        toast.success("Contact Updated");
        return updatedContact;
      }

      const newContact = {
        ...formData,
        isFavorite: false,
        isDeleted: false,
        createdAt: new Date().toISOString(),
        updatedAt: null,
      };
      const createdContact = await createContact(newContact);
      dispatch({
        type: "ADD_CONTACT",
        payload: createdContact,
      });
      toast.success("Contact Created");
      return createdContact;
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: error.message });
      toast.error("Could not save contact");
      throw error;
    }
  };

  const deleteContacts = async (ids) => {
    const selectedIds = Array.isArray(ids) ? ids : [ids];
    try {
      await Promise.all(
        selectedIds.map((id) => updateContact(id, { isDeleted: true })),
      );
      dispatch({
        type: "SOFT_DELETE_CONTACTS",
        payload: selectedIds,
      });
      toast.success("Contact(s) moved to trash!");
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: error.message });
      toast.error("Could not move contacts to trash");
      throw error;
    }
  };

  const restoreContacts = async (ids) => {
    const selectedIds = Array.isArray(ids) ? ids : [ids];
    try {
      await Promise.all(
        selectedIds.map((id) => updateContact(id, { isDeleted: false })),
      );
      dispatch({
        type: "RESTORE_CONTACTS",
        payload: selectedIds,
      });
      toast.success("Contact Restored");
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: error.message });
      toast.error("Could not restore contacts");
      throw error;
    }
  };

  const permanentlyDelete = async (ids) => {
    const selectedIds = Array.isArray(ids) ? ids : [ids];
    try {
      await Promise.all(selectedIds.map((id) => deleteContact(id)));
      dispatch({
        type: "PERMANENT_DELETE_CONTACTS",
        payload: selectedIds,
      });
      toast.success("Contact Deleted Permanently");
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: error.message });
      toast.error("Could not delete contacts");
      throw error;
    }
  };

  const toggleFavorite = async (id) => {
    const contact = state.contacts.find((item) => item.id === id);
    if (!contact) return;
    try {
      const updatedContact = await updateContact(id, {
        isFavorite: !contact.isFavorite,
      });
      dispatch({
        type: "UPDATE_CONTACT",
        payload: updatedContact,
      });
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: error.message });
      toast.error("Could not update favorite");
      throw error;
    }
  };

  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  useEffect(() => {
    refreshContacts();
  }, [refreshContacts]);

  const value = {
    contacts: state.contacts,
    loading: state.loading,
    error: state.error,
    dispatch,
    refreshContacts,
    saveContact,
    deleteContacts,
    restoreContacts,
    permanentlyDelete,
    toggleFavorite,
    clearError,
  };
  return (
    <ContactsContext.Provider value={value}>
      {children}
    </ContactsContext.Provider>
  );
}
