import { FoliageDivider } from "@/components/decorative/FoliageDivider";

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
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-sage-500 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl text-sage-800 sm:text-4xl">
        {title}
      </h2>
      <div className={align === "center" ? "mt-4 flex justify-center" : "mt-4"}>
        <FoliageDivider />
      </div>
    </div>
  );
}
