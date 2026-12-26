import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function toCapitalizedSingular(pathname: string) {
  let singular = pathname.endsWith("s") ? pathname.slice(0, -1) : pathname;

  singular = singular.charAt(0).toUpperCase() + singular.slice(1);

  return singular;
}
