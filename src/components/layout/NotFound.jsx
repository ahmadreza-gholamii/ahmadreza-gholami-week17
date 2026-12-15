import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 text-center text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="max-w-md">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
          {t("notFound.code")}
        </p>
        <h1 className="mt-3 text-3xl font-bold">{t("notFound.title")}</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
          {t("notFound.description")}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
        >
          {t("notFound.backHome")}
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
