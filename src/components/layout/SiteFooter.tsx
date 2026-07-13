import { FoliageDivider } from "@/components/decorative/FoliageDivider";
import { weddingConfig } from "@/lib/wedding-config";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-sage-200/70 bg-cream-100 py-10 text-center">
      <div className="flex justify-center">
        <FoliageDivider />
      </div>
      <p className="mt-4 font-display text-xl text-sage-800">
        {weddingConfig.couple.partnerOneShort} &amp; {weddingConfig.couple.partnerTwoShort}
      </p>
      <p className="mt-1 text-sm text-sage-600">
        {weddingConfig.date.display} · {weddingConfig.venue.name}, {weddingConfig.venue.addressLine2}
      </p>
    </footer>
  );
}
