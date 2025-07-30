import { Post, PostType, PostMap, Reaction, User } from "../types";

export const formatToYYYYMMDD = (timestamp: number) => {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export const formatToHHMM = (timestamp: number) => {
  const date = new Date(timestamp);
  const hours = date.getHours();
  const minutes = date.getMinutes();

  const formattedHours = hours < 10 ? '0' + hours : hours;
  const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;

  return `${formattedHours}:${formattedMinutes}`;
}

export const uuidv4 = () => {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  // Set version and variant bits according to RFC 4122
  bytes[6] = (bytes[6] & 0x0f) | 0x40; // Version 4
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // Variant 10

  const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0'));

  return `${hex[0]}${hex[1]}${hex[2]}${hex[3]}-${hex[4]}${hex[5]}-${hex[6]}${hex[7]}-${hex[8]}${hex[9]}-${hex[10]}${hex[11]}${hex[12]}${hex[13]}${hex[14]}${hex[15]}`;
}

export const buildPost = <T extends PostType>({
  type,
  id,
  timestamp,
  user,
  reactions,
  details
}: {
  type: T;
  id: string;
  timestamp: number;
  user: User;
  reactions: Reaction[];
  details: PostMap[T];
}): Post => {
  return {
    id,
    type,
    timestamp,
    user,
    reactions,
    [type]: details
  } as Post;
}

// ui.ts (in the plugin UI)
export const resizeImage = (file: File, maxWidth: number, maxHeight: number): Promise<String> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = () => {
      img.src = reader.result as string;
    };

    img.onload = () => {
      const ratio = Math.min(maxWidth / img.width, maxHeight / img.height, 1); // Only downscale
      const width = img.width * ratio;
      const height = img.height * ratio;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas context not available"));

      ctx.drawImage(img, 0, 0, width, height);

      // Convert to base64 JPEG (you can also use "image/png")
      const base64 = canvas.toDataURL("image/jpeg", 0.9);
      resolve(base64);
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}