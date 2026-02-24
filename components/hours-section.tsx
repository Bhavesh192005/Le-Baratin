import { Clock, CalendarDays, UtensilsCrossed } from "lucide-react"

const scheduleItems = [
  {
    icon: UtensilsCrossed,
    title: "Dinner",
    schedule: "7 days a week",
    time: "5:30 PM \u2013 10:30 PM",
    details: [
      "First seating: 5:30\u20136:30 PM (2-hour experience)",
      "Second seating: after 8:00 PM (relaxed dinner)",
    ],
    note: "Online reservations only",
  },
  {
    icon: CalendarDays,
    title: "Brunch",
    schedule: "Saturday & Sunday",
    time: "10:00 AM \u2013 3:30 PM",
    details: [],
    note: "Walk-in only \u2014 no reservations",
  },
  {
    icon: Clock,
    title: "Take-Out",
    schedule: "7 days a week",
    time: "5:30 PM \u2013 9:00 PM",
    details: ["Order by phone or via Ritual", "Delivery available via DoorDash"],
    note: null,
  },
]

export function HoursSection() {
  return (
    <section id="hours" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Plan Your Visit
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-4xl lg:text-5xl">
            Hours & Reservations
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-primary" />
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {scheduleItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col border border-border bg-card p-8"
            >
              <item.icon className="mb-4 h-6 w-6 text-primary" />
              <h3 className="font-serif text-2xl text-card-foreground">{item.title}</h3>
              <p className="mt-1 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                {item.schedule}
              </p>
              <p className="mt-3 text-lg font-medium text-card-foreground">{item.time}</p>

              {item.details.length > 0 && (
                <ul className="mt-4 flex flex-col gap-2">
                  {item.details.map((d) => (
                    <li
                      key={d}
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              )}

              {item.note && (
                <p className="mt-auto pt-6 text-xs uppercase tracking-wider text-primary">
                  {item.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
