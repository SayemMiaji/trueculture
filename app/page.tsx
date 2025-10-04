'use client'
import { ArrowRight, CheckCircle, Rocket, Mail, Phone, MapPin, PlayCircle, Instagram, Linkedin, Globe } from 'lucide-react'
import { useState } from 'react'

const PILLARS = [
  {
    id: 'digital',
    label: 'Digital Marketing',
    blurb: 'Acquisition systems built on data, creativity, and relentless testing.',
    items: [
      { title: 'Strategy & Consulting', bullets: [
        'Brand strategy & positioning',
        'Market research & competitive analysis',
        'Digital strategy (funnels, KPIs, segmentation)',
        'Go‑to‑market planning',
        'Marketing automation & CRM (HubSpot, Salesforce)',
        'Conversion rate optimization (CRO)',
      ]},
      { title: 'Paid Media (PPC & Paid Social)', bullets: [
        'Google Ads (Search, Display, YouTube)',
        'Meta Ads (Facebook, Instagram)',
        'TikTok, LinkedIn, X, Pinterest Ads',
        'Retargeting & remarketing',
        'Programmatic buying',
        'Media planning & budget allocation',
        'A/B testing & reporting',
      ]},
      { title: 'Social Media Marketing', bullets: [
        'Social strategy & planning',
        'Content calendars & scheduling',
        'Community management',
        'Influencer & UGC campaigns',
        'Social listening & analytics',
        'Platform‑specific optimization (Reels, Shorts, TikToks)',
      ]},
      { title: 'SEO & Content', bullets: [
        'On‑page & technical SEO',
        'Keyword research & gap analysis',
        'Blog & content production',
        'Link building & digital PR',
        'Local SEO (GBP optimization)',
        'Voice search & AI SEO',
      ]},
      { title: 'Email & SMS', bullets: [
        'Segmentation & automations',
        'Drip & nurture campaigns',
        'Behavioral triggers',
        'Newsletter design & testing',
        'Deliverability & analytics',
      ]},
      { title: 'Analytics & Data', bullets: [
        'GA4 setup & reporting',
        'Conversion tracking & pixels',
        'Dashboards (Looker Studio, Tableau)',
        'Experimentation & optimization',
      ]},
    ],
  },
  {
    id: 'traditional',
    label: 'Traditional Marketing',
    blurb: 'Brand platforms that cut through across IRL touchpoints.',
    items: [
      { title: 'Branding & Creative Direction', bullets: [
        'Identity systems (logos, color, type)',
        'Voice & tone guidelines',
        'Campaign ideation & art direction',
        'Corporate identity kits',
      ]},
      { title: 'Print Marketing', bullets: [
        'Brochures, flyers, business cards',
        'Direct mail campaigns',
        'Catalogs & magazines',
        'Posters, signage, billboards',
      ]},
      { title: 'PR & Communications', bullets: [
        'Press releases & media relations',
        'Crisis & reputation management',
        'Event publicity & community outreach',
        'Media training & press kits',
      ]},
      { title: 'Event Marketing', bullets: [
        'Event strategy & promotion',
        'Tradeshow booth design & logistics',
        'Experiential activations',
        'Sponsorship management',
        'Guerrilla marketing',
      ]},
      { title: 'Broadcast & Media Buying', bullets: [
        'TV & radio planning & placement',
        'Print media buying',
        'OOH & DOOH',
      ]},
    ],
  },
  {
    id: 'production',
    label: 'Production',
    blurb: 'High‑end content that converts attention into action.',
    items: [
      { title: 'Video Production', bullets: [
        'Commercials (TV & online)',
        'Social content (short‑form, UGC, BTS)',
        'Brand & corporate storytelling',
        'Product demos & explainers',
        'Testimonials & case studies',
        'Drone & cinematic shoots',
        'Animation & motion graphics',
        'Event recaps',
      ]},
      { title: 'Photography', bullets: [
        'Lifestyle & brand',
        'Product & e‑commerce',
        'Headshots & team photos',
        'Event coverage',
        'Studio sets',
      ]},
      { title: 'Audio', bullets: [
        'Voiceover recording & edit',
        'Podcast production',
        'Jingles & original music',
        'Sound design & mixing',
      ]},
    ],
  },
  {
    id: 'creative',
    label: 'Creative, Design & Web',
    blurb: 'Create, ship, and scale digital experiences that feel premium.',
    items: [
      { title: 'Graphic Design', bullets: [
        'Brand design (logos, type, icons)',
        'Ad creative for print & digital',
        'Packaging & labels',
        'Pitch decks & presentations',
        'Infographics & collateral',
      ]},
      { title: 'Web Design & Development', bullets: [
        'UX/UI & wireframing',
        'Sites (Next.js, WordPress, Shopify, Webflow)',
        'E‑commerce setup & optimization',
        'Lead‑gen landing pages',
        'Maintenance & hosting',
        'Web performance SEO',
        'ADA compliance & mobile‑first',
      ]},
      { title: 'UI/UX & Interactive', bullets: [
        'Prototypes (Figma, Adobe XD)',
        'Interactive experiences (microsites, AR/VR)',
        'Funnel & conversion design',
      ]},
    ],
  },
] as const

