/* eslint-disable react/prop-types */
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ConfirmationModal from "../modal/ConfirmationModal";
import { FiTrash2 } from "react-icons/fi";
import { useContacts } from "../../hooks/useContacts";
import { useLanguage } from "../../context/LanguageContext";

function DeleteContact({ contact, iconOnly = false }) {
  const { deleteContacts } = useContacts();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const confirmationName =
    contact.fullName || contact.name || t("contact.unnamed");

  const handleDelete = async () => {
    await deleteContacts(contact.id);
    if (location.pathname.startsWith("/contacts/")) {
      navigate("/");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setDeleteModalOpen(true)}
        aria-label={t("action.deleteNamed", { name: confirmationName })}
        title={t("action.deleteContact")}
        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/10"
      >
        <FiTrash2 aria-hidden="true" size={18} />
        {!iconOnly && (
          <span className="hidden lg:inline">{t("action.delete")}</span>
        )}
      </button>
      {deleteModalOpen && (
        <ConfirmationModal
          title={t("modal.confirmDeletion")}
          message={t("modal.deleteSingle", { name: confirmationName })}
          confirmLabel={t("action.delete")}
          pendingLabel={t("action.deleting")}
          errorMessageKey="error.moveToTrashFailed"
          onConfirm={handleDelete}
          onClose={() => setDeleteModalOpen(false)}
        />
      )}
    </>
  );
}

export default DeleteContact;