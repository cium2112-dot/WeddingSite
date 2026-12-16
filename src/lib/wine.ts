// Red or white with the meal, so the wine order can be planned. Only adult day
// guests are asked, as with meal choices.
export const WINE_CHOICES = ["RED", "WHITE"] as const;

export type Wine = (typeof WINE_CHOICES)[number];

export const WINE_LABELS: Record<Wine, string> = { RED: "Red", WHITE: "White" };

export function wineLabel(value: string | null | undefined): string {
  return value === "RED" || value === "WHITE" ? WINE_LABELS[value] : "";
}

export function asksForWine(guest: { inviteType: string; isChild: boolean }) {
  return guest.inviteType !== "EVENING" && !guest.isChild;
}

/** The split among adult day guests who are attending. */
export function wineSplit(
  guests: { inviteType: string; isChild: boolean; attending: boolean | null; winePreference: string | null }[]
) {
  const drinking = guests.filter((g) => asksForWine(g) && g.attending === true);
  const red = drinking.filter((g) => g.winePreference === "RED").length;
  const white = drinking.filter((g) => g.winePreference === "WHITE").length;
  return { red, white, unanswered: drinking.length - red - white, total: drinking.length };
}
