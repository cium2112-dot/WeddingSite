import Image from "next/image";

// Two rows of memories that drift slowly in opposite directions and pause
// when hovered. Each row's images are rendered twice so the CSS marquee can
// loop seamlessly (translateX 0 → -50% lands exactly on the duplicate).
// Curated to spread across years and moments rather than one burst. Swap
// filenames freely — all 42 originals live in /public/images/memories.
const ROW_A = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28];
const ROW_B = [3, 6, 9, 12, 15, 18, 21, 24, 37, 40];

function src(n: number) {
  return `/images/memories/mem-${String(n).padStart(2, "0")}.jpg`;
}

function Row({ ids, direction }: { ids: number[]; direction: "left" | "right" }) {
  const doubled = [...ids, ...ids];
  return (
    <div className="marquee-row group relative overflow-hidden">
      <div
        className="marquee-track flex w-max gap-4"
        style={{
          animationName: direction === "left" ? "marqueeLeft" : "marqueeRight",
          animationDuration: "72s",
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
        }}
      >
        {doubled.map((n, i) => (
          <div
            key={`${n}-${i}`}
            className="relative aspect-[4/5] h-48 flex-none overflow-hidden rounded-xl shadow-sm shadow-ink-900/10 transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:scale-[1.03] hover:shadow-lg sm:h-56"
          >
            <Image
              src={src(n)}
              alt="Beth and Callum together"
              fill
              sizes="(min-width: 640px) 180px, 150px"
              loading="lazy"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function MemoriesRibbon() {
  return (
    <div
      className="flex flex-col gap-4"
      role="img"
      aria-label="A drifting gallery of photographs of Beth and Callum together over the years"
    >
      <Row ids={ROW_A} direction="left" />
      <Row ids={ROW_B} direction="right" />
    </div>
  );
}