const PROCESS = [
  { step: '01', title: 'Discovery & Strategy', text: 'Workshops to define goals, audience, constraints, and the win conditions. We align on KPIs, timelines, and budget to engineer an ROI‑positive plan.' },
  { step: '02', title: 'Creative & Architecture', text: 'Messaging, brand systems, and experience architecture. We draft storyboards, media plans, and technical specs before production starts.' },
  { step: '03', title: 'Production & Build', text: 'From shoots to code—our team produces content, launches campaigns, and ships web experiences with tight QA across devices.' },
  { step: '04', title: 'Launch, Measure, Scale', text: "We monitor, learn, and iterate—dialing in CAC/LTV, optimizing funnels, and scaling what's working across channels." },
] as const

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white/60 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
      <div className="text-3xl font-bold tracking-tight md:text-4xl">{value}</div>
      <div className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{label}</div>
    </div>
  )
}

function PillarCard({ pillar }: { pillar: typeof PILLARS[number] }) {
  return (
    <section id={pillar.id} className="scroll-mt-24">
      <div className="mt-10 rounded-3xl border border-black/10 bg-white/50 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 md:p-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <h3 className="text-xl font-semibold md:text-2xl">{pillar.label}</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 md:max-w-xl">{pillar.blurb}</p>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillar.items.map((box, i) => (
            <div key={i} className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
              <h4 className="mb-3 text-base font-semibold">{box.title}</h4>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                {box.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 flex-none" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


function MobileMenu(){
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden relative">
      <button
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="inline-flex items-center justify-center rounded-xl border border-black/10 bg-white/70 p-2 shadow hover:bg-neutral-50 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/20"
      >
        <span className={`block h-0.5 w-5 transition ${open ? 'translate-y-[7px] rotate-45 bg-black dark:bg-white' : 'bg-black dark:bg-white'}`}></span>
        <span className={`mt-1 block h-0.5 w-5 transition ${open ? 'opacity-0' : 'bg-black dark:bg-white'}`}></span>
        <span className={`mt-1 block h-0.5 w-5 transition ${open ? '-translate-y-[7px] -rotate-45 bg-black dark:bg-white' : 'bg-black dark:bg-white'}`}></span>
      </button>
      {open && (
        <div className="absolute right-0 top-[calc(100%+0.5rem)] z-40 w-64 overflow-hidden rounded-xl border border-black/10 bg-white/95 shadow-xl backdrop-blur dark:border-white/10 dark:bg-neutral-900/90">
          <nav className="px-2 py-2 text-sm">
            <a onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-white/10" href="#services">Services</a>
            <a onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-white/10" href="#process">Process</a>
            <a onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-white/10" href="#work">Work</a>
            <a onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-white/10" href="#contact">Contact</a>
            <a onClick={()=>setOpen(false)} className="mt-2 block rounded-lg border border-black/10 bg-black px-3 py-2 text-center font-medium text-white hover:opacity-90 dark:border-white/10" href="#contact">Start a Project</a>
          </nav>
        </div>
      )}
    </div>
  )
}
export default function Page() {
  return (
    <div className="min-h-screen">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <a href="#home" className="flex items-center gap-2">
            <Rocket className="h-6 w-6" />
            <span className="font-semibold">True Marketing</span>
          </a>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#services" className="hover:opacity-80">Services</a>
            <a href="#process" className="hover:opacity-80">Process</a>
            <a href="#work" className="hover:opacity-80">Work</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-full border border-black/10 bg-black px-4 py-2 text-sm font-medium text-white shadow hover:opacity-90 dark:border-white/10">
            Start a Project <ArrowRight className="h-4 w-4" />
          </a>
          <MobileMenu />
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
              <PlayCircle className="h-4 w-4" />
              Full‑service marketing, production & web
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Build a brand people <span className="underline decoration-4 underline-offset-4">choose</span>
            </h1>
            <p className="mt-4 max-w-xl text-neutral-700 dark:text-neutral-300">
              We design systems that turn attention into revenue—combining media buying, content production, and high‑performance web to grow your pipeline.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#services" className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-black px-5 py-3 text-sm font-medium text-white shadow hover:opacity-90 dark:border-white/10">
                Explore Services <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-5 py-3 text-sm font-medium shadow hover:bg-neutral-50 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/20">
                Get a Quote
              </a>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              <Stat value="5M+" label="Campaign views in 2024" />
              <Stat value="$1M+" label="Raised for charities via video" />
              <Stat value="7+ yrs" label="Creative & growth experience" />
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl border border-black/10 bg-gradient-to-br from-neutral-200 to-white shadow-xl dark:border-white/10 dark:from-neutral-800 dark:to-neutral-900" />
            <div className="absolute -bottom-6 -left-6 hidden w-40 rotate-6 rounded-2xl border border-black/10 bg-white p-4 text-xs shadow-md dark:border-white/10 dark:bg-white/5 md:block">
              <div className="font-semibold">Core Capabilities</div>
              <ul className="mt-2 space-y-1 text-neutral-700 dark:text-neutral-300">
                <li>Paid Media + CRO</li>
                <li>Video & Photo</li>
                <li>Next.js / Shopify</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* BRANDS */}
      <section id="brands" className="border-t border-black/10 py-16 dark:border-white/10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">Brands we’ve worked with</h2>
              <p className="mt-2 max-w-2xl text-neutral-700 dark:text-neutral-300">From national names to emerging leaders—here are a few logos from recent collaborations.</p>
            </div>
          </div>

          <div className="relative mt-8 overflow-hidden rounded-2xl border border-black/10 bg-white/60 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
            <div className="logo-fade-mask pointer-events-none absolute inset-0" />
            <div className="logo-track">
              {[
                'V Pizza','Daily’s','Image Skincare','Fox Sports','Mazda Racing',
                'Bedlam Live','Atlantic Coast Marine','Jacksonville Boat Sales','Florida Surety Bonds','Mayport Brew Co.'
              ].map((brand, i) => (
                <div key={i} className="flex h-16 min-w-[180px] items-center justify-center rounded-xl border border-black/10 bg-white px-6 shadow-sm dark:border-white/10 dark:bg-white/10">
                  <span className="text-sm font-semibold tracking-wide">{brand}</span>
                </div>
              ))}
              {[
                'V Pizza','Daily’s','Image Skincare','Fox Sports','Mazda Racing',
                'Bedlam Live','Atlantic Coast Marine','Jacksonville Boat Sales','Florida Surety Bonds','Mayport Brew Co.'
              ].map((brand, i) => (
                <div key={`dup-${i}`} className="flex h-16 min-w-[180px] items-center justify-center rounded-xl border border-black/10 bg-white px-6 shadow-sm dark:border-white/10 dark:bg-white/10">
                  <span className="text-sm font-semibold tracking-wide">{brand}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-neutral-500">Swap these placeholders with SVG logo assets for crisp rendering.</p>
        </div>
      </section>


      {/* SERVICES */}
      <section id="services" className="border-t border-black/10 py-16 dark:border-white/10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">What we do</h2>
              <p className="mt-2 max-w-2xl text-neutral-700 dark:text-neutral-300">End‑to‑end services across four pillars—so your messaging, media, and product experiences move in lockstep.</p>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm shadow hover:bg-neutral-50 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/20">
              Build your plan <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="space-y-12">
            {PILLARS.map((p) => (
              <PillarCard key={p.id} pillar={p} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="border-t border-black/10 py-16 dark:border-white/10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-3xl font-semibold md:text-4xl">How we work</h2>
          <p className="mt-2 max-w-2xl text-neutral-700 dark:text-neutral-300">Clarity first, then velocity. A tight, senior team that ships on time—and keeps the loop closed with analytics.</p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((s) => (
              <div key={s.step} className="rounded-2xl border border-black/10 bg-white/60 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                <div className="text-sm text-neutral-500">{s.step}</div>
                <div className="mt-1 text-lg font-semibold">{s.title}</div>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK (Placeholders) */}
      
      {/* TESTIMONIALS */}
      <section id="testimonials" className="border-t border-black/10 py-16 dark:border-white/10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold md:text-4xl">Client results & feedback</h2>
            <p className="mt-2 max-w-2xl text-neutral-700 dark:text-neutral-300">Proof, promise, plan—straight from the people we serve.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote: 'True Marketing rebuilt our paid acquisition and content engine. CAC dropped 28% while lead quality improved.',
                name: 'Marketing Director',
                company: 'Image Skincare'
              },
              {
                quote: 'They planned, shot, and shipped a hero video + 40 cutdowns in 10 days. Our campaign hit 2.1M views and lifted in‑store foot traffic.',
                name: 'VP, Brand',
                company: 'Daily’s'
              },
              {
                quote: 'Next.js site launch with GA4 + HubSpot automation gave us crystal‑clear attribution—finally.',
                name: 'COO',
                company: 'Florida Surety Bonds'
              }
            ].map((t, i) => (
              <div key={i} className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                <div className="text-neutral-700 dark:text-neutral-200">“{t.quote}”</div>
                <div className="mt-3 text-sm text-neutral-500">— {t.name}, {t.company}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* CONTACT */}
      <section id="contact" className="border-t border-black/10 py-16 dark:border-white/10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold md:text-4xl">Let’s build your growth engine</h2>
            <p className="mt-2 text-neutral-700 dark:text-neutral-300">Tell us about your goals, timeline, and what success looks like. We’ll reply with a tailored plan and options within 24 hours.</p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-5">
            <form className="md:col-span-3">
              <div className="grid gap-4">
                <input className="w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 shadow-sm outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/5 dark:focus:ring-white/20" placeholder="Full name" />
                <input className="w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 shadow-sm outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/5 dark:focus:ring-white/20" placeholder="Work email" />
                <input className="w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 shadow-sm outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/5 dark:focus:ring-white/20" placeholder="Company / Website" />
                <textarea rows={5} className="w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 shadow-sm outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/5 dark:focus:ring-white/20" placeholder="Project goals, budget range, timeline"></textarea>
                <button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-black px-5 py-3 text-sm font-medium text-white shadow hover:opacity-90 dark:border-white/10">Submit inquiry <ArrowRight className="h-4 w-4" /></button>
              </div>
            </form>

            <div className="space-y-4 md:col-span-2">
              <div className="rounded-2xl border border-black/10 bg-white/60 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                <div className="mb-2 text-sm font-semibold">Contact</div>
                <div className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4" /><a href="mailto:hello@truemarketing.com" className="underline-offset-2 hover:underline">hello@truemarketing.com</a></div>
                <div className="mt-2 flex items-center gap-2 text-sm"><Phone className="h-4 w-4" /><a href="tel:+19042406617" className="underline-offset-2 hover:underline">+1 (904) 240‑6617</a></div>
                <div className="mt-2 flex items-center gap-2 text-sm"><MapPin className="h-4 w-4" />Jacksonville, Florida</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/60 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                <div className="mb-2 text-sm font-semibold">Follow</div>
                <div className="flex items-center gap-4 text-sm">
                  <a className="inline-flex items-center gap-2 hover:opacity-80" href="#"><Instagram className="h-4 w-4" />Instagram</a>
                  <a className="inline-flex items-center gap-2 hover:opacity-80" href="#"><Linkedin className="h-4 w-4" />LinkedIn</a>
                  <a className="inline-flex items-center gap-2 hover:opacity-80" href="#"><Globe className="h-4 w-4" />Blog</a>
                </div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/60 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                <div className="text-sm font-semibold">Capabilities PDF</div>
                <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">Want a leave‑behind? Ask for our one‑pager with packages, timelines, and case studies.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/10 py-10 text-sm dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
          <div className="text-neutral-600 dark:text-neutral-400">© {new Date().getFullYear()} True Marketing. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#services" className="hover:opacity-80">Services</a>
            <a href="#process" className="hover:opacity-80">Process</a>
            <a href="#work" className="hover:opacity-80">Work</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
