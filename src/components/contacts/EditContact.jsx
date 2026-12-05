/* eslint-disable react/prop-types */
import { useState } from "react";
import Modal from "../modal/Modal";
import { FiEdit2 } from "react-icons/fi";

function EditContact({ contact, iconOnly = false }) {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const fullName = contact.fullName || contact.name || "Unnamed contact";

  return (
    <>
      <button
        type="button"
        onClick={() => setEditModalOpen(true)}
        aria-label={`Edit ${fullName}`}
        title="Edit contact"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <FiEdit2 aria-hidden="true" size={18} />
        {!iconOnly && <span className="hidden lg:inline">Edit</span>}
      </button>
      {editModalOpen && (
        <Modal
          title="Edit Contact"
          setModalOpen={setEditModalOpen}
          selectedContact={contact}
        />
      )}
    </>
  );
}

export default EditContact;
