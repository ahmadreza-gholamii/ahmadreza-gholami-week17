/* eslint-disable react/prop-types */
import { useState } from "react";
import ConfirmationModal from "../modal/ConfirmationModal";
import { FiTrash2 } from "react-icons/fi";
import { useContacts } from "../../hooks/useContacts";
import { useLanguage } from "../../context/LanguageContext";

function GroupDelete({ selectedUsers, onDeleteSuccess, iconOnly = false }) {
  const { deleteContacts } = useContacts();
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);

  const handleDelete = async () => {
    await deleteContacts(selectedUsers);
    onDeleteSuccess();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        aria-label={t("action.deleteSelected", {
          count: selectedUsers.length,
        })}
        title={t("action.deleteSelected", { count: selectedUsers.length })}
        disabled={selectedUsers.length === 0}
        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-30 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/10"
      >
        <FiTrash2 aria-hidden="true" size={18} />
        {!iconOnly && (
          <span>{t("action.deleteSelected", { count: selectedUsers.length })}</span>
        )}
      </button>
      {modalOpen && (
        <ConfirmationModal
          title={t("modal.confirmDeletion")}
          message={t("modal.deleteGroup", { count: selectedUsers.length })}
          confirmLabel={t("action.delete")}
          pendingLabel={t("action.deleting")}
          errorMessageKey="error.moveToTrashFailed"
          onConfirm={handleDelete}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
export default GroupDelete;