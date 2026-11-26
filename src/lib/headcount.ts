// Adult / child headcounts for the admin side. Pure functions (no database
// access) so the dashboard, guest list and CSV exports all count the same way.

export type CountableGuest = {
  inviteType: string;
  isChild: boolean;
  attending: boolean | null;
};

export type Tally = {
  invited: number;
  attending: number;
  declined: number;
  awaiting: number;
};

export type AgeSplit = { adults: Tally; children: Tally; total: Tally };

export function tally(guests: CountableGuest[]): Tally {
  return {
    invited: guests.length,
    attending: guests.filter((g) => g.attending === true).length,
    declined: guests.filter((g) => g.attending === false).length,
    awaiting: guests.filter((g) => g.attending === null).length,
  };
}

function splitByAge(guests: CountableGuest[]): AgeSplit {
  return {
    adults: tally(guests.filter((g) => !g.isChild)),
    children: tally(guests.filter((g) => g.isChild)),
    total: tally(guests),
  };
}

export function getHeadcount(guests: CountableGuest[]) {
  return {
    day: splitByAge(guests.filter((g) => g.inviteType !== "EVENING")),
    evening: splitByAge(guests.filter((g) => g.inviteType === "EVENING")),
    all: splitByAge(guests),
  };
}

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

/** e.g. "2 adults · 1 child" */
export function describeAges(adults: number, children: number): string {
  return `${plural(adults, "adult", "adults")} · ${plural(children, "child", "children")}`;
}
