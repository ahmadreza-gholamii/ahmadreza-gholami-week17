import {
  createContext,
  useCallback,
  useEffect,
  useReducer,
  useRef,
} from "react";
import toast from "react-hot-toast";
import {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} from "../services/contactsApi";
import { contactsReducer, initialState } from "../reducers/contactsReducer";
import { useLanguage } from "./LanguageContext";
import { getErrorDescriptor } from "../i18n/errors";

export const ContactsContext = createContext(null);

async function settleContactMutations(ids, mutation) {
  const results = await Promise.all(
    ids.map(async (id) => {
      try {
        await mutation(id);
        return { id, status: "fulfilled" };
      } catch (error) {
        return { id, status: "rejected", error };
      }
    }),
  );

  return {
    successfulIds: results
      .filter((result) => result.status === "fulfilled")
      .map((result) => result.id),
    failures: results.filter((result) => result.status === "rejected"),
  };
}

// eslint-disable-next-line react/prop-types
export function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(contactsReducer, initialState);
  const { t } = useLanguage();
  const translateRef = useRef(t);

  useEffect(() => {
    translateRef.current = t;
  }, [t]);

  const refreshContacts = useCallback(async () => {
    try {
      dispatch({ type: "FETCH_START" });
      const data = await getContacts();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: getErrorDescriptor(error) });
      toast.error(translateRef.current("error.loadFailed"));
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
        toast.success(t("toast.contactUpdated"));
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
      toast.success(t("toast.contactCreated"));
      return createdContact;
    } catch (error) {
      dispatch({ type: "MUTATION_ERROR", payload: getErrorDescriptor(error) });
      toast.error(t("error.saveFailed"));
      throw error;
    }
  };

  const deleteContacts = async (ids) => {
    const selectedIds = [
      ...new Set((Array.isArray(ids) ? ids : [ids]).filter((id) => id != null)),
    ];
    if (selectedIds.length === 0) return;

    const { successfulIds, failures } = await settleContactMutations(
      selectedIds,
      (id) => updateContact(id, { isDeleted: true }),
    );
    if (successfulIds.length > 0) {
      dispatch({ type: "SOFT_DELETE_CONTACTS", payload: successfulIds });
    }
    if (failures.length > 0) {
      const error = failures[0].error;
      dispatch({
        type: "MUTATION_ERROR",
        payload: getErrorDescriptor(error),
      });
      toast.error(t("error.moveToTrashFailed"));
      throw error instanceof Error ? error : new Error(String(error));
    }
    toast.success(t("toast.movedToTrash"));
  };

  const restoreContacts = async (ids) => {
    const selectedIds = [
      ...new Set((Array.isArray(ids) ? ids : [ids]).filter((id) => id != null)),
    ];
    if (selectedIds.length === 0) return;

    const { successfulIds, failures } = await settleContactMutations(
      selectedIds,
      (id) => updateContact(id, { isDeleted: false }),
    );
    if (successfulIds.length > 0) {
      dispatch({ type: "RESTORE_CONTACTS", payload: successfulIds });
    }
    if (failures.length > 0) {
      const error = failures[0].error;
      dispatch({
        type: "MUTATION_ERROR",
        payload: getErrorDescriptor(error),
      });
      toast.error(t("error.restoreFailed"));
      throw error instanceof Error ? error : new Error(String(error));
    }
    toast.success(t("toast.contactRestored"));
  };

  const permanentlyDelete = async (ids) => {
    const selectedIds = [
      ...new Set((Array.isArray(ids) ? ids : [ids]).filter((id) => id != null)),
    ];
    if (selectedIds.length === 0) return;

    const { successfulIds, failures } = await settleContactMutations(
      selectedIds,
      deleteContact,
    );
    if (successfulIds.length > 0) {
      dispatch({
        type: "PERMANENT_DELETE_CONTACTS",
        payload: successfulIds,
      });
    }
    if (failures.length > 0) {
      const error = failures[0].error;
      dispatch({
        type: "MUTATION_ERROR",
        payload: getErrorDescriptor(error),
      });
      toast.error(t("error.permanentDeleteFailed"));
      throw error instanceof Error ? error : new Error(String(error));
    }
    toast.success(t("toast.contactDeleted"));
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
      dispatch({ type: "MUTATION_ERROR", payload: getErrorDescriptor(error) });
      toast.error(t("error.favoriteFailed"));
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
    error: state.fetchError
      ? t(state.fetchError.key, state.fetchError.values)
      : null,
    mutationError: state.mutationError
      ? t(state.mutationError.key, state.mutationError.values)
      : null,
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
