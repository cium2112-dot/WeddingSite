import { FoliageDivider } from "@/components/decorative/FoliageDivider";
import { weddingConfig } from "@/lib/wedding-config";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-sage-200/60 bg-cream-100 py-16 text-center">
      <div className="flex justify-center">
        <FoliageDivider />
      </div>
      <p className="mt-6 font-display text-3xl font-light italic text-sage-800">
        {weddingConfig.couple.partnerOneShort} &amp; {weddingConfig.couple.partnerTwoShort}
      </p>
      <p className="mt-3 text-[0.7rem] font-semibold tracking-[0.22em] text-sage-500 uppercase">
        {weddingConfig.date.short} · {weddingConfig.venue.addressLine2}
      </p>
    </footer>
  );
}
