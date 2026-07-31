import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { submitQuote } from "@/lib/quote-submit.functions";
import heroAsset from "@/assets/hero-garage-slab.jpg.asset.json";
import drivewayAsset from "@/assets/curran-driveway-broom.jpg.asset.json";
import patioAsset from "@/assets/curran-flagstone-patio.jpg.asset.json";
import pillarAsset from "@/assets/curran-stone-gateposts.jpg.asset.json";
import foundationAsset from "@/assets/curran-foundation-walls.jpg.asset.json";
import walkoutAsset from "@/assets/curran-walkout-entry.jpg.asset.json";
import trenchAsset from "@/assets/curran-trenching.jpg.asset.json";
import logoAsset from "@/assets/curran-logo-footer.png.asset.json";

const heroImg = heroAsset.url;
const driveway = drivewayAsset.url;
const patio = patioAsset.url;
const wall = pillarAsset.url;
const foundation = foundationAsset.url;
const stairs = walkoutAsset.url;
const sidewalk = trenchAsset.url;
const logoUrl = logoAsset.url;

const SERVICE_AREAS = [
  "Mono",
  "Orangeville",
  "Shelburne",
  "Caledon",
  "Amaranth",
  "Grand Valley",
  "Erin",
  "Alliston",
  "Bolton",
  "Dufferin County",
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What areas do you serve?",
    a: "We're based at 247444 5 Sideroad in Mono, Ontario and work throughout Orangeville, Shelburne, Caledon, Amaranth, Grand Valley, Erin, Alliston, Bolton and the rest of Dufferin County and surrounding areas.",
  },
  {
    q: "How much does a concrete driveway or patio cost in Ontario?",
    a: "Most residential flatwork in our area falls between roughly $12 and $20 per square foot depending on thickness, reinforcement, finish, excavation and access. We quote every job on site so the number you get is the number you pay — no surprise extras.",
  },
  {
    q: "Do you give free estimates?",
    a: "Yes. Call (519) 943-4565 or fill out the estimate form on this page and Matt will get back to you, usually the same or next business day, to book a site visit.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Curran Concrete & Masonry Inc. is a fully insured Ontario corporation, and we carry WSIB coverage for our crews.",
  },
  {
    q: "When is the best time of year to pour concrete in Ontario?",
    a: "Late spring through fall is ideal, but with proper mix design, blankets and cold-weather practices we pour into the shoulder seasons as well. Booking early in the season gets you the best scheduling.",
  },
  {
    q: "Do you do commercial and agricultural work?",
    a: "We do. Along with residential driveways, patios and foundations, we pour shop floors, equipment pads and barn slabs, and handle excavation, grading and layout for farm and light commercial builds.",
  },
];


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Concrete Contractor Mono & Orangeville ON | Curran Concrete" },
      {
        name: "description",
        content:
          "Local concrete contractor near you in Mono, Orangeville & Dufferin County. Foundations, flatwork, shop floors, gate posts, masonry, excavation. Free estimates — (519) 943-4565.",
      },
      {
        property: "og:title",
        content: "Concrete Contractor in Mono & Orangeville, Ontario | Curran Concrete",
      },
      {
        property: "og:description",
        content:
          "Second-generation, family-run concrete and masonry contractor serving Mono, Orangeville, Shelburne, Caledon and Dufferin County. Free estimates.",
      },
      { property: "og:url", content: "https://curranconcrete.ca/" },
      { name: "geo.region", content: "CA-ON" },
      { name: "geo.placename", content: "Mono, Ontario" },
      { name: "geo.position", content: "43.9333;-80.0667" },
      { name: "ICBM", content: "43.9333, -80.0667" },
    ],
    links: [{ rel: "canonical", href: "https://curranconcrete.ca/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["GeneralContractor", "MasonryContractor"],
          "@id": "https://curranconcrete.ca/#business",
          name: "Curran Concrete & Masonry Inc.",
          alternateName: "Curran Concrete",
          description:
            "Second-generation family concrete and masonry contractor in Mono, Ontario, serving Orangeville, Shelburne, Caledon and Dufferin County with foundations, flatwork, shop floors, gate posts, custom masonry, excavation and grading.",
          telephone: "+1-519-943-4565",
          email: "mattcurran@outlook.com",
          url: "https://curranconcrete.ca",
          founder: { "@type": "Person", name: "Matt Curran" },
          foundingDate: "1979",
          priceRange: "$$",
          currenciesAccepted: "CAD",
          sameAs: [
            "https://www.instagram.com/curranconcrete",
            "https://share.google/jIFAhV0ZUC8zYjUHx",
          ],
          hasMap: "https://share.google/jIFAhV0ZUC8zYjUHx",
          address: {
            "@type": "PostalAddress",
            streetAddress: "247444 5 Sideroad",
            addressLocality: "Mono",
            addressRegion: "ON",
            postalCode: "L9W 6K8",
            addressCountry: "CA",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 43.9333,
            longitude: -80.0667,
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
              ],
              opens: "07:00",
              closes: "18:00",
            },
          ],
          areaServed: SERVICE_AREAS.map((city) => ({
            "@type": "City",
            name: city,
          })),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Concrete & Masonry Services",
            itemListElement: SERVICES.map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.name,
                description: s.desc,
                areaServed: "Dufferin County, Ontario",
              },
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),

  component: Index,
});

