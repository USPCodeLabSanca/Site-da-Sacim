import { useState } from "react";

type ImageCarouselProps = {
  images: string[];
  alt: string;
};

export default function ImageCarousel({ images, alt }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);

  const go = (next: number) => setIndex((next + images.length) % images.length);

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative aspect-[6/5] overflow-hidden bg-sacim-gray/30">
        <div
          className="flex h-full transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${alt} - imagem ${i + 1}`}
              className="size-full shrink-0 object-contain object-center"
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Imagem anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-sacim-yellow/90 px-3 py-2 text-sacim-blue-dark transition-colors hover:bg-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Próxima imagem"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-sacim-yellow/90 px-3 py-2 text-sacim-blue-dark transition-colors hover:bg-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
            >
              ›
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ir para imagem ${i + 1}`}
                  aria-current={i === index}
                  className={`size-2 rounded-full transition-colors ${
                    i === index ? "bg-sacim-yellow" : "bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver imagem ${i + 1}`}
              className={`aspect-square w-16 overflow-hidden border-2 bg-sacim-gray/30 ${
                i === index ? "border-sacim-blue" : "border-transparent"
              }`}
            >
              <img src={src} alt="" className="size-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}