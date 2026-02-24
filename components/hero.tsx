import Image from "next/image"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero-bistro.jpg"
        alt="Le Baratin French bistro warm interior with candlelight"
        fill
        className="object-cover"
        priority
        quality={90}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-foreground/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary-foreground/70">
          Classic French Bistro &middot; Toronto
        </p>
        <h1 className="font-serif text-5xl leading-tight tracking-tight text-primary-foreground md:text-7xl lg:text-8xl text-balance">
          Le Baratin
        </h1>
        <div className="mx-auto my-8 h-px w-24 bg-accent" />
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-primary-foreground/80 md:text-xl text-pretty">
          Simple, authentic French cuisine in the heart of Toronto. Classic
          preparation, honest flavours, and the warmth of a Parisian bistro.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="https://www.lebaratin.ca/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary px-8 py-3.5 text-sm uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
          >
            Reserve a Table
          </Link>
          <Link
            href="#menu"
            className="border border-primary-foreground/30 px-8 py-3.5 text-sm uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            View Menu
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="h-10 w-6 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center pt-2">
          <div className="h-2 w-1 animate-bounce rounded-full bg-primary-foreground/50" />
        </div>
      </div>
    </section>
  )
}
