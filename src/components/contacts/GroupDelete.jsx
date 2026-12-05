/* eslint-disable react/prop-types */
import { useState } from "react";
import DeleteModal from "../modal/DeleteModal";
import { FiTrash2 } from "react-icons/fi";
import { useContacts } from "../../hooks/useContacts";

function GroupDelete({ selectedUsers, onDeleteSuccess, iconOnly = false }) {
  const { deleteContacts } = useContacts();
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
        aria-label={`Delete ${selectedUsers.length} selected contacts`}
        title="Delete selected contacts"
        disabled={selectedUsers.length === 0}
        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-30 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/10"
      >
        <FiTrash2 aria-hidden="true" size={18} />
        {!iconOnly && <span>Delete {selectedUsers.length} selected</span>}
      </button>
      {modalOpen && (
        <DeleteModal
          selectedUsers={selectedUsers}
          isGroupDelete={true}
          onConfirm={handleDelete}
          setModalOpen={setModalOpen}
        />
      )}
    </>
  );
}
export default GroupDelete;