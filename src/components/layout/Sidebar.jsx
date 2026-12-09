/* eslint-disable react/prop-types */
import {
  FiHeart,
  FiMoon,
  FiPlus,
  FiSun,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";
import { useContacts } from "../../hooks/useContacts";
import { useLanguage } from "../../context/LanguageContext";

function Sidebar({
  activeView,
  onViewChange,
  onAddContact,
  isDarkMode,
  onToggleTheme,
}) {
  const { contacts } = useContacts();
  const { language, setLanguage, t } = useLanguage();
  const favoriteCount = contacts.filter(
    (contact) => contact.isFavorite && !contact.isDeleted,
  ).length;
  const trashCount = contacts.filter((contact) => contact.isDeleted).length;
  const navButtonClass = (view) =>
    `flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-3 text-start text-sm font-medium transition lg:flex-none ${
      activeView === view
        ? "bg-sky-50 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300"
        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
    }`;

  return (
    <aside className="w-full shrink-0 rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:p-5 lg:sticky lg:top-8 lg:w-64">
      <div className="mb-6 flex items-center gap-3 px-1">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
          <FiUsers aria-hidden="true" size={20} />
        </div>
        <div>
          <h2 className="font-semibold">Contactly</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t("brand.addressBook")}
          </p>
        </div>
      </div>
      <nav
        aria-label={t("nav.label")}
        className="grid grid-cols-2 gap-2 lg:flex lg:flex-col"
      >
        <button
          type="button"
          onClick={() => onViewChange("contacts")}
          aria-current={activeView === "contacts" ? "page" : undefined}
          className={navButtonClass("contacts")}
        >
          <FiUsers aria-hidden="true" size={18} />
          <span className="truncate">{t("nav.contacts")}</span>
          <span
            className={`ms-auto min-w-6 rounded-full px-2 py-0.5 text-center text-xs ${
              activeView === "contacts"
                ? "bg-sky-100 text-sky-700 dark:bg-sky-400/20 dark:text-sky-200"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {contacts.filter((contact) => !contact.isDeleted).length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => onViewChange("favorites")}
          aria-current={activeView === "favorites" ? "page" : undefined}
          className={navButtonClass("favorites")}
        >
          <FiHeart aria-hidden="true" size={18} />
          <span className="truncate">{t("nav.favorites")}</span>
          <span
            className={`ms-auto min-w-6 rounded-full px-2 py-0.5 text-center text-xs ${
              activeView === "favorites"
                ? "bg-sky-100 text-sky-700 dark:bg-sky-400/20 dark:text-sky-200"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {favoriteCount}
          </span>
        </button>
        <button
          type="button"
          onClick={() => onViewChange("trash")}
          aria-current={activeView === "trash" ? "page" : undefined}
          className={navButtonClass("trash")}
        >
          <FiTrash2 aria-hidden="true" size={18} />
          <span className="truncate">{t("nav.trash")}</span>
          <span
            className={`ms-auto min-w-6 rounded-full px-2 py-0.5 text-center text-xs ${
              activeView === "trash"
                ? "bg-sky-100 text-sky-700 dark:bg-sky-400/20 dark:text-sky-200"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {trashCount}
          </span>
        </button>
        <button
          type="button"
          onClick={onAddContact}
          className="flex shrink-0 items-center gap-3 rounded-xl bg-sky-600 px-3 py-3 text-start text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 lg:mt-3"
        >
          <FiPlus aria-hidden="true" size={18} />
          <span>{t("nav.addContact")}</span>
        </button>
      </nav>
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={t(
            isDarkMode ? "theme.switchToLight" : "theme.switchToDark",
          )}
          title={t(isDarkMode ? "theme.switchToLight" : "theme.switchToDark")}
          className="inline-flex h-10 w-fit shrink-0 items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium text-slate-600 transition bg-slate-100 dark:text-slate-300 dark:bg-slate-800"
        >
          {isDarkMode ? (
            <FiSun aria-hidden="true" size={18} />
          ) : (
            <FiMoon aria-hidden="true" size={18} />
          )}
          <span
            aria-hidden="true"
            className={`relative h-6 w-11 rounded-full transition ${isDarkMode ? "bg-sky-500" : "bg-slate-300 dark:bg-slate-700"}`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${isDarkMode ? "ltr:left-6 rtl:right-6" : "ltr:left-1 rtl:right-1"}`}
            />
          </span>
        </button>
        <div
          role="group"
          aria-label={t("language.label")}
          className="flex shrink-0 items-center rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800"
        >
          <button
            type="button"
            lang="en"
            aria-label={t("language.english")}
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
            className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
              language === "en"
                ? "bg-white text-sky-700 shadow-sm dark:bg-slate-700 dark:text-sky-300"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
            }`}
          >
            En
          </button>
          <button
            type="button"
            lang="fa"
            aria-label={t("language.persian")}
            aria-pressed={language === "fa"}
            onClick={() => setLanguage("fa")}
            className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
              language === "fa"
                ? "bg-white text-sky-700 shadow-sm dark:bg-slate-700 dark:text-sky-300"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
            }`}
          >
            فا
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
