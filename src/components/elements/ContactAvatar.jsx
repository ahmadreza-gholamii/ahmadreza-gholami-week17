/* eslint-disable react/prop-types */
import { CONTACT_AVATARS } from "./contactAvatars";
import { useLanguage } from "../../context/LanguageContext";

function ContactAvatar({ avatar, fullName, size = "md", className = "" }) {
  const { t } = useLanguage();
  const selectedAvatar = CONTACT_AVATARS.find((item) => item.id === avatar);
  const sizeClasses = {
    sm: "h-12 w-12 rounded-2xl text-lg",
    md: "h-20 w-20 rounded-3xl text-3xl",
    lg: "h-24 w-24 rounded-[2rem] text-4xl",
  };

  return (
    <div
      className={`flex shrink-0 items-center justify-center font-bold ${sizeClasses[size]} ${className}`}
      role="img"
      style={
        selectedAvatar
          ? {
              backgroundColor: selectedAvatar.background,
              color: selectedAvatar.color,
            }
          : undefined
      }
      aria-label={
        selectedAvatar
          ? t("avatar.named", { name: t(`avatar.${selectedAvatar.id}`) })
          : t("avatar.initialsFor", { name: fullName })
      }
    >
      {selectedAvatar ? (
        <span aria-hidden="true">{selectedAvatar.emoji}</span>
      ) : (
        fullName
          .trim()
          .split(/\s+/)
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
      )}
    </div>
  );
}

export default ContactAvatar;
