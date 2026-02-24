import Image from "next/image"
import { Separator } from "@/components/ui/separator"

const appetizers = [
  { name: "Feuillet\u00e9 au Ch\u00e8vre", desc: "Warm goat cheese in puff pastry" },
  { name: "Salade Hivernale", desc: "Winter greens, seasonal vegetables" },
  { name: "P\u00e2t\u00e9 de Campagne aux Pruneaux", desc: "Country p\u00e2t\u00e9 with prunes" },
  { name: "Homemade Gravlax", desc: "House-cured salmon" },
  { name: "Calamars Camarguaise", desc: "Calamari with Camargue spices" },
]

const entrees = [
  { name: "Steak-Frites", desc: "Classic grilled steak with French fries" },
  { name: "Magret de Canard", desc: "Duck breast with seasonal sauce" },
  { name: "Coq au Vin", desc: "Braised chicken in red wine" },
  { name: "Poisson du Jour", desc: "Market fish, daily preparation" },
  { name: "Risotto aux Champignons", desc: "Wild mushroom risotto (V)" },
]

const desserts = [
  { name: "Mousse au Chocolat", desc: "Classic French chocolate mousse" },
  { name: "Cr\u00e8me Br\u00fbl\u00e9e Pistache", desc: "Pistachio cr\u00e8me br\u00fbl\u00e9e" },
  { name: "Clafoutis aux Poires", desc: "Pear clafoutis" },
  { name: "Glaces & Sorbets", desc: "Ice cream & seasonal sorbet" },
]

function MenuColumn({
  title,
  items,
}: {
  title: string
  items: { name: string; desc: string }[]
}) {
  return (
    <div>
      <h3 className="mb-6 font-serif text-2xl text-foreground">{title}</h3>
      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div key={item.name}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-medium text-foreground">{item.name}</span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function MenuSection() {
  return (
    <section id="menu" className="bg-foreground py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-primary-foreground/60">
            La Carte
          </p>
          <h2 className="font-serif text-3xl text-primary-foreground md:text-4xl lg:text-5xl text-balance">
            Our Menu
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-accent" />
          <p className="mx-auto mt-6 max-w-lg text-primary-foreground/60">
            A seasonal menu rooted in French tradition. Table d{"'"}h&ocirc;te
            dinner with classic appetizers, entr&eacute;es, and desserts.
          </p>
        </div>

        {/* Menu images row */}
        <div className="mb-16 grid gap-4 sm:grid-cols-3">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/steak-frites.jpg"
              alt="Steak frites at Le Baratin"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/magret-canard.jpg"
              alt="Magret de canard at Le Baratin"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/mousse-chocolat.jpg"
              alt="Mousse au chocolat at Le Baratin"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        <Separator className="mb-16 bg-primary-foreground/10" />

        {/* Menu columns */}
        <div className="grid gap-12 md:grid-cols-3">
          <div className="[&_*]:text-primary-foreground [&_.text-muted-foreground]:text-primary-foreground/60 [&_.text-foreground]:text-primary-foreground [&_.bg-border]:bg-primary-foreground/15">
            <MenuColumn title="Les Entr\u00e9es" items={appetizers} />
          </div>
          <div className="[&_*]:text-primary-foreground [&_.text-muted-foreground]:text-primary-foreground/60 [&_.text-foreground]:text-primary-foreground [&_.bg-border]:bg-primary-foreground/15">
            <MenuColumn title="Les Plats" items={entrees} />
          </div>
          <div className="[&_*]:text-primary-foreground [&_.text-muted-foreground]:text-primary-foreground/60 [&_.text-foreground]:text-primary-foreground [&_.bg-border]:bg-primary-foreground/15">
            <MenuColumn title="Les Desserts" items={desserts} />
          </div>
        </div>
      </div>
    </section>
  )
}
