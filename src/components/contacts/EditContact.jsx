/* eslint-disable react/prop-types */
import { useState } from "react";
import Modal from "../modal/Modal";
import ContactForm from "./ContactForm";
import { FiEdit2 } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

function EditContact({ contact, iconOnly = false }) {
  const { t } = useLanguage();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [isSavingContact, setIsSavingContact] = useState(false);
  const fullName = contact.fullName || contact.name || t("contact.unnamed");

  return (
    <>
      <button
        type="button"
        onClick={() => setEditModalOpen(true)}
        aria-label={`${t("action.editContact")}: ${fullName}`}
        title={t("action.editContact")}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <FiEdit2 aria-hidden="true" size={18} />
        {!iconOnly && (
          <span className="hidden lg:inline">{t("common.edit")}</span>
        )}
      </button>
      {editModalOpen && (
        <Modal
          title={t("modal.editContact")}
          description={t("modal.editContactDescription")}
          onClose={() => setEditModalOpen(false)}
          canClose={!isSavingContact}
          panelClassName="max-w-2xl border-sky-400 p-4 sm:p-6 dark:border-sky-500/70 max-sm:max-h-[calc(100dvh-1.5rem)] max-sm:overflow-y-auto"
        >
          <ContactForm
            setModalOpen={setEditModalOpen}
            selectedContact={contact}
            onSavingChange={setIsSavingContact}
          />
        </Modal>
      )}
    </>
  );
}

export default EditContact;
