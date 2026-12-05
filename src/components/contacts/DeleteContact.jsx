/* eslint-disable react/prop-types */
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DeleteModal from "../modal/DeleteModal";
import { FiTrash2 } from "react-icons/fi";
import { useContacts } from "../../hooks/useContacts";

function DeleteContact({ contact, iconOnly = false }) {
  const { deleteContacts } = useContacts();
  const location = useLocation();
  const navigate = useNavigate();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const fullName = contact.fullName || contact.name || "Unnamed contact";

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
        aria-label={`Delete ${fullName}`}
        title="Delete contact"
        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/10"
      >
        <FiTrash2 aria-hidden="true" size={18} />
        {!iconOnly && <span className="hidden lg:inline">Delete</span>}
      </button>
      {deleteModalOpen && (
        <DeleteModal
          user={contact}
          onConfirm={handleDelete}
          setModalOpen={setDeleteModalOpen}
        />
      )}
    </>
  );
}

export default DeleteContact;