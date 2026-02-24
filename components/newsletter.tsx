"use client"

import { useState } from "react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <section className="bg-primary py-20 md:py-24">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="font-serif text-3xl text-primary-foreground md:text-4xl text-balance">
          Stay in the Know
        </h2>
        <p className="mt-4 text-primary-foreground/70">
          Sign up for news, seasonal menus, and special promotions from Le
          Baratin.
        </p>

        {submitted ? (
          <p className="mt-8 text-lg font-medium text-primary-foreground">
            Merci! We{"'"}ll be in touch.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 border border-primary-foreground/30 bg-primary-foreground/10 px-5 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary-foreground/50"
            />
            <button
              type="submit"
              className="bg-primary-foreground px-8 py-3 text-sm font-medium uppercase tracking-widest text-primary transition-opacity hover:opacity-90"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