const SERVICES = [
  { name: "Concrete Foundations", desc: "Footings, stem walls, and full foundations engineered for the long haul." },
  { name: "Flatwork", desc: "Sidewalks, patios, and pads poured flat, finished clean, and built to outlast the freeze-thaw." },
  { name: "Shop Floors", desc: "Reinforced slabs for shops, garages, and equipment bays — finished to spec and ready for hard use." },
  { name: "Excavation", desc: "Site prep, digging footings, and trenching done clean and to grade — ready for the next trade." },
  { name: "Gate Posts", desc: "Solid, plumb posts set deep below frost — built to carry a gate for decades without shifting." },
  { name: "Custom Masonry", desc: "Brick, block, stone veneer, chimneys, and fire features by experienced hands." },
  { name: "Grading", desc: "Rough and finish grading that drains water away from the build and sets up a solid base." },
  { name: "Layout & Shooting Grades", desc: "String lines, batter boards, and laser-shot elevations so every pour lands square, level, and on target." },
];



const PROJECTS = [
  { src: driveway, title: "Shop Slab & Driveway", meta: "Broom finish · pump placement" },
  { src: patio, title: "Natural Flagstone Patio", meta: "Hand-laid · custom cuts" },
  { src: wall, title: "Stone Gate Pillar", meta: "Hand-laid masonry · custom cap" },
  { src: foundation, title: "New Home Foundation", meta: "Poured walls & footings" },
  { src: stairs, title: "Walkout Entry & Armour Wall", meta: "Concrete pad · stacked stone retaining" },
  { src: sidewalk, title: "Service Trenching", meta: "Excavation · buried utilities" },
];

