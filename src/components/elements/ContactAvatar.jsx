/* eslint-disable react/prop-types */
import { CONTACT_AVATARS } from "./contactAvatars";
import { useLanguage } from "../../context/LanguageContext";
import { useEffect, useState } from "react";
import { isAvatarImageSource } from "../../utils/avatarImage";

function ContactAvatar({ avatar, fullName, size = "md", className = "" }) {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const name = typeof fullName === "string" ? fullName.trim() : "";
  const avatarValue = typeof avatar === "string" ? avatar.trim() : "";
  const selectedAvatar = CONTACT_AVATARS.find(
    (item) => item.id === avatarValue,
  );
  const isImageSource = isAvatarImageSource(avatarValue);
  const showImage = isImageSource && !imageError;
  const sizeClasses = {
    sm: "h-12 w-12 rounded-2xl text-lg",
    md: "h-20 w-20 rounded-3xl text-3xl",
    lg: "h-24 w-24 rounded-[2rem] text-4xl",
  };

  useEffect(() => {
    setImageError(false);
  }, [avatarValue]);

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden font-bold ${sizeClasses[size] || sizeClasses.md} ${className}`}
      role="img"
      style={
        selectedAvatar && !showImage
          ? {
              backgroundColor: selectedAvatar.background,
              color: selectedAvatar.color,
            }
          : undefined
      }
      aria-label={
        showImage
          ? t("avatar.named", { name: name || t("contact.unnamed") })
          : selectedAvatar
            ? t("avatar.named", { name: t(`avatar.${selectedAvatar.id}`) })
            : t("avatar.initialsFor", {
                name: name || t("contact.unnamed"),
              })
      }
    >
      {showImage ? (
        <img
          src={avatarValue}
          alt=""
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : selectedAvatar ? (
        <span aria-hidden="true">{selectedAvatar.emoji}</span>
      ) : (
        name
          ? name
              .split(/\s+/)
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()
          : "?"
      )}
    </div>
  );
}

export default ContactAvatar;
