import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function absoluteUrl(path: string) {
  const base = "https://www.yilmazinsaat.com";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
