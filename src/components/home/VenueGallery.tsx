import Image from "next/image";

// Real pixel dimensions are baked in so each photo keeps its natural aspect
// ratio in the masonry — nothing is cropped. Ordered to balance the tall
// portraits against the wider shots as the columns fill.
const PHOTOS = [
  { src: "/images/venue/tyndwr-drone.jpg", alt: "Tyn Dŵr Hall and its grounds from above", w: 768, h: 1075 },
  { src: "/images/venue/tyndwr-4.jpg", alt: "Tyn Dŵr Hall on a bright summer day", w: 1024, h: 438 },
  { src: "/images/venue/tyndwr-2.jpg", alt: "The reception room at Tyn Dŵr Hall, set for a wedding breakfast", w: 1024, h: 683 },
  { src: "/images/venue/tyndwr-1.jpg", alt: "Tyn Dŵr Hall glimpsed through the trees", w: 768, h: 1152 },
  { src: "/images/venue/tyndwr-spring.jpg", alt: "The gardens at Tyn Dŵr Hall in spring", w: 768, h: 512 },
  { src: "/images/venue/tyndwr-3.jpg", alt: "The gardens and lawn at Tyn Dŵr Hall", w: 1440, h: 735 },
  { src: "/images/venue/tyndwr-celebration.jpg", alt: "A wedding celebration at Tyn Dŵr Hall", w: 640, h: 427 },
];

export function VenueGallery() {
  return (
    <div className="mx-auto max-w-5xl gap-4 [column-count:1] sm:[column-count:2] lg:[column-count:3]">
      {PHOTOS.map((photo) => (
        <div
          key={photo.src}
          className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-sage-200/60 shadow-sm shadow-ink-900/10 transition-shadow duration-500 hover:shadow-lg hover:shadow-ink-900/15"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.w}
            height={photo.h}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="h-auto w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </div>
      ))}
    </div>
  );
}
