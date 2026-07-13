import { customAlphabet } from "nanoid";

// Excludes ambiguous characters (0/O, 1/I/L) so codes are easy to type from a printed invite.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export const generateHouseholdCode = customAlphabet(ALPHABET, 7);

export function normalizeCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[\s-]/g, "");
}

export function generateAccommodationPin(): string {
  return customAlphabet("23456789", 4)();
}
