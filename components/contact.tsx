import { MapPin, Phone, Mail, ExternalLink } from "lucide-react"
import Link from "next/link"

export function Contact() {
  return (
    <section id="contact" className="bg-foreground py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-2">
          {/* Left column */}
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-primary-foreground/60">
              Visit Us
            </p>
            <h2 className="font-serif text-3xl text-primary-foreground md:text-4xl lg:text-5xl text-balance">
              Come for the food, stay for the experience
            </h2>
            <div className="my-8 h-px w-16 bg-accent" />

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-primary-foreground">Address</p>
                  <p className="mt-1 text-sm text-primary-foreground/60">
                    1600 Dundas Street West
                    <br />
                    Toronto, ON M6K 1T8, Canada
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-primary-foreground">Phone</p>
                  <Link
                    href="tel:+14165348800"
                    className="mt-1 block text-sm text-primary-foreground/60 transition-colors hover:text-primary-foreground"
                  >
                    +1 416-534-8800
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-primary-foreground">Email</p>
                  <Link
                    href="mailto:lebaratinyyz@gmail.com"
                    className="mt-1 block text-sm text-primary-foreground/60 transition-colors hover:text-primary-foreground"
                  >
                    lebaratinyyz@gmail.com
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ExternalLink className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-primary-foreground">Website</p>
                  <Link
                    href="https://www.lebaratin.ca/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-primary-foreground/60 transition-colors hover:text-primary-foreground"
                  >
                    www.lebaratin.ca
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Map embed placeholder & Gift certs */}
          <div className="flex flex-col gap-8">
            {/* Map */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-foreground">
              <iframe
                title="Le Baratin location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.9!2d-79.432!3d43.649!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b3509b5d0c8f3%3A0x7cfc5e7a3e10f35d!2s1600%20Dundas%20St%20W%2C%20Toronto%2C%20ON%20M6K%201T8!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>

            {/* Gift certificates card */}
            <div className="border border-primary-foreground/15 p-8">
              <h3 className="font-serif text-xl text-primary-foreground">
                Gift Certificates
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/60">
                Send a Le Baratin gift certificate to someone special. Email
                your request and pay via e-transfer or credit card. Valid for
                one year.
              </p>
              <Link
                href="mailto:lebaratinyyz@gmail.com?subject=Gift%20Certificate%20Request"
                className="mt-6 inline-block border border-primary-foreground/30 px-6 py-2.5 text-sm uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-foreground"
              >
                Request a Gift Card
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
