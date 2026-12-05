import type { CaseStudyImage } from "@/data/cases";

type CaseStudyGalleryProps = {
  images: CaseStudyImage[];
  className?: string;
};

export function CaseStudyGallery({ images, className }: CaseStudyGalleryProps) {
  if (images.length === 0) return null;

  return (
    <div
      className={className}
      aria-label="Imagens do projeto"
    >
      <div className="cases-gallery-scroll flex max-h-[min(520px,62vh)] flex-col gap-3 overflow-y-auto pr-1">
        {images.map((image) => (
          <figure key={image.src} className="shrink-0">
            <img
              src={image.src}
              alt={image.alt}
              width={640}
              height={480}
              className="w-full rounded-2xl border border-white/10 object-contain object-center"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </figure>
        ))}
      </div>
    </div>
  );
}