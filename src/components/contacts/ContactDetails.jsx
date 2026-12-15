import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EditContact from "./EditContact";
import DeleteContact from "./DeleteContact";
import {
  FiArrowLeft,
  FiBriefcase,
  FiHeart,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import ContactAvatar from "../elements/ContactAvatar";
import { useContacts } from "../../hooks/useContacts";
import { useLanguage } from "../../context/LanguageContext";
import { ADDITIONAL_PHONE_TYPES } from "../../utils/validation";
import formatIranianPhone from "../../utils/formatPhone";

function ContactDetails() {
  const { contacts, loading, error, refreshContacts, toggleFavorite } =
    useContacts();
  const { t } = useLanguage();

  const { id } = useParams();
  const navigate = useNavigate();

  const contact = Array.isArray(contacts)
    ? contacts.find(
        (item) => item && String(item.id) === id,
      )
    : undefined;

  useEffect(() => {
    if (contact?.isDeleted) {
      navigate("/", { replace: true });
    }
  }, [contact, navigate]);

  if (contact?.isDeleted) return null;

  if (!contact) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-100 px-5 text-slate-900 dark:bg-slate-950 dark:text-white">
        <h1 className="text-2xl font-bold">
          {loading
            ? t("common.loadingContact")
            : error
              ? t("common.loadContactsFailed")
              : t("common.contactNotFound")}
        </h1>
        {error && <p role="alert">{error}</p>}
        {error && (
          <button
            type="button"
            onClick={refreshContacts}
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-200 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {t("common.retry")}
          </button>
        )}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
        >
          {t("common.goBackToContacts")}
        </button>
      </div>
    );
  }

  const fullName =
    [contact.fullName, contact.name].find(
      (name) => typeof name === "string" && name.trim(),
    ) || t("contact.unnamed");
  const additionalPhones = (
    Array.isArray(contact.additionalPhones) ? contact.additionalPhones : []
  )
    .filter(
      (phone) => typeof phone.number === "string" && phone.number.trim(),
    )
    .sort(
      (a, b) =>
        ADDITIONAL_PHONE_TYPES.indexOf(a.type) -
        ADDITIONAL_PHONE_TYPES.indexOf(b.type),
    );
  const details = [
    {
      label: t("form.phone"),
      value: contact.phone
        ? formatIranianPhone(contact.phone)
        : t("common.notProvided"),
      Icon: FiPhone,
    },
    ...additionalPhones.map((phone) => ({
      label: t(`form.phone${phone.type}`),
      value: formatIranianPhone(phone.number),
      Icon: FiPhone,
    })),
    {
      label: t("form.email"),
      value: contact.email || t("common.notProvided"),
      Icon: FiMail,
    },
    {
      label: t("form.company"),
      value: contact.company || t("common.notProvided"),
      Icon: FiBriefcase,
    },
    {
      label: t("form.jobTitle"),
      value: contact.job || t("common.notProvided"),
      Icon: FiUser,
    },
  ];
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <FiArrowLeft
            aria-hidden="true"
            size={16}
            className="rtl:rotate-180"
          />
          {t("common.backToContacts")}
        </button>
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="bg-linear-to-br from-sky-600 to-indigo-700 px-6 py-8 text-white sm:px-8">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <ContactAvatar
                avatar={contact.avatar}
                fullName={fullName}
                size="md"
                className="h-20 w-20 ring-1 ring-white/40"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-sky-100">
                  {t("contact.profile")}
                </p>
                <h1 className="mt-1 wrap-break-words text-2xl font-bold sm:text-3xl">
                  {fullName}
                </h1>
                <p className="mt-1 text-sky-100">
                  {contact.job || t("common.noJobTitle")}
                  {contact.company ? ` · ${contact.company}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleFavorite(contact.id)}
                aria-pressed={Boolean(contact.isFavorite)}
                aria-label={
                  contact.isFavorite
                    ? t("favorite.remove")
                    : t("favorite.add")
                }
                className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition sm:ms-auto ${
                  contact.isFavorite
                    ? "bg-white text-rose-600 shadow-sm hover:bg-rose-50"
                    : "bg-white/15 text-white ring-1 ring-white/30 hover:bg-white/25"
                }`}
              >
                <FiHeart
                  aria-hidden="true"
                  size={16}
                  fill={contact.isFavorite ? "currentColor" : "none"}
                />
              </button>
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {details.map(({ label, value, Icon }) => (
                <div
                  key={label}
                  className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-sm dark:bg-slate-700 dark:text-sky-300">
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {label}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60">
              <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                {t("contact.notes")}
              </h2>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
                {contact.notes || t("contact.noNotes")}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
              <EditContact contact={contact} />
              <DeleteContact contact={contact} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default ContactDetails;
