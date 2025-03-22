import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getInitials(currentUser: { displayName?: string } | null) {
  if (!currentUser?.displayName) return "U";
  return currentUser.displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}
