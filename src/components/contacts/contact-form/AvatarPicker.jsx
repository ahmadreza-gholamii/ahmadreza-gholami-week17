import { useEffect, useRef, useState } from "react";
import { FiUpload, FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import ContactAvatar from "../../elements/ContactAvatar";
import { CONTACT_AVATARS } from "../../elements/contactAvatars";
import { useLanguage } from "../../../context/LanguageContext";
import {
  compressAvatarImage,
  getAvatarImageDataUrl,
  isAvatarImageFile,
  isAvatarImageFileSizeValid,
} from "../../../utils/avatarImage";

// eslint-disable-next-line react/prop-types
function AvatarPicker({ value, fullName, onChange, compact = false }) {
  const { t } = useLanguage();
  const avatarValue = typeof value === "string" ? value : "";
  const isUploadedImage = avatarValue.startsWith("data:image/");
  const fileInputRef = useRef(null);
  const readerRef = useRef(null);
  const [imageError, setImageError] = useState("");
  const [isReading, setIsReading] = useState(false);
  const [imageProgress, setImageProgress] = useState(0);

  useEffect(
    () => () => {
      const reader = readerRef.current;
      readerRef.current = null;
      reader?.abort();
    },
    [],
  );

  const handleImageChange = (event) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    if (readerRef.current) {
      const currentReader = readerRef.current;
      readerRef.current = null;
      currentReader.abort();
    }
    setIsReading(false);
    setImageError("");
    setImageProgress(0);

    if (!isAvatarImageFile(file)) {
      setImageError(t("form.avatarImageInvalidType"));
      return;
    }
    if (!isAvatarImageFileSizeValid(file)) {
      const message = t("form.avatarImageTooLarge");
      setImageError(message);
      toast.error(message);
      return;
    }

    const reader = new FileReader();
    readerRef.current = reader;
    setIsReading(true);
    reader.onprogress = (progressEvent) => {
      if (readerRef.current !== reader || !progressEvent.lengthComputable)
        return;
      setImageProgress(
        Math.min(
          75,
          Math.floor((progressEvent.loaded / progressEvent.total) * 75),
        ),
      );
    };
    reader.onload = () => {
      if (readerRef.current !== reader) return;

      if (typeof reader.result !== "string") {
        readerRef.current = null;
        setIsReading(false);
        setImageError(t("form.avatarImageReadFailed"));
        return;
      }

      const imageDataUrl = getAvatarImageDataUrl(file, reader.result);
      compressAvatarImage(imageDataUrl, setImageProgress)
        .then((compressedImage) => {
          if (readerRef.current !== reader) return;
          onChange(compressedImage);
          setImageProgress(100);
        })
        .catch(() => {
          if (readerRef.current !== reader) return;
          const message = t("form.avatarImageUnsupportedFormat");
          setImageError(message);
          toast.error(message);
        })
        .finally(() => {
          if (readerRef.current !== reader) return;
          readerRef.current = null;
          setIsReading(false);
        });
    };
    reader.onerror = () => {
      if (readerRef.current !== reader) return;
      readerRef.current = null;
      setIsReading(false);
      setImageError(t("form.avatarImageReadFailed"));
    };
    reader.onabort = () => {
      if (readerRef.current !== reader) return;
      readerRef.current = null;
      setIsReading(false);
    };
    reader.readAsDataURL(file);
  };

  const removeUploadedImage = () => {
    const reader = readerRef.current;
    readerRef.current = null;
    reader?.abort();
    setIsReading(false);
    setImageProgress(0);
    setImageError("");
    onChange("");
  };

  return (
    <div>
      {!compact && (
        <div className="mb-5 flex flex-col items-center gap-3">
          <ContactAvatar avatar={value} fullName={fullName} size="md" />
          <div className="text-center">
            <p className="font-semibold text-slate-900 dark:text-white">
              {t("form.chooseAvatar")}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {t("form.keepInitials")}
            </p>
          </div>
        </div>
      )}
      {compact && (
        <div className="mb-3 flex items-center gap-3">
          <ContactAvatar
            avatar={value}
            fullName={fullName}
            size="sm"
            className="h-10 w-10 rounded-xl"
          />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {t("form.avatar")}
          </p>
        </div>
      )}
      <div className="mb-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.heic,.heif,.tif,.tiff,.jxl,.jfif,.apng"
          onChange={handleImageChange}
          className="hidden"
          tabIndex={-1}
        />
        <button
          type="button"
          disabled={isReading}
          onClick={() => fileInputRef.current?.click()}
          aria-pressed={isUploadedImage}
          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition disabled:cursor-wait disabled:opacity-60 ${
            isUploadedImage
              ? "border-sky-500 bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-200"
              : "border-slate-200 text-slate-700 hover:border-sky-300 dark:border-slate-700 dark:text-slate-200"
          }`}
        >
          <FiUpload aria-hidden="true" size={16} />
          {isReading ? t("form.avatarImageReading") : t("form.uploadPhoto")}
        </button>
        {(isReading || isUploadedImage) && (
          <div className="mt-2 flex items-center gap-2">
            <div
              role="progressbar"
              aria-label={t("form.avatarImageProgress")}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={isReading ? imageProgress : 100}
              className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
            >
              <div
                className="h-full rounded-full bg-sky-500 transition-[width] duration-200"
                style={{ width: `${isReading ? imageProgress : 100}%` }}
              />
            </div>
            {isUploadedImage && (
              <button
                type="button"
                onClick={removeUploadedImage}
                aria-label={t("form.removeAvatarImage")}
                title={t("form.removeAvatarImage")}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-400/10 dark:hover:text-rose-300"
              >
                <FiX aria-hidden="true" size={16} />
              </button>
            )}
          </div>
        )}
        <p
          className="mt-1.5 text-xs text-slate-500 dark:text-slate-400"
          role={imageError ? "alert" : undefined}
          aria-live="polite"
        >
          {imageError || t("form.avatarImageSizeHint")}
        </p>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        <button
          type="button"
          onClick={() => {
            setImageProgress(0);
            onChange("");
          }}
          aria-label={t("form.useInitials")}
          aria-pressed={!value}
          className={`flex h-12 items-center justify-center rounded-xl border text-xs font-semibold text-slate-600 transition dark:text-slate-300 ${
            !value
              ? "border-sky-500 bg-sky-50 ring-2 ring-sky-100 dark:bg-sky-500/10 dark:ring-sky-500/20"
              : "border-slate-200 hover:border-sky-300 dark:border-slate-700"
          }`}
        >
          Aa
        </button>
        {CONTACT_AVATARS.map(({ id, emoji }) => {
          const isSelected = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setImageProgress(0);
                onChange(id);
              }}
              aria-label={t("avatar.named", { name: t(`avatar.${id}`) })}
              aria-pressed={isSelected}
              className={`flex h-12 items-center justify-center rounded-xl border text-2xl transition ${
                isSelected
                  ? "border-sky-500 bg-sky-50 ring-2 ring-sky-100 dark:bg-sky-500/10 dark:ring-sky-500/20"
                  : "border-slate-200 hover:border-sky-300 dark:border-slate-700"
              }`}
            >
              {emoji}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default AvatarPicker;
