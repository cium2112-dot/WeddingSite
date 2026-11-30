import { CopyButton } from "@/components/ui/CopyButton";

type Reply = {
  id: string;
  label: string;
  songRequest: string | null;
  messageToCouple: string | null;
};

// The extras guests add to their RSVP, gathered in one place.
export function SongsAndMessages({ households }: { households: Reply[] }) {
  const songs = households.filter((h) => h.songRequest?.trim());
  const messages = households.filter((h) => h.messageToCouple?.trim());

  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <section className="rounded-2xl border border-sage-200 bg-cream-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg text-sage-800">
            Song requests <span className="text-sm text-sage-500 tabular-nums">({songs.length})</span>
          </h3>
          {songs.length > 0 && (
            <CopyButton value={songs.map((h) => h.songRequest!.trim()).join("\n")} label="Copy song list" />
          )}
        </div>
        {songs.length === 0 ? (
          <p className="mt-2 text-sm text-sage-500">No song requests yet.</p>
        ) : (
          <ol className="mt-3 max-h-[28rem] divide-y divide-sage-100 overflow-y-auto">
            {songs.map((h) => (
              <li key={h.id} className="flex gap-3 py-2.5">
                <span aria-hidden="true" className="text-gold">
                  ♪
                </span>
                <span className="min-w-0 text-sm break-words text-sage-800">
                  {h.songRequest}
                  <span className="block text-xs text-sage-500">{h.label}</span>
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="rounded-2xl border border-sage-200 bg-cream-50 p-5">
        <h3 className="font-display text-lg text-sage-800">
          Messages to you <span className="text-sm text-sage-500 tabular-nums">({messages.length})</span>
        </h3>
        {messages.length === 0 ? (
          <p className="mt-2 text-sm text-sage-500">No messages yet.</p>
        ) : (
          <ul className="mt-3 max-h-[28rem] space-y-3 overflow-y-auto">
            {messages.map((h) => (
              <li key={h.id} className="rounded-xl bg-cream-100 p-4">
                <blockquote className="font-display text-base leading-relaxed break-words whitespace-pre-line text-sage-800 italic">
                  &ldquo;{h.messageToCouple!.trim()}&rdquo;
                </blockquote>
                <p className="mt-2 text-xs text-sage-500">— {h.label}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
