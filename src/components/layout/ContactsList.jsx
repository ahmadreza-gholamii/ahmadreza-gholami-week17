/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import GroupDelete from "../contacts/GroupDelete";
import ConfirmationModal from "../modal/ConfirmationModal";
import SortedList from "../contacts/SortedList";
import Pagination from "../elements/Pagination";
import ContactListItem from "./ContactListItem";
import { FiGrid, FiList } from "react-icons/fi";
import { useContacts } from "../../hooks/useContacts";
import { useLanguage } from "../../context/LanguageContext";
import { filterAndSortContacts } from "../../utils/filterAndSortContacts";

function ContactsList({ activeView, searchQuery }) {
  const { t } = useLanguage();
  const {
    contacts,
    loading,
    error,
    refreshContacts,
    restoreContacts,
    permanentlyDelete,
  } = useContacts();
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [sortType, setSortType] = useState("date-desc");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [restoreContact, setRestoreContact] = useState(null);
  const [permanentDeleteContact, setPermanentDeleteContact] = useState(null);
  const itemsPerPage = 6;
  const [viewContact, setViewContact] = useState("grid");

  const selectUserHandler = (id) => {
    setSelectedUsers((prev) => {
      if (prev.includes(id)) {
        return prev.filter((userId) => userId !== id);
      }
      return [...prev, id];
    });
  };

  const groupDeleteHandler = () => {
    setSelectedUsers([]);
    setIsSelectMode(false);
  };

  const sortedContacts = filterAndSortContacts(
    contacts,
    activeView,
    searchQuery,
    sortType,
  );

  const totalPages = Math.ceil(sortedContacts.length / itemsPerPage);
  const displayedPage = Math.min(currentPage, Math.max(totalPages, 1));
  const startIndex = (displayedPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedContacts = sortedContacts.slice(startIndex, endIndex);
  const viewTitles = {
    contacts: t("view.directory"),
    favorites: t("view.favorites"),
    trash: t("view.trash"),
  };

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(totalPages, 1));
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    setCurrentPage(1);
    setIsSelectMode(false);
    setSelectedUsers([]);
  }, [activeView, searchQuery]);

  return (
    <section className="mt-0 w-full rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
          {viewTitles[activeView]}
        </h2>
        <div className="flex max-w-full flex-wrap justify-end gap-2 sm:gap-3">
          {isSelectMode ? (
            <GroupDelete
              selectedUsers={selectedUsers}
              onDeleteSuccess={groupDeleteHandler}
              iconOnly={viewContact === "grid"}
            />
          ) : (
            <div className="flex rounded-xl border border-slate-200 p-1 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setViewContact("grid")}
                aria-label={t("list.gridView")}
                aria-pressed={viewContact === "grid"}
                className={`rounded-lg p-1.5 transition ${viewContact === "grid" ? "bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-white" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"}`}
              >
                <FiGrid aria-hidden="true" size={18} />
              </button>
              <button
                type="button"
                onClick={() => setViewContact("flex")}
                aria-label={t("list.listView")}
                aria-pressed={viewContact === "flex"}
                className={`rounded-lg p-1.5 transition ${viewContact === "flex" ? "bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-white" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"}`}
              >
                <FiList aria-hidden="true" size={18} />
              </button>
            </div>
          )}
          <SortedList
            isSortOpen={isSortOpen}
            setIsSortOpen={setIsSortOpen}
            sortType={sortType}
            setSortType={setSortType}
          />

          {activeView !== "trash" && (
            <button
              type="button"
              onClick={() => {
                setIsSelectMode(!isSelectMode);
                setSelectedUsers([]);
              }}
              className={`rounded-xl px-3 py-2 text-sm font-medium transition ${isSelectMode ? "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}
            >
              {isSelectMode ? t("list.cancelSelect") : t("list.select")}
            </button>
          )}
        </div>
      </div>

      {isSelectMode && activeView !== "trash" && (
        <p className="mb-4 rounded-xl bg-sky-50 px-4 py-3 text-sm font-medium text-sky-800 dark:bg-sky-400/10 dark:text-sky-200">
          {t("list.selectionPrompt", { count: selectedUsers.length })}
        </p>
      )}
      {loading ? (
        <p
          role="status"
          className="rounded-2xl border border-dashed border-slate-300 px-4 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400"
        >
          {t("list.loading")}
        </p>
      ) : error ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4 text-sm text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={refreshContacts}
            className="rounded-lg px-3 py-2 font-semibold hover:bg-rose-100 dark:hover:bg-rose-400/10"
          >
            {t("common.retry")}
          </button>
        </div>
      ) : paginatedContacts.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 px-4 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          {activeView === "trash"
            ? t("list.emptyTrash")
            : activeView === "favorites"
              ? t("list.emptyFavorites")
              : t("list.empty")}
        </p>
      ) : (
        <div
          className={
            viewContact === "grid"
              ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
              : "space-y-3"
          }
        >
          {paginatedContacts.map((contact) => (
            <ContactListItem
              key={contact.id}
              contact={contact}
              isSelectMode={isSelectMode}
              isSelected={selectedUsers.includes(contact.id)}
              viewContact={viewContact}
              onSelect={selectUserHandler}
              onRestore={setRestoreContact}
              onPermanentDelete={setPermanentDeleteContact}
            />
          ))}
        </div>
      )}
      {sortedContacts.length > 0 && (
        <Pagination
          currentPage={displayedPage}
          onPageChange={setCurrentPage}
          totalItems={sortedContacts.length}
          itemsPerPage={itemsPerPage}
        />
      )}
      {restoreContact && (
        <ConfirmationModal
          title={t("modal.restoreContact")}
          message={t("modal.restoreMessage", {
            name:
              restoreContact.fullName ||
              restoreContact.name ||
              t("contact.unnamed"),
          })}
          confirmLabel={t("action.restore")}
          pendingLabel={t("action.restoring")}
          errorMessageKey="error.restoreFailed"
          variant="success"
          onConfirm={() => restoreContacts(restoreContact.id)}
          onClose={() => setRestoreContact(null)}
        />
      )}
      {permanentDeleteContact && (
        <ConfirmationModal
          title={t("modal.permanentDeleteContact")}
          message={t("modal.permanentDeleteMessage", {
            name:
              permanentDeleteContact.fullName ||
              permanentDeleteContact.name ||
              t("contact.unnamed"),
          })}
          confirmLabel={t("action.deletePermanently")}
          pendingLabel={t("action.deleting")}
          errorMessageKey="error.permanentDeleteFailed"
          onConfirm={() => permanentlyDelete(permanentDeleteContact.id)}
          onClose={() => setPermanentDeleteContact(null)}
        />
      )}
    </section>
  );
}

export default ContactsList;
