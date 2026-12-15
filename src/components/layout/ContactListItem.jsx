/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
import EditContact from "../contacts/EditContact";
import DeleteContact from "../contacts/DeleteContact";
import ContactAvatar from "../elements/ContactAvatar";
import {
  FiCheckCircle,
  FiHeart,
  FiRotateCcw,
  FiTrash2,
} from "react-icons/fi";
import { useContacts } from "../../hooks/useContacts";
import { useLanguage } from "../../context/LanguageContext";
import formatIranianPhone from "../../utils/formatPhone";

function ContactListItem({
  contact,
  isSelectMode,
  isSelected,
  viewContact,
  onSelect,
  onRestore,
  onPermanentDelete,
}) {
  const { t } = useLanguage();
  const { toggleFavorite } = useContacts();
  const navigate = useNavigate();
  const fullName =
    contact.fullName || contact.name || t("contact.unnamed");
  const isTrashView = Boolean(contact.isDeleted);
  const isGridView = viewContact === "grid";

  const openOrSelectContact = () => {
    if (isSelectMode && !isTrashView) {
      onSelect(contact.id);
    } else if (!isTrashView) {
      navigate(`/contacts/${contact.id}`);
    }
  };

  return (
    <div
      className={`min-w-0 rounded-2xl border p-4 transition sm:p-5 ${
        isSelected
          ? "border-sky-300 bg-sky-50 dark:border-sky-500/60 dark:bg-sky-400/10"
          : "border-slate-200 hover:border-sky-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-slate-600 dark:hover:bg-slate-800/70"
      } ${
        isGridView
          ? "flex flex-col gap-4"
          : "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 sm:gap-x-5"
      }`}
    >
      <div
        onClick={openOrSelectContact}
        onKeyDown={(event) => {
          if (
            !isTrashView &&
            (event.key === "Enter" || event.key === " ")
          ) {
            event.preventDefault();
            openOrSelectContact();
          }
        }}
        role={isTrashView ? undefined : "button"}
        tabIndex={isTrashView ? -1 : 0}
        className={`flex min-w-0 items-center gap-3 sm:gap-4 ${isTrashView ? "cursor-default" : "cursor-pointer"}`}
      >
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold transition ${isSelected ? "bg-sky-200 text-sky-800 dark:bg-sky-400/20 dark:text-sky-200" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}
        >
          {isSelected ? (
            <FiCheckCircle aria-label={t("list.selected")} size={22} />
          ) : (
            <ContactAvatar
              avatar={contact.avatar}
              fullName={fullName}
              size="sm"
              className="h-12 w-12 rounded-2xl"
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
            {fullName}
          </p>
          <p className="mt-1 truncate text-sm font-bold text-slate-600 dark:text-slate-300">
            {formatIranianPhone(contact.phone)}
          </p>
        </div>
        {!isGridView && (
          <div className="hidden min-w-0 flex-1 grid-cols-2 gap-x-4 gap-y-1.5 border-s border-slate-200 ps-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400 sm:grid">
            <p className="truncate">{contact.email || t("common.noEmail")}</p>
            <p className="truncate">
              {contact.company || t("common.noCompany")}
            </p>
          </div>
        )}
      </div>
      <div
        className={`flex items-center gap-1 sm:gap-2 ${
          isGridView
            ? "justify-end"
            : "col-start-1 col-end-3 justify-end border-t border-slate-100 pt-2 dark:border-slate-800 sm:col-start-2 sm:col-end-3 sm:border-0 sm:pt-0"
        }`}
      >
        {isTrashView ? (
          <>
            <button
              type="button"
              onClick={() => onRestore(contact)}
              aria-label={t("list.restoreFor", { name: fullName })}
              title={t("list.restoreTitle")}
              className="inline-flex items-center gap-2 rounded-lg p-2 text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-400/10"
            >
              <FiRotateCcw aria-hidden="true" size={18} />
              {!isGridView && (
                <span className="hidden lg:inline">
                  {t("action.restore")}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onPermanentDelete(contact)}
              aria-label={t("list.deleteFor", { name: fullName })}
              title={t("list.deleteTitle")}
              className="inline-flex items-center gap-2 rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-400/10"
            >
              <FiTrash2 aria-hidden="true" size={18} />
              {!isGridView && (
                <span className="hidden lg:inline">
                  {t("action.delete")}
                </span>
              )}
            </button>
          </>
        ) : (
          <>
            {!isSelectMode && (
              <>
                <button
                  type="button"
                  onClick={() => toggleFavorite(contact.id)}
                  aria-label={
                    contact.isFavorite
                      ? t("favorite.remove")
                      : t("favorite.add")
                  }
                  title={
                    contact.isFavorite
                      ? t("favorite.remove")
                      : t("favorite.add")
                  }
                  className={`inline-flex items-center gap-2 rounded-lg p-2 transition ${contact.isFavorite ? "bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-400/10 dark:text-rose-300 dark:hover:bg-rose-400/20" : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"}`}
                >
                  <FiHeart
                    aria-hidden="true"
                    size={18}
                    fill={contact.isFavorite ? "currentColor" : "none"}
                  />
                  {!isGridView && (
                    <span className="hidden lg:inline">
                      {contact.isFavorite
                        ? t("favorite.label")
                        : t("favorite.addLabel")}
                    </span>
                  )}
                </button>
                <EditContact
                  contact={contact}
                  iconOnly={viewContact === "grid"}
                />
                <DeleteContact
                  contact={contact}
                  iconOnly={viewContact === "grid"}
                />
              </>
            )}
            {isSelectMode && (
              <span className="text-xs font-medium text-slate-500">
                {isSelected
                  ? t("list.selected")
                  : t("list.clickToSelect")}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default ContactListItem;
