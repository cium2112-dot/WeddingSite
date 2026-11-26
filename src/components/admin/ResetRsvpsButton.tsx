"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ResetRsvpsButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    const confirmed = confirm(
      "Reset every RSVP response? This clears all attending/meal/allergy answers, song requests and messages for every household — but keeps the guest list, codes, email addresses, invite status and accommodation allocations. This can't be undone."
    );
    if (!confirmed) return;

    setLoading(true);
    await fetch("/api/admin/reset-rsvps", { method: "POST" });
    setLoading(false);
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleReset}
      disabled={loading}
      className="cursor-pointer rounded-full border border-terracotta px-4 py-2 text-xs font-medium text-terracotta hover:bg-terracotta/10 disabled:opacity-50"
    >
      {loading ? "Resetting…" : "Reset all RSVPs"}
    </button>
  );
}
