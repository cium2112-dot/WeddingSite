import { hotels } from "@/lib/hotels-data";

export function WhereToStay() {
  return (
    <div className="space-y-3">
      {hotels.map((hotel) => (
        <div key={hotel.id} className="rounded-2xl border border-sage-200 bg-cream-50 p-5">
          <p className="font-display text-lg text-sage-800">{hotel.name}</p>
          <p className="mt-1 text-sm text-sage-600">{hotel.address}</p>
          {hotel.notes && <p className="mt-1 text-sm text-sage-600">{hotel.notes}</p>}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {hotel.url && (
              <a
                href={hotel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-sage-700 underline"
              >
                View hotel →
              </a>
            )}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-sage-700 underline"
            >
              Get directions →
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
