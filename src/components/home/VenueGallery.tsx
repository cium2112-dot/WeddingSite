import Image from "next/image";

const PHOTOS = [
  { src: "/images/venue/tyndwr-4.jpg", alt: "Tyn Dŵr Hall on a bright summer day", className: "sm:col-span-3 sm:row-span-2" },
  { src: "/images/venue/tyndwr-1.jpg", alt: "Tyn Dŵr Hall glimpsed through the trees", className: "sm:col-span-2 sm:row-span-3" },
  { src: "/images/venue/tyndwr-2.jpg", alt: "The reception room at Tyn Dŵr Hall, set for a wedding breakfast", className: "sm:col-span-3 sm:row-span-2" },
  { src: "/images/venue/tyndwr-3.jpg", alt: "The gardens and lawn at Tyn Dŵr Hall", className: "sm:col-span-2 sm:row-span-2" },
];

export function VenueGallery() {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-5 sm:auto-rows-[110px]">
      {PHOTOS.map((photo) => (
        <div
          key={photo.src}
          className={`group relative h-56 overflow-hidden rounded-2xl sm:h-auto ${photo.className}`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 640px) 40vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
}