function Index() {
  return (
    <div className="relative">
      <Nav />
      <main id="main-content">
        <Hero />
        <Pillars />
        <Services />
        <Legacy />
        <Projects />
        <ServiceAreas />
        <Faq />
        <Quote />

      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="relative z-10 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-serif text-xl text-foreground">Curran</span>
          <span className="text-[0.65rem] uppercase tracking-[0.2em] text-foreground">
            Concrete &amp; Masonry
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-foreground md:flex">
          <a href="#services" className="hover:text-foreground">Services</a>
          <a href="#our-story" className="hover:text-foreground">Our Story</a>
          <a href="#projects" className="hover:text-foreground">Projects</a>
          <a href="#quote" className="hover:text-foreground">Request Estimate</a>
        </nav>
        <a
          href="tel:+15199434565"
          className="hidden rounded-sm border border-ink px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-stone-50 sm:inline-block"
        >
          (519) 943-4565
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          <div className="eyebrow mb-6">FAMILY TRADE SINCE 1979 · SECOND GENERATION</div>
          <h1 className="font-serif text-5xl leading-[1.05] text-foreground md:text-7xl">
            Concrete and stone,
            <br />
            <span className="italic text-brick">built to outlast us.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground">
            Based in Mono, Ontario and serving Orangeville, Caledon, Shelburne,
            Dufferin County and the surrounding areas, Curran Concrete &amp;
            Masonry has been installing concrete, laying stone, excavating and
            grading for the same neighborhoods for over forty years. Same
            family. Same standards. Honest pricing and work you can stand on.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-sm bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-stone-50 transition-colors hover:bg-brick-deep"
            >
              Request a Free Estimate
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-2 py-3 text-sm font-medium text-ink underline decoration-brick decoration-2 underline-offset-8 hover:text-brick"
            >
              See our work
            </a>
          </div>
        </div>
        <div className="relative md:col-span-5">
          <div className="absolute -inset-3 -z-10 border border-border" aria-hidden />
          <img
            src={heroImg}
            alt="Freshly poured and finished concrete garage slab inside a framed structure"
            width={1600}
            height={1100}
            className="h-full w-full object-cover grayscale-[0.15]"
          />
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  const items = [
    { k: "20+", v: "Years of experience" },
    { k: "2nd", v: "Family generation" },
    { k: "1,000+", v: "Projects completed" },
    { k: "500+", v: "Trusted by local homeowners" },
  ];
  return (
    <section className="border-b border-border bg-stone-100/60">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-border border-x border-border md:grid-cols-4 md:divide-y-0">
        {items.map((i) => (
          <div key={i.v} className="px-6 py-8 text-center">
            <div className="font-serif text-3xl text-foreground md:text-4xl">{i.k}</div>
            <div className="mt-2 text-xs uppercase tracking-[0.15em] text-foreground">
              {i.v}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">What We Do</div>
            <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
              Residential &amp; commercial concrete, end to end.
            </h2>
            <p className="mt-6 text-foreground">
              We handle the form work, the pour, the finish, and the cleanup —
              in-house, with our own crews. No middle men, no subcontracted
              quality.
            </p>
          </div>
          <ul className="grid gap-px bg-border md:col-span-8 md:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.name} className="bg-background p-7">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl text-foreground">{s.name}</h3>
                  <span className="text-xs text-brick">+</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{s.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Legacy() {
  return (
    <section id="our-story" className="border-b border-border bg-stone-100/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="eyebrow mb-4">Our Story</div>
          <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
            One family.
            <br />
            <span className="italic text-brick">Second generation.</span>
          </h2>
        </div>
        <div className="space-y-5 text-foreground md:col-span-7">
          <p>
            It started in 1979, when Howard Curran founded J&M Masonry Inc. —
            laying brick and stone and, down the line, transitioning into
            mainly concrete. He built his name on a simple belief: the only
            way to build a business is the same way you build a foundation —
            square, level, and honest.
          </p>
          <p>
            His son, Matt Curran, grew up on those job sites. Rather than join
            J&M, Matt set out to carry the family trade forward under his own
            name, founding Curran Concrete & Masonry Inc. With over a decade
            of hands-on experience, he's continuing his father's legacy as a
            second-generation concrete and masonry craftsman — running his own
            crews, on his own jobs, to the same standard he was raised on.
          </p>
          <p>
            The tools have changed; the standard hasn't. We still measure
            twice. We still call before we start. We still come back if
            something isn't right.
          </p>
          <div className="hairline mt-10 pt-6">
            <p className="font-serif text-lg italic text-foreground">
              "We pour it like our name is going to be on it. Because it is."
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.15em] text-foreground">
              — Matt Curran, Owner
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <div className="eyebrow mb-4">Recent Work</div>
            <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
              A few jobs we're proud of.
            </h2>
          </div>
          <a
            href="#quote"
            className="hidden whitespace-nowrap text-sm text-ink underline decoration-brick decoration-2 underline-offset-8 hover:text-brick md:inline-block"
          >
            Start your project →
          </a>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-3">
          {PROJECTS.map((p) => (
            <figure key={p.title} className="group bg-background">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.src}
                  alt={p.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="flex items-baseline justify-between p-5">
                <span className="font-serif text-lg text-foreground">{p.title}</span>
                <span className="text-xs text-foreground">{p.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceAreas() {
  return (
    <section id="service-areas" className="border-b border-border bg-stone-100/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="eyebrow mb-4">Where We Work</div>
          <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Your local concrete
            <br />
            <span className="italic text-brick">contractor in Dufferin County.</span>
          </h2>
          <p className="mt-6 text-foreground">
            We're based at 247444 5 Sideroad in Mono, Ontario — a short drive
            from most of the towns and concession roads we pour on. If you're
            searching for a concrete contractor near you in the list below,
            you're in our backyard.
          </p>
          <a
            href="#quote"
            className="mt-8 inline-flex items-center justify-center rounded-sm bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-stone-50 transition-colors hover:bg-brick-deep"
          >
            Request a Free Estimate
          </a>
        </div>
        <div className="md:col-span-7">
          <ul className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3">
            {SERVICE_AREAS.map((city) => (
              <li
                key={city}
                className="bg-background px-5 py-6 text-sm font-medium text-foreground"
              >
                {city}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-foreground">
            Concrete foundations, driveways, patios, sidewalks, shop floors,
            gate posts, stone masonry, excavation and grading — residential,
            agricultural and light commercial — throughout Dufferin County,
            Simcoe County and north Peel.
          </p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="eyebrow mb-4">Common Questions</div>
          <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Straight answers,
            <br />
            <span className="italic text-brick">before you call.</span>
          </h2>
        </div>
        <dl className="grid gap-px bg-border md:col-span-8">
          {FAQS.map((f) => (
            <div key={f.q} className="bg-background p-7">
              <dt className="font-serif text-xl text-foreground">{f.q}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}


function Quote() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = useServerFn(submitQuote);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      description: String(fd.get("description") ?? ""),
    };
    setSubmitting(true);
    try {
      await submit({ data: payload });
      setSent(true);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please call (519) 943-4565.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <section id="quote" className="border-b border-border bg-ink text-stone-50">
        <div className="mx-auto max-w-2xl px-6 py-32 text-center">
          <div className="eyebrow mb-4 text-brick">Request Received</div>
          <h2 className="font-serif text-4xl md:text-5xl">Thank you.</h2>
          <p className="mt-6 text-stone-200">
            We've got your request. A Curran will call you within one business
            day to talk through the project and set a time to come out.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="border-b border-border bg-ink text-stone-50">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="eyebrow mb-4 text-brick">Free Estimate</div>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Tell us about
            <br />
            your project.
          </h2>
          <p className="mt-6 text-stone-100">
            Fill out what you can. We'll follow up within one business day to
            schedule a site visit. No pressure, no hard sell.
          </p>
          <dl className="hairline mt-10 space-y-4 border-stone-200/20 pt-8 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-stone-200">Call</dt>
              <dd className="mt-1 font-serif text-xl">(519) 943-4565</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-stone-200">Email</dt>
              <dd className="mt-1">mattcurran@outlook.com</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-stone-200">Hours</dt>
              <dd className="mt-1">Mon – Fri · 7am – 5pm</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} className="space-y-10 md:col-span-8">
          <Fieldset legend="Contact Information">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Full Name" name="name" required />
              <Field label="Phone Number" name="phone" type="tel" required />
              <div className="md:col-span-2">
                <Field label="Email Address" name="email" type="email" required />
              </div>
            </div>
          </Fieldset>

          <Fieldset legend="Project Details">
            <Label htmlFor="desc">Briefly describe your project</Label>
            <textarea
              id="desc"
              name="description"
              rows={4}
              required
              className="mt-2 w-full rounded-sm border border-stone-200/20 bg-stone-50/5 px-4 py-3 text-sm text-stone-50 outline-none transition-colors placeholder:text-stone-200 focus:border-brick"
              placeholder="Size, condition, access, anything that helps us understand what you need…"
            />
          </Fieldset>

          {error && (
            <p className="text-sm text-brick" role="alert">{error}</p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-sm bg-brick px-6 py-4 text-sm font-semibold uppercase tracking-wider text-stone-50 transition-colors hover:bg-brick-deep disabled:opacity-60 md:w-auto md:px-12"
          >
            {submitting ? "Sending…" : "Send Request"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-stone-200/20 pt-8">
      <legend className="-mt-[1.6rem] bg-ink pr-4 font-serif text-xl text-stone-50">
        {legend}
      </legend>
      {children}
    </fieldset>
  );
}

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="text-xs uppercase tracking-[0.15em] text-stone-200">
      {children}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-sm border border-stone-200/20 bg-stone-50/5 px-4 py-3 text-sm text-stone-50 outline-none transition-colors placeholder:text-stone-200 focus:border-brick"
      />
    </div>
  );
}


function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-4">
        <div>
          <img
            src={logoUrl}
            alt="Curran Concrete & Masonry Inc. badge logo"
            width={160}
            height={160}
            className="h-auto w-28"
          />
          <div className="mt-3 text-xs uppercase tracking-[0.18em] text-foreground">
            Family Trade Since 1979 · Family Owned
          </div>
        </div>
        <address className="text-sm not-italic text-foreground">
          <div className="text-xs uppercase tracking-[0.18em] text-foreground">
            Visit / Mail
          </div>
          <div className="mt-2">247444 5 Sideroad</div>
          <div>Mono, Ontario L9W 6K8</div>
        </address>
        <div className="text-sm text-foreground">
          <div className="text-xs uppercase tracking-[0.18em] text-foreground">
            Contact
          </div>
          <div className="mt-2">(519) 943-4565</div>
          <div>mattcurran@outlook.com</div>
          <div className="mt-1">
            <a
              href="https://www.instagram.com/curranconcrete"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-brick"
            >
              Instagram · @curranconcrete
            </a>
          </div>
          <div className="mt-1">
            <a
              href="https://share.google/jIFAhV0ZUC8zYjUHx"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-brick"
            >
              Find us on Google Maps
            </a>
          </div>
          <div className="mt-3 text-xs text-foreground">
            Serving Mono, Orangeville, Caledon, Shelburne &amp; surrounding areas
          </div>
        </div>
        <div className="text-sm text-foreground md:text-right">
          Licensed · Bonded · Fully Insured
          <div className="mt-1 text-xs text-foreground">
            © {new Date().getFullYear()} Curran Concrete &amp; Masonry, Inc.
          </div>
        </div>
      </div>
    </footer>
  );
}

