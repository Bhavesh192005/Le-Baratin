import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <Link href="/" className="font-serif text-xl tracking-wide text-primary-foreground">
            Le Baratin
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {["Menu", "About", "Hours", "Gallery", "Contact"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs uppercase tracking-widest text-primary-foreground/50 transition-colors hover:text-primary-foreground"
              >
                {item}
              </Link>
            ))}
          </div>

        </div>

        <div className="mt-8 border-t border-primary-foreground/10 pt-6">
          <p className="text-center text-xs leading-relaxed text-primary-foreground/40">
            {'Independent Concept Proposal \u2013 Created for UX demonstration purposes only.'}
            <br />
            {'All original brand assets belong to their respective owners.'}
            <br />
            {'Not affiliated with or endorsed by le Baratin.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
