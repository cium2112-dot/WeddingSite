import { FoliageDivider } from "@/components/decorative/FoliageDivider";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <p className="mb-4 text-[0.7rem] font-semibold tracking-[0.32em] text-sage-500 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[2.25rem] font-light leading-[1.05] text-sage-800 sm:text-5xl">
        {title}
      </h2>
      <div className={align === "center" ? "mt-6 flex justify-center" : "mt-6"}>
        <FoliageDivider />
      </div>
    </Reveal>
  );
}
