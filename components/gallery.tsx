import Image from "next/image"

const images = [
  { src: "/images/hero-bistro.jpg", alt: "Le Baratin bistro interior with warm candlelight" },
  { src: "/images/steak-frites.jpg", alt: "Classic steak frites at Le Baratin" },
  { src: "/images/patio.jpg", alt: "Le Baratin sidewalk patio on Dundas West" },
  { src: "/images/mousse-chocolat.jpg", alt: "French chocolate mousse dessert" },
  { src: "/images/wine-glass.jpg", alt: "Wine service at Le Baratin" },
  { src: "/images/magret-canard.jpg", alt: "Duck magret plated at Le Baratin" },
]

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Inside Le Baratin
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-4xl lg:text-5xl">
            Gallery
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-primary" />
        </div>

        {/* Masonry-style grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <div
              key={img.src}
              className={`group relative overflow-hidden ${
                i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div className={`relative ${i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"} w-full`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
