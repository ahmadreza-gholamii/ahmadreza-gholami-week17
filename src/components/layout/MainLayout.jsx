import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import ContactsList from "./ContactsList";
import Modal from "../modal/Modal";
import ContactForm from "../contacts/ContactForm";
import { useLanguage } from "../../context/LanguageContext";

// eslint-disable-next-line react/prop-types
function MainLayout({ isDarkMode, onToggleTheme }) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState("contacts");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [isSavingContact, setIsSavingContact] = useState(false);

  return (
    <main className="min-h-screen bg-slate-100 p-3 transition-colors dark:bg-slate-950 sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-7xl flex-col items-stretch gap-5 lg:flex-row lg:items-start lg:gap-6">
        <Sidebar
          activeView={activeView}
          onViewChange={setActiveView}
          onAddContact={() => setAddModalOpen(true)}
          isDarkMode={isDarkMode}
          onToggleTheme={onToggleTheme}
        />
        <div className="flex w-full flex-col gap-4">
          <Header
            searchQuery={searchQuery}
            onSearch={setSearchQuery}
            onAddContact={() => setAddModalOpen(true)}
          />
          <ContactsList
            activeView={activeView}
            searchQuery={searchQuery}
          />
        </div>
      </div>
      {addModalOpen && (
        <Modal
          title={t("modal.addContact")}
          description={t("modal.addContactDescription")}
          onClose={() => setAddModalOpen(false)}
          canClose={!isSavingContact}
        >
          <ContactForm
            setModalOpen={setAddModalOpen}
            onSavingChange={setIsSavingContact}
          />
        </Modal>
      )}
    </main>
  );
}
export default MainLayout;
