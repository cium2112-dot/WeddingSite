"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import { hotels } from "@/lib/hotels-data";
import { weddingConfig } from "@/lib/wedding-config";

// Venue coordinates, geocoded once via OpenStreetMap's free Nominatim
// service (no API key needed) — see hotels-data.ts for the same approach
// used on the hotel list.
const VENUE_LATLNG: [number, number] = [52.9635639, -3.1459118];

function venueDivIcon(L: typeof import("leaflet")) {
  return L.divIcon({
    className: "",
    html: `<div style="width:30px;height:30px;border-radius:50%;background:#ab5c3f;border:3px solid #fdfbf5;box-shadow:0 2px 6px rgba(38,48,31,0.4);display:flex;align-items:center;justify-content:center;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#fdfbf5"><path d="M12 21s-7-4.6-9.5-9C.5 8.2 3 4 7 4c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 4 0 6.5 4.2 4.5 8-2.5 4.4-9.5 9-9.5 9Z"/></svg>
    </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}

function hotelDivIcon(L: typeof import("leaflet"), index: number, active: boolean) {
  const bg = active ? "#cf9f3f" : "#4c5c3a";
  const size = active ? 30 : 26;
  return L.divIcon({
    className: "",
    html: `<div style="width:${size}px;height:${size}px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${bg};border:2px solid #fdfbf5;box-shadow:0 2px 6px rgba(38,48,31,0.35);display:flex;align-items:center;justify-content:center;">
      <span style="transform:rotate(45deg);color:#fdfbf5;font-family:Georgia,serif;font-size:12px;font-weight:600;">${index + 1}</span>
    </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
  });
}

export function HotelMap({
  activeId,
  onSelect,
}: {
  activeId: string | null;
  onSelect: (id: string) => void;
}) {
  const mapDivRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Record<string, Marker>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const L = await import("leaflet");
      if (cancelled || !mapDivRef.current || mapRef.current) return;

      const map = L.map(mapDivRef.current, {
        scrollWheelZoom: false,
      });
      mapRef.current = map;

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      // Warm the free OSM tiles toward the site's palette instead of
      // leaving them in default OSM colours.
      const pane = map.getPane("tilePane");
      if (pane) pane.style.filter = "sepia(0.25) saturate(0.75) hue-rotate(-8deg) brightness(1.02)";

      L.marker(VENUE_LATLNG, { icon: venueDivIcon(L), zIndexOffset: 1000 })
        .addTo(map)
        .bindPopup(`<strong>${weddingConfig.venue.name}</strong><br/>The venue`);

      hotels.forEach((hotel, i) => {
        const marker = L.marker([hotel.lat, hotel.lng], { icon: hotelDivIcon(L, i, hotel.id === activeId) })
          .addTo(map)
          .bindPopup(`<strong>${hotel.name}</strong><br/>${hotel.address}`);
        marker.on("click", () => onSelect(hotel.id));
        markersRef.current[hotel.id] = marker;
      });

      const bounds = L.latLngBounds([VENUE_LATLNG, ...hotels.map((h) => [h.lat, h.lng] as [number, number])]);
      map.fitBounds(bounds, { padding: [36, 36] });

      setReady(true);
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    (async () => {
      const L = await import("leaflet");
      hotels.forEach((hotel, i) => {
        const marker = markersRef.current[hotel.id];
        if (!marker) return;
        marker.setIcon(hotelDivIcon(L, i, hotel.id === activeId));
      });
      if (activeId) {
        const hotel = hotels.find((h) => h.id === activeId);
        const marker = markersRef.current[activeId];
        if (hotel && marker) {
          mapRef.current!.flyTo([hotel.lat, hotel.lng], 15, { duration: 0.6 });
          marker.openPopup();
        }
      }
    })();
  }, [activeId, ready]);

  return <div ref={mapDivRef} className="h-full w-full" />;
}
