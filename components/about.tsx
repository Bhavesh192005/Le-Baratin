import Image from "next/image"

export function About() {
  return (
    <section id="about" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/wine-glass.jpg"
              alt="Red wine in a glass with warm candlelight at Le Baratin"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-muted-foreground">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl leading-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              Passion for simple, classic French food
            </h2>
            <div className="my-6 h-px w-16 bg-primary" />
            <p className="leading-relaxed text-muted-foreground">
              At Le Baratin, we believe great French cuisine should be
              accessible. Our mission is to bring the warmth, conviviality, and
              pleasure of a Parisian bistro to Dundas West &mdash; without
              requiring a line of credit.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every dish is prepared with care using classic techniques,
              including traditional sauces made in-house with veal stock.
              Freshness, authenticity, and honest flavour are at the heart of
              everything we do.
            </p>
            <blockquote className="mt-8 border-l-2 border-primary pl-5 font-serif text-lg italic text-foreground">
              {'"You don\'t need to use your line of credit to eat French cuisine."'}
              <span className="mt-2 block font-sans text-sm not-italic text-muted-foreground">
                &mdash; Chef Jean-R&eacute;gis
              </span>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
