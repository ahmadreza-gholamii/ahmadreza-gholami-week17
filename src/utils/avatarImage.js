export const MAX_AVATAR_FILE_SIZE = 2 * 1024 * 1024;
const MAX_STORED_IMAGE_SIZE = 48 * 1024;

const imageMimeTypes = {
  apng: "image/apng",
  avif: "image/avif",
  bmp: "image/bmp",
  gif: "image/gif",
  heic: "image/heic",
  heif: "image/heif",
  jfif: "image/jpeg",
  jpe: "image/jpeg",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  jxl: "image/jxl",
  png: "image/png",
  svg: "image/svg+xml",
  tif: "image/tiff",
  tiff: "image/tiff",
  webp: "image/webp",
};

export function isAvatarImageFile(file) {
  const fileType = typeof file.type === "string" ? file.type.toLowerCase() : "";
  const extension = file.name?.split(".").pop()?.toLowerCase();
  return fileType.startsWith("image/") || Boolean(imageMimeTypes[extension]);
}

export function isAvatarImageFileSizeValid(file) {
  return file.size < MAX_AVATAR_FILE_SIZE;
}

export function getAvatarImageDataUrl(file, dataUrl) {
  const fileType = typeof file.type === "string" ? file.type.toLowerCase() : "";
  const extension = file.name?.split(".").pop()?.toLowerCase();
  const mimeType = fileType.startsWith("image/")
    ? fileType
    : imageMimeTypes[extension];
  return dataUrl.replace(/^data:[^;,]*/, `data:${mimeType}`);
}

export function isAvatarImageSource(value) {
  return (
    /^https?:\/\/\S+$/i.test(value) ||
    /^data:image\/[\w.+-]+(?:;[^,]*)?,/i.test(value)
  );
}

function loadImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The browser could not decode this image."));
    image.src = dataUrl;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("The browser could not encode this image."));
        }
      },
      type,
      quality,
    );
  });
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("The browser could not encode this image."));
      }
    };
    reader.onerror = () =>
      reject(new Error("The browser could not encode this image."));
    reader.readAsDataURL(blob);
  });
}

export async function compressAvatarImage(dataUrl, onProgress) {
  const image = await loadImage(dataUrl);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas is unavailable.");
  }

  const dimensions = [512, 384, 256, 192, 128, 96, 64];
  const qualities = [0.82, 0.68, 0.54, 0.4];
  const imageType = "image/webp";
  let attempts = 0;
  const totalAttempts = dimensions.length * qualities.length;

  for (const maxDimension of dimensions) {
    const scale = Math.min(
      1,
      maxDimension / image.naturalWidth,
      maxDimension / image.naturalHeight,
    );
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    for (const quality of qualities) {
      const blob = await canvasToBlob(canvas, imageType, quality);
      attempts += 1;
      onProgress?.(75 + Math.floor((attempts / totalAttempts) * 24));

      if (blob.size <= MAX_STORED_IMAGE_SIZE) {
        return blobToDataUrl(blob);
      }
    }
  }

  throw new Error("The selected image could not be reduced to a safe size.");
}