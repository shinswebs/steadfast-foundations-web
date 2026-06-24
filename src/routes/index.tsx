import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { submitQuote } from "@/lib/quote-submit.functions";
import heroAsset from "@/assets/hero-garage-slab.jpg.asset.json";
import drivewayAsset from "@/assets/curran-driveway-broom.jpg.asset.json";
import patioAsset from "@/assets/curran-flagstone-patio.jpg.asset.json";
import pillarAsset from "@/assets/curran-stone-pillar.jpg.asset.json";
import foundationAsset from "@/assets/curran-foundation-walls.jpg.asset.json";
import walkoutAsset from "@/assets/curran-walkout-entry.jpg.asset.json";
import trenchAsset from "@/assets/curran-trenching.jpg.asset.json";

const heroImg = heroAsset.url;
const driveway = drivewayAsset.url;
const patio = patioAsset.url;
const wall = pillarAsset.url;
const foundation = foundationAsset.url;
const stairs = walkoutAsset.url;
const sidewalk = trenchAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Curran Concrete & Masonry Inc. — Second Generation Craftsmanship" },
      {
        name: "description",
        content:
          "Family-owned concrete and masonry contractor specializing in gate posts, foundations, flatwork, shop floors, custom masonry, excavation, and grading. Request a free estimate.",
      },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { name: "Gate Posts", desc: "Solid, plumb posts set deep below frost — built to carry a gate for decades without shifting." },
  { name: "Concrete Foundations", desc: "Footings, stem walls, and full foundations engineered for the long haul." },
  { name: "Flatwork", desc: "Sidewalks, patios, and pads poured flat, finished clean, and built to outlast the freeze-thaw." },
  { name: "Shop Floors", desc: "Reinforced slabs for shops, garages, and equipment bays — finished to spec and ready for hard use." },
  { name: "Custom Masonry", desc: "Brick, block, stone veneer, chimneys, and fire features by experienced hands." },
  
  { name: "Excavation", desc: "Site prep, digging footings, and trenching done clean and to grade — ready for the next trade." },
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
      <Hero />
      <Pillars />
      <Services />
      <Legacy />
      <Projects />
      <Quote />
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
          <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
            Concrete &amp; Masonry
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-ink-soft md:flex">
          <a href="#services" className="hover:text-foreground">Services</a>
          <a href="#legacy" className="hover:text-foreground">Our Story</a>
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
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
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
            <div className="mt-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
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
            <p className="mt-6 text-ink-soft">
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
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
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
    <section id="legacy" className="border-b border-border bg-stone-100/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="eyebrow mb-4">Our Story</div>
          <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
            One family.
            <br />
            <span className="italic text-brick">Second generation.</span>
          </h2>
        </div>
        <div className="space-y-5 text-ink-soft md:col-span-7">
          <p>
            It started in 1988, when Howard Curran founded J&M Masonry Inc. —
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
            <p className="mt-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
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
                <span className="text-xs text-muted-foreground">{p.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECT_TYPES = [
  "Gate Posts",
  "Concrete Foundation",
  "Flatwork (driveway, patio, sidewalk)",
  "Shop Floor",
  "Custom Masonry",
  "Excavation / Grading",
  "Other",
];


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
      address: String(fd.get("address") ?? ""),
      projectType: String(fd.get("projectType") ?? ""),
      workType: String(fd.get("workType") ?? ""),
      timeline: String(fd.get("timeline") ?? ""),
      contactMethod: String(fd.get("contactMethod") ?? ""),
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
          <p className="mt-6 text-stone-200/90">
            Fill out what you can. We'll follow up within one business day to
            schedule a site visit. No pressure, no hard sell.
          </p>
          <dl className="hairline mt-10 space-y-4 border-stone-200/20 pt-8 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-stone-200/60">Call</dt>
              <dd className="mt-1 font-serif text-xl">(519) 943-4565</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-stone-200/60">Email</dt>
              <dd className="mt-1">mattcurran@outlook.com</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-stone-200/60">Hours</dt>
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

          <Fieldset legend="Project Information">
            <Field label="Property Address" name="address" required />
            <div className="mt-5">
              <Label>Type of Project</Label>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROJECT_TYPES.map((t) => (
                  <label key={t} className="cursor-pointer">
                    <input
                      type="radio"
                      name="projectType"
                      value={t}
                      className="peer sr-only"
                      required
                    />
                    <span className="inline-block rounded-sm border border-stone-200/30 px-4 py-2 text-sm text-stone-100 transition-colors hover:border-brick peer-checked:border-brick peer-checked:bg-brick peer-checked:text-stone-50">
                      {t}
                    </span>
                  </label>
                ))}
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
              className="mt-2 w-full rounded-sm border border-stone-200/20 bg-stone-50/5 px-4 py-3 text-sm text-stone-50 outline-none transition-colors placeholder:text-stone-200/40 focus:border-brick"
              placeholder="Size, condition, access, anything that helps us understand what you need…"
            />
            <div className="mt-5">
              <Label>Work Type</Label>
              <div className="mt-3 flex flex-wrap gap-2">
                {["New Installation", "Replacement", "Repair"].map((t) => (
                  <Radio key={t} name="workType" value={t} />
                ))}
              </div>
            </div>
          </Fieldset>

          <Fieldset legend="Timeline">
            <Label>How soon would you like the work completed?</Label>
            <div className="mt-3 flex flex-wrap gap-2">
              {["ASAP", "Within 30 days", "1–3 months", "Just researching"].map((t) => (
                <Radio key={t} name="timeline" value={t} />
              ))}
            </div>
          </Fieldset>




          <Fieldset legend="Preferred Contact Method">
            <div className="flex flex-wrap gap-2">
              {["Phone", "Text", "Email"].map((t) => (
                <Radio key={t} name="contactMethod" value={t} />
              ))}
            </div>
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
    <label htmlFor={htmlFor} className="text-xs uppercase tracking-[0.15em] text-stone-200/70">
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
        className="mt-2 w-full rounded-sm border border-stone-200/20 bg-stone-50/5 px-4 py-3 text-sm text-stone-50 outline-none transition-colors placeholder:text-stone-200/40 focus:border-brick"
      />
    </div>
  );
}

