import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, MapPin, Star, Clock, BadgePercent, Leaf, SlidersHorizontal } from "lucide-react";
import { cuisines, offers, restaurants } from "@/data/restaurants";

const HERO = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=70";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tastebud — Discover great food near you" },
      { name: "description", content: "Browse top-rated restaurants, cuisines and offers near you on Tastebud." },
      { property: "og:title", content: "Tastebud — Discover great food near you" },
      { property: "og:description", content: "Browse top-rated restaurants, cuisines and offers near you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: HERO },
      { name: "twitter:image", content: HERO },
    ],
  }),
  component: Index,
});

const filters = ["Rating 4.0+", "Pure Veg", "Offers", "Fast delivery"] as const;

function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-success px-1.5 py-0.5 text-xs font-bold text-success-foreground">
      {value.toFixed(1)} <Star className="h-3 w-3 fill-current" />
    </span>
  );
}

function Index() {
  const [q, setQ] = useState("");
  const [cuisine, setCuisine] = useState<string | null>(null);
  const [active, setActive] = useState<string[]>([]);
  const toggle = (f: string) => setActive((a) => (a.includes(f) ? a.filter((x) => x !== f) : [...a, f]));

  const list = useMemo(() => restaurants.filter((r) => {
    const t = q.toLowerCase();
    if (t && !(r.name.toLowerCase().includes(t) || r.cuisines.some((c) => c.toLowerCase().includes(t)))) return false;
    if (cuisine && !r.cuisines.includes(cuisine)) return false;
    if (active.includes("Rating 4.0+") && r.rating < 4) return false;
    if (active.includes("Pure Veg") && !r.veg) return false;
    if (active.includes("Offers") && !r.offer) return false;
    if (active.includes("Fast delivery") && r.time > 25) return false;
    return true;
  }), [q, cuisine, active]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="relative isolate overflow-hidden">
        <img src={HERO} alt="Table spread of dishes" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-ink-foreground">
          <span className="font-display text-2xl font-extrabold italic">tastebud</span>
          <div className="flex gap-4 text-sm font-medium"><a href="#offers" className="hidden sm:inline">Offers</a><button>Log in</button><button className="rounded-full bg-primary px-4 py-1.5 text-primary-foreground">Sign up</button></div>
        </nav>
        <div className="mx-auto max-w-3xl px-4 pb-16 pt-14 text-center text-ink-foreground sm:pb-24 sm:pt-20">
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">Hungry? Find your next favourite meal.</h1>
          <p className="mt-3 text-base opacity-90 sm:text-lg">Discover the best restaurants, cafés and deals around you.</p>
          <div className="mx-auto mt-8 flex flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-card sm:flex-row">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3 sm:w-48 sm:border-b-0 sm:border-r">
              <MapPin className="h-4 w-4 text-primary" /><span className="text-sm">Bengaluru</span>
            </div>
            <label className="flex flex-1 items-center gap-2 px-4 py-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search restaurant, cuisine or dish" className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            </label>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4">
        <section id="offers" className="no-scrollbar -mx-4 mt-8 flex gap-4 overflow-x-auto px-4">
          {offers.map((o) => (
            <div key={o.code} className="min-w-[260px] flex-1 rounded-2xl bg-accent p-5 text-accent-foreground">
              <BadgePercent className="h-6 w-6 text-primary" />
              <p className="mt-2 font-display text-2xl font-extrabold">{o.title}</p>
              <p className="text-sm">{o.sub}</p>
              <p className="mt-3 inline-block rounded-md border border-dashed border-primary px-2 py-0.5 text-xs font-bold text-primary">{o.code}</p>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">What's on your mind?</h2>
          <div className="no-scrollbar -mx-4 mt-5 flex gap-5 overflow-x-auto px-4 pb-2">
            {cuisines.map((c) => (
              <button key={c.name} onClick={() => setCuisine(cuisine === c.name ? null : c.name)} className="group flex shrink-0 flex-col items-center gap-2">
                <img src={c.img} alt={c.name} loading="lazy" className={`h-20 w-20 rounded-full object-cover ring-offset-2 ring-offset-background transition sm:h-28 sm:w-28 ${cuisine === c.name ? "ring-4 ring-primary" : "group-hover:scale-105"}`} />
                <span className={`text-sm font-medium ${cuisine === c.name ? "text-primary" : ""}`}>{c.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-12 pb-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{cuisine ?? "Top restaurants"} near you</h2>
            <span className="text-sm text-muted-foreground">{list.length} places</span>
          </div>
          <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4">
            <span className="flex shrink-0 items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm"><SlidersHorizontal className="h-3.5 w-3.5" />Filters</span>
            {filters.map((f) => (
              <button key={f} onClick={() => toggle(f)} className={`shrink-0 rounded-full border px-3 py-1.5 text-sm transition ${active.includes(f) ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>{f}</button>
            ))}
          </div>

          {list.length === 0 ? (
            <div className="mt-10 rounded-2xl bg-muted p-10 text-center">
              <p className="font-medium">No restaurants match your filters.</p>
              <button onClick={() => { setQ(""); setCuisine(null); setActive([]); }} className="mt-3 text-sm font-bold text-primary">Clear all</button>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((r) => (
                <article key={r.id} className="group cursor-pointer overflow-hidden rounded-2xl bg-card transition hover:shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <img src={r.img} alt={r.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    {r.tag && <span className="absolute left-3 top-3 rounded-full bg-card px-2.5 py-0.5 text-xs font-bold">{r.tag}</span>}
                    {r.offer && <span className="absolute bottom-0 left-0 right-0 bg-hero-overlay px-3 pb-2 pt-6 text-sm font-bold text-ink-foreground">{r.offer}</span>}
                  </div>
                  <div className="p-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold leading-tight">{r.name}</h3>
                      <Rating value={r.rating} />
                    </div>
                    <div className="mt-1 flex justify-between text-sm text-muted-foreground">
                      <span className="truncate">{r.cuisines.join(", ")}</span><span className="shrink-0">₹{r.price} for two</span>
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{r.time} min</span>
                      <span>{r.distance} · {r.area}</span>
                      {r.veg && <Leaf className="ml-auto h-3.5 w-3.5 text-success" />}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{r.reviews} ratings</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="bg-ink py-10 text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:flex-row sm:justify-between">
          <span className="font-display text-xl font-extrabold italic">tastebud</span>
          <span className="text-sm opacity-70">© 2026 Tastebud. Made for food lovers.</span>
        </div>
      </footer>
    </div>
  );
}
