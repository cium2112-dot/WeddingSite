"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import { weddingConfig } from "@/lib/wedding-config";

// Venue coordinates, geocoded once via OpenStreetMap's free Nominatim
// service (no API key needed) — same value used by the accommodation map.
const VENUE_LATLNG: [number, number] = [52.9635639, -3.1459118];

// The floating info card sits over the lower-left of the map, so we centre a
// touch south of the venue to lift the pin into the clear upper area.
const VIEW_CENTER: [number, number] = [52.958, -3.1459118];

function venueDivIcon(L: typeof import("leaflet")) {
  return L.divIcon({
    className: "",
    html: `<div class="venue-pin">
      <span class="venue-pin__ring"></span>
      <span class="venue-pin__dot">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="#fdfbf5"><path d="M12 21s-7-4.6-9.5-9C.5 8.2 3 4 7 4c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 4 0 6.5 4.2 4.5 8-2.5 4.4-9.5 9-9.5 9Z"/></svg>
      </span>
    </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
}

export function VenueMap() {
  const mapDivRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const L = await import("leaflet");
      if (cancelled || !mapDivRef.current || mapRef.current) return;

      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const map = L.map(mapDivRef.current, {
        scrollWheelZoom: false,
        zoomControl: true,
      });
      mapRef.current = map;
      map.zoomControl.setPosition("topright");

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      // Warm the free OSM tiles toward the site's cream/sage palette so the
      // map reads as part of the page rather than a stock Google embed.
      const pane = map.getPane("tilePane");
      if (pane)
        pane.style.filter =
          "sepia(0.32) saturate(0.7) hue-rotate(6deg) brightness(1.05) contrast(0.93)";

      L.marker(VENUE_LATLNG, { icon: venueDivIcon(L), zIndexOffset: 1000 })
        .addTo(map)
        .bindPopup(
          `<strong>${weddingConfig.venue.name}</strong><br/>${weddingConfig.venue.addressLine1}, ${weddingConfig.venue.addressLine2}`
        );

      // Settle into view — a gentle zoom-in unless the guest prefers less motion.
      if (reduce) {
        map.setView(VIEW_CENTER, 14);
      } else {
        map.setView(VIEW_CENTER, 12);
        window.setTimeout(() => {
          if (!cancelled) map.flyTo(VIEW_CENTER, 14, { duration: 1.6 });
        }, 300);
      }
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return <div ref={mapDivRef} className="h-full w-full" />;
}
