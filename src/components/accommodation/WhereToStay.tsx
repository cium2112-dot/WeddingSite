"use client";

import { useState } from "react";
import Image from "next/image";
import { hotels, wrexhamOverflow } from "@/lib/hotels-data";
import { HotelMap } from "@/components/accommodation/HotelMap";

const VENUE_LATLNG: [number, number] = [52.9635639, -3.1459118];

// Straight-line ("as the crow flies") distance — no routing service
// required. Close enough for "roughly how far" on a small town map.
function distanceMiles(lat: number, lng: number): number {
  const R = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat - VENUE_LATLNG[0]);
  const dLng = toRad(lng - VENUE_LATLNG[1]);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(VENUE_LATLNG[0])) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2;
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function WhereToStay() {
  const [activeId, setActiveId] = useState<string | null>(hotels[0]?.id ?? null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:gap-6">
        <div className="order-2 flex gap-3 overflow-x-auto pb-2 md:order-1 md:w-[300px] md:max-h-[560px] md:flex-none md:flex-col md:overflow-x-visible md:overflow-y-auto md:pb-0">
          {hotels.map((hotel, i) => {
            const active = hotel.id === activeId;
            return (
              <div
                key={hotel.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveId(hotel.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(hotel.id);
                  }
                }}
                className={`w-[220px] flex-none cursor-pointer overflow-hidden rounded-2xl border text-left transition-colors md:w-auto ${
                  active ? "border-sage-600 bg-sage-100" : "border-sage-200 bg-cream-50 hover:bg-sage-50"
                }`}
              >
                {hotel.image && (
                  <div className="relative h-28 w-full">
                    <Image src={hotel.image} alt={hotel.name} fill sizes="220px" className="object-cover" />
                  </div>
                )}
                <div className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-base text-sage-800">{hotel.name}</p>
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-sage-700 text-[11px] font-medium text-cream-50">
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-sage-600">{distanceMiles(hotel.lat, hotel.lng).toFixed(1)} mi from the venue</p>
                  {hotel.url && (
                    <a
                      href={hotel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2 inline-block text-xs font-medium text-sage-700 underline hover:text-sage-800"
                    >
                      Visit website →
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative order-1 h-[360px] overflow-hidden rounded-2xl border border-sage-200 md:order-2 md:h-[560px] md:flex-1">
          <HotelMap activeId={activeId} onSelect={setActiveId} />

          {activeId && (
            <ActiveHotelPanel id={activeId} />
          )}
        </div>
      </div>

      <p className="text-sm text-sage-600">{wrexhamOverflow.note}</p>
    </div>
  );
}

function ActiveHotelPanel({ id }: { id: string }) {
  const hotel = hotels.find((h) => h.id === id);
  if (!hotel) return null;

  return (
    <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex justify-center sm:justify-start">
      <div className="pointer-events-auto max-w-xs rounded-2xl border border-sage-200 bg-cream-50/95 p-3 shadow-lg backdrop-blur-sm">
        <p className="font-display text-base text-sage-800">{hotel.name}</p>
        <p className="mt-0.5 text-xs text-sage-600">{hotel.address}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <a
            href={hotel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-sage-700 px-3 py-1.5 text-xs font-medium text-cream-50 hover:bg-sage-800"
          >
            View hotel
          </a>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${hotel.lat},${hotel.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-sage-300 bg-cream-50 px-3 py-1.5 text-xs font-medium text-sage-700 hover:bg-sage-100"
          >
            Get directions
          </a>
        </div>
      </div>
    </div>
  );
}
