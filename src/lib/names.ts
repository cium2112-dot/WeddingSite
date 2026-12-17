// Most rooms are named ("the Bran room"), but a cottage is somewhere you stay.
export const isCottage = (room: string) => /cottage/i.test(room);

/** Follows "...a room for at Tyn Dŵr Hall": ". Your room is the Bran room" */
export function roomSentence(room: string | null | undefined): string {
  if (!room) return "";
  return isCottage(room) ? `. Your room is in ${room}` : `. Your room is the ${room} room`;
}

/** "Tom", "Tom & Sarah", "Tom, Sarah & Lily" */
export function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;
}