function Radio({ name, value }: { name: string; value: string }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} value={value} className="peer sr-only" required />
      <span className="inline-block rounded-sm border border-stone-200/30 px-4 py-2 text-sm text-stone-100 transition-colors hover:border-brick peer-checked:border-brick peer-checked:bg-brick peer-checked:text-stone-50">
        {value}
      </span>
    </label>
  );
}

function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="font-serif text-lg text-foreground">Curran Concrete &amp; Masonry Inc.</div>
          <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Family Trade Since 1979 · Family Owned
          </div>
        </div>
        <address className="text-sm not-italic text-ink-soft">
          <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Visit / Mail
          </div>
          <div className="mt-2">247444 5 Sideroad</div>
          <div>Mono, Ontario L9W 6K8</div>
        </address>
        <div className="text-sm text-ink-soft">
          <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Contact
          </div>
          <div className="mt-2">(519) 943-4565</div>
          <div>mattcurran@outlook.com</div>
          <div className="mt-1">
            <a
              href="https://www.instagram.com/curranconcrete"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-soft hover:text-brick"
            >
              Instagram · @curranconcrete
            </a>
          </div>
          <div className="mt-3 text-xs text-muted-foreground">
            Serving Mono, Orangeville, Caledon, Shelburne &amp; surrounding areas
          </div>
        </div>
        <div className="text-sm text-ink-soft md:text-right">
          Licensed · Bonded · Fully Insured
          <div className="mt-1 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Curran Concrete &amp; Masonry, Inc.
          </div>
        </div>
      </div>
    </footer>
  );
}

