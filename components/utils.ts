import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  // Esta función combina las clases de forma inteligente para Tailwind CSS
  return twMerge(clsx(inputs));
}