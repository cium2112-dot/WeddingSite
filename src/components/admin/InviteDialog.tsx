"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

type Draft = {
  subject: string;
  html: string;
  text: string;
  to: string;
  from: string;
  composeUrl: string;
  testComposeUrl: string;
  invitePath: string;
  isLocal: boolean;
};

const inputClass =
  "mt-1 w-full rounded-lg border border-sage-300 bg-cream-50 px-3 py-2 text-sage-800 focus:border-sage-600 focus:outline-none";
const EMAIL_PATTERN = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/;

// One dialog for the whole invite journey: asks for an email address if the
// household has none, then previews the invitation and opens it as a Gmail
// draft.
export function InviteDialog({
  household,
  onClose,
  onChanged,
}: {
  household: { id: string; label: string; contactEmail: string | null };
  onClose: () => void;
  onChanged: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [needsEmail, setNeedsEmail] = useState(!EMAIL_PATTERN.test(household.contactEmail?.trim() ?? ""));
  const [email, setEmail] = useState(household.contactEmail ?? "");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState<{ url: string; test: boolean } | null>(null);

  const api = `/api/admin/guests/${household.id}`;

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    if (needsEmail) return;
    let cancelled = false;
    fetch(`${api}/invite`)
      .then(async (res) => {
        const body = await res.json().catch(() => null);
        if (cancelled) return;
        if (res.ok) setDraft(body);
        else setError(body?.error ?? "Couldn't prepare the invitation. Please try again.");
      })
      .catch(() => !cancelled && setError("Couldn't prepare the invitation. Check your connection."));
    return () => {
      cancelled = true;
    };
  }, [api, needsEmail]);

  async function saveEmail(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError("Enter one valid email address, e.g. name@example.com.");
      return;
    }
    setBusy(true);
    setError("");
    const res = await fetch(api, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contactEmail: value }),
    }).catch(() => null);
    setBusy(false);
    if (!res?.ok) {
      setError("Couldn't save the email address. Please try again.");
      return;
    }
    onChanged();
    setNeedsEmail(false);
  }

  async function openDraft(test: boolean) {
    if (!draft) return;
    setError("");
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([draft.html], { type: "text/html" }),
          "text/plain": new Blob([draft.text], { type: "text/plain" }),
        }),
      ]);
    } catch {
      setError("Your browser blocked copying the invitation. Allow clipboard access and try again.");
      return;
    }
    const url = test ? draft.testComposeUrl : draft.composeUrl;
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    setOpened({ url, test });

    if (!test) {
      const res = await fetch(`${api}/invite`, { method: "POST" }).catch(() => null);
      if (res?.ok) onChanged();
      else setError("The draft is ready, but this household couldn't be marked as invited.");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="invite-title"
      className="m-auto max-h-[92vh] w-[min(46rem,94vw)] overflow-y-auto rounded-2xl border border-sage-200 bg-cream-50 p-0 text-left shadow-2xl backdrop:bg-ink-900/60"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="invite-title" className="font-display text-2xl text-sage-800">
              Invite {household.label}
            </h2>
            {draft && (
              <p className="mt-1 text-sm text-sage-600">
                To <strong className="font-semibold">{draft.to}</strong>
                {draft.from && <> · from {draft.from}</>}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="cursor-pointer rounded-full px-3 py-1 text-sm text-sage-600 hover:bg-sage-100"
          >
            Close
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-lg border border-terracotta bg-terracotta/10 p-3 text-sm text-terracotta">
            {error}
          </p>
        )}

        {needsEmail ? (
          <form onSubmit={saveEmail} noValidate className="mt-5">
            <p className="text-sm text-sage-700">
              This household has no valid email address yet. Add one to send their invitation.
            </p>
            <label className="mt-4 block text-sm font-medium text-sage-700">
              Email address
              <input
                type="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className={inputClass}
              />
            </label>
            <Button type="submit" disabled={busy} className="mt-4">
              {busy ? "Saving…" : "Save and continue"}
            </Button>
          </form>
        ) : !draft ? (
          !error && <p className="mt-6 text-sm text-sage-600">Preparing the invitation…</p>
        ) : (
          <>
            {draft.isLocal && (
              <p className="mt-4 rounded-lg border border-gold bg-gold-soft/50 p-3 text-sm text-sage-800">
                You&apos;re on the local copy of the site, so the animation and links in this email
                won&apos;t work for guests. Send invitations from your live website.
              </p>
            )}

            {opened ? (
              <div className="mt-4 rounded-xl border border-sage-300 bg-sage-100 p-4 text-sm text-sage-800">
                <p className="font-semibold">Nearly there — finish in the Gmail tab:</p>
                <ol className="mt-2 list-decimal space-y-1 pl-5">
                  <li>Click in the empty message area.</li>
                  <li>
                    Press <kbd className="rounded border border-sage-300 bg-cream-50 px-1.5">Ctrl</kbd> +{" "}
                    <kbd className="rounded border border-sage-300 bg-cream-50 px-1.5">V</kbd> (⌘V on a Mac) to
                    drop in the invitation.
                  </li>
                  <li>Check it over, then press Send.</li>
                </ol>
                <p className="mt-2">
                  No new tab?{" "}
                  <a href={opened.url} target="_blank" rel="noopener noreferrer" className="underline">
                    Open the Gmail draft
                  </a>
                  . {opened.test ? "Test drafts don't mark anyone as invited." : `${household.label} is now marked as invited.`}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm text-sage-600">
                This opens a Gmail draft with the address and subject filled in, and copies the
                invitation so you can paste it into the message. Nothing is sent until you press Send.
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button type="button" disabled={draft.isLocal} onClick={() => openDraft(false)}>
                {opened && !opened.test ? "Open draft again" : "Create Gmail draft"}
              </Button>
              <Button type="button" variant="secondary" onClick={() => openDraft(true)}>
                Test to myself
              </Button>
              <a href={draft.invitePath} target="_blank" rel="noopener noreferrer" className="text-sm text-sage-700 underline">
                View online invitation
              </a>
            </div>

            <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-sage-500 uppercase">Subject</p>
            <p className="mt-1 text-sm text-sage-800">{draft.subject}</p>
            <iframe
              title={`Preview of the invitation to ${household.label}`}
              // Links open in a new tab; scripts stay disabled.
              sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              srcDoc={`<!doctype html><meta charset="utf-8"><base target="_blank"><body style="margin:0">${draft.html}</body>`}
              className="mt-3 h-[60vh] w-full rounded-xl border border-sage-200 bg-cream-100"
            />
          </>
        )}
      </div>
    </dialog>
  );
}
