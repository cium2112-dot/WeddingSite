"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { WildflowerSprig } from "@/components/decorative/WildflowerSprig";
import { weddingConfig } from "@/lib/wedding-config";

export function VenueSpotlightCard() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Card className="relative h-auto w-full overflow-hidden border-sage-200 bg-cream-50 md:h-[480px]">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" />

      <div className="flex h-full flex-col md:flex-row">
        <div className="relative z-10 flex flex-1 flex-col justify-center p-8 md:p-12">
          <p className="text-xs font-semibold tracking-[0.3em] text-sage-500 uppercase">
            The setting
          </p>
          <h2 className="mt-4 font-display text-3xl text-sage-800 sm:text-4xl">
            An afternoon at {weddingConfig.venue.name}
          </h2>
          <p className="mt-4 max-w-md text-sage-700">
            A red-brick Welsh country house, wrapped in gardens and
            wildflowers. Ceremony, drinks, dinner and dancing all unfold in
            the same beautiful grounds — so once you arrive, there&apos;s
            nowhere else you need to be.
          </p>
        </div>

        <div className="relative flex-1 min-h-[280px] md:min-h-0">
          {!imageFailed ? (
            <Image
              src="/images/venue-hero.jpg"
              alt={`Illustration of ${weddingConfig.venue.name} with the couple in the garden`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-sage-100 via-cream-100 to-blush-soft p-8">
              <div className="h-40 w-40 opacity-80">
                <WildflowerSprig />
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
