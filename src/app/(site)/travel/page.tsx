import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Travel | Beth & Callum" };

export default function TravelPage() {
  const { venue, travel } = weddingConfig;

  return (
    <div className="px-6 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Getting there" title="Travel &amp; Directions" />

        <div className="mx-auto mt-10 max-w-xl space-y-8">
          <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6">
            <p className="font-display text-lg text-sage-800">{venue.name}</p>
            <p className="mt-1 text-sage-600">
              {venue.addressLine1}, {venue.addressLine2}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-sage-100 px-3 py-1 text-sm font-medium tracking-wide text-sage-700">
                {venue.postcode}
              </span>
              <CopyButton value={venue.postcode} label="Copy postcode" />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-sage-100 px-3 py-1 text-sm font-medium tracking-wide text-sage-700">
                {`///${venue.what3words}`}
              </span>
              <CopyButton value={`///${venue.what3words}`} label="Copy what3words" />
              <a
                href={`https://what3words.com/${venue.what3words}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-sage-600 underline"
              >
                Open in what3words
              </a>
            </div>
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-sage-700 underline"
            >
              Open in Google Maps →
            </a>
            <p className="mt-4 text-sm text-sage-600">
              {venue.phone} · {venue.email}
              <br />
              <a href={venue.website} target="_blank" rel="noopener noreferrer" className="underline">
                {venue.website.replace("https://", "")}
              </a>
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-sage-200">
            <iframe
              title="Map to Tyn Dŵr Hall"
              src={`https://www.google.com/maps?q=${encodeURIComponent(venue.fullAddress)}&output=embed`}
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6">
            <p className="font-display text-lg text-sage-800">By train</p>
            <p className="mt-2 text-sage-700">
              The nearest station is <strong>{venue.nearestStation}</strong>. From
              there it&apos;s a short taxi ride to the venue.
            </p>
          </div>

          <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6">
            <p className="font-display text-lg text-sage-800">Taxis</p>
            <p className="mt-2 text-sage-700">{travel.taxiNote}</p>
            <ul className="mt-3 space-y-1 text-sm text-sage-600">
              {travel.taxiContacts.map((c) => (
                <li key={c.name}>
                  {c.name} — {c.phone}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6">
            <p className="font-display text-lg text-sage-800">Parking</p>
            <p className="mt-2 text-sage-700">
              {travel.parkingNote}{" "}
              <a href={venue.website} target="_blank" rel="noopener noreferrer" className="underline">
                {venue.website.replace("https://", "")}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
