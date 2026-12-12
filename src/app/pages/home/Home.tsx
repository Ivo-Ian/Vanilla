import { Link } from 'react-router';
import { ArrowRight, Award, Globe2, HandHeart, Leaf, ShieldCheck, Sprout } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ProductCard } from '../../components/ProductCard';
import { Reveal } from '../../components/Reveal';
import { products } from '../../data/products';
import { galleryImages } from '../../data/posts';
import heroPic from '../../../photos/heroPic.jpg';
import horizon2 from '../../../photos/horizon2.jpg';
import cult from '../../../photos/cult.jpg';
import packaging from '../../../photos/packaging.jpg';

const benefits = [
  {
    icon: HandHeart,
    title: 'Direct from Growers',
    text: 'We buy at the plantation gate, at prices the farmers set. No brokers, no dilution of value.',
  },
  {
    icon: Award,
    title: 'Hand-Graded Quality',
    text: 'Every pod is measured, weighed and graded by hand. Nothing ships below standard.',
  },
  {
    icon: Leaf,
    title: 'Slow Curing',
    text: 'Nine months of traditional sun-curing in wooden boxes. Patience is the recipe.',
  },
  {
    icon: Globe2,
    title: 'Tracked Worldwide',
    text: 'Carbon-conscious express shipping to 40+ countries, tracked from Antalaha to your door.',
  },
];

const testimonials = [
  {
    quote:
      'The most aromatic Madagascar beans I have worked with in fifteen years of pastry. The Noir Suprême is extraordinary.',
    author: 'Camille Reverdy',
    role: 'Executive Pastry Chef, Paris',
  },
  {
    quote:
      'From the wax seal to the scent of the first pod, everything signals care. Our customers notice the difference.',
    author: 'Marcus Chen',
    role: 'Founder, Fortune & Clover Ice Cream',
  },
  {
    quote:
      'Traceability I can verify, quality I can taste, and a relationship with growers I trust. Rare on every count.',
    author: 'Amara Diallo',
    role: 'Head Buyer, Maison Épices',
  },
];

export function Home() {
  const featured = [products[0], products[1], products[5]];

  return (
    <div className="bg-cream">
      {/* ─── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow animate-fade-up text-gold">Bourbon Vanilla · Madagascar</p>
            <h1 className="animate-fade-up animation-delay-150 mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-cocoa text-balance sm:text-6xl lg:text-[5.5rem]">
              The world&rsquo;s most <span className="italic text-truffle">aromatic</span> vanilla,
              cured by hand.
            </h1>
            <p className="animate-fade-up animation-delay-300 mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-cocoa/60">
              From the volcanic soil of the SAVA region, Vanilla Royale brings you beans of
              exceptional depth — pollinated by hand, cured for nine months, and shipped with
              quiet luxury.
            </p>
            <div className="animate-fade-up animation-delay-450 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/shop"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-cocoa px-9 text-sm font-medium tracking-wide text-ivory transition-all duration-300 hover:bg-truffle hover:shadow-xl"
              >
                Shop Now
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/about"
                className="inline-flex h-14 items-center rounded-full border border-cocoa/20 px-9 text-sm font-medium tracking-wide text-cocoa transition-all duration-300 hover:border-gold hover:bg-ivory"
              >
                Discover Our Vanilla
              </Link>
            </div>
          </div>

          <div className="animate-fade-up animation-delay-450 mt-16 lg:mt-24">
            <div className="relative mx-auto max-w-5xl">
              <div className="overflow-hidden rounded-[2.5rem] luxe-shadow-lg">
                <ImageWithFallback
                  src={heroPic}
                  alt="Cured Madagascar vanilla beans arranged by hand"
                  className="aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full border hairline bg-ivory/95 py-3 pl-4 pr-6 backdrop-blur-md luxe-shadow sm:flex">
                <Sprout size={18} className="text-olive" strokeWidth={1.5} />
                <p className="whitespace-nowrap text-xs tracking-wide text-cocoa/70">
                  Harvested · Cured · Packed at origin in Antalaha
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Marquee strip ───────────────────────────────── */}
      <section className="mt-24 border-y hairline bg-ivory/60 lg:mt-32">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[rgba(42,31,26,0.08)] px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {[
            ['9', 'months of curing'],
            ['200+', 'aromatic compounds'],
            ['40+', 'countries served'],
            ['100%', 'traceable origin'],
          ].map(([value, label]) => (
            <div key={label} className="px-4 py-10 text-center lg:py-14">
              <p className="font-serif text-3xl text-truffle lg:text-4xl">{value}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-cocoa/50">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Featured products ───────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-gold">The Collection</p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-cocoa text-balance lg:text-5xl">
                Featured <span className="italic text-truffle">essentials</span>
              </h2>
            </div>
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 text-sm font-medium text-cocoa"
            >
              View all products
              <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-12" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.12}>
              <ProductCard product={product} priority={i < 3} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── Benefits ────────────────────────────────────── */}
      <section className="border-y hairline bg-ivory/70">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-gold">Why Vanilla Royale</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-cocoa text-balance lg:text-5xl">
                Quiet luxury, from <span className="italic text-truffle">soil to seal</span>
              </h2>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.1}>
                <div className="group h-full rounded-3xl border hairline bg-cream p-8 transition-all duration-500 hover:-translate-y-1 hover:luxe-shadow">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-truffle transition-colors duration-500 group-hover:bg-gold group-hover:text-cocoa">
                    <b.icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-6 font-serif text-xl text-cocoa">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cocoa/60">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-gold">Kind Words</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-cocoa text-balance lg:text-5xl">
              Trusted by <span className="italic text-truffle">fine kitchens</span>
            </h2>
          </div>
        </Reveal>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.author} delay={i * 0.12}>
              <figure className="flex h-full flex-col rounded-3xl border hairline bg-ivory p-9 transition-all duration-500 hover:luxe-shadow">
                <div className="text-gold" aria-hidden>
                  ★★★★★
                </div>
                <blockquote className="mt-5 flex-grow font-serif text-lg leading-relaxed text-cocoa/85">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 border-t hairline pt-5">
                  <p className="text-sm font-medium text-cocoa">{t.author}</p>
                  <p className="mt-0.5 text-xs text-cocoa/50">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── Sustainability story ────────────────────────── */}
      <section className="bg-cocoa text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-36">
          <Reveal>
            <div className="grid grid-cols-2 gap-5">
              <div className="overflow-hidden rounded-3xl">
                <ImageWithFallback
                  src={cult}
                  alt="Vanilla vines growing under shade in the SAVA region"
                  className="aspect-[3/4] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-10 overflow-hidden rounded-3xl">
                <ImageWithFallback
                  src={horizon2}
                  alt="Landscape of northeast Madagascar"
                  className="aspect-[3/4] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow text-gold">Sustainability</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory text-balance lg:text-5xl">
              We answer to the <span className="italic text-gold">people who grow it</span>
            </h2>
            <p className="mt-7 text-base leading-relaxed text-cream/70">
              Vanilla farming is slow, precise, and deeply human. We partner directly with family
              plantations around Antalaha, pay harvest prices the growers set, and fund replanting
              of vanilla and shade trees with every kilo sold.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                ['Fair, grower-set pricing', 'No middlemen. Contracts signed at the farm gate.'],
                ['Reforestation commitment', 'A shade tree planted for every kilo of beans cured.'],
                ['Full traceability', 'Every tube names the plantation and curing family.'],
              ].map(([title, text]) => (
                <li key={title} className="flex gap-4">
                  <ShieldCheck size={20} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-medium text-ivory">{title}</p>
                    <p className="mt-1 text-sm text-cream/55">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-gold"
            >
              Read our full story
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ─── Gallery strip ───────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-gold">At Origin</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-cocoa text-balance lg:text-5xl">
              Life on the <span className="italic text-truffle">plantation</span>
            </h2>
          </div>
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
          {galleryImages.slice(0, 4).map((src, i) => (
            <Reveal key={src} delay={i * 0.08}>
              <div className="group overflow-hidden rounded-3xl">
                <ImageWithFallback
                  src={src}
                  alt={`Vanilla cultivation in Madagascar, image ${i + 1}`}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── Closing CTA ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-36">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem]">
            <ImageWithFallback
              src={packaging}
              alt="Vanilla Royale signature packaging"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-cocoa/70" />
            <div className="relative px-6 py-24 text-center sm:px-16 lg:py-32">
              <p className="eyebrow text-gold">The Royal Letter</p>
              <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight text-ivory text-balance lg:text-5xl">
                Join the house. Receive the <span className="italic text-gold">first harvest</span>{' '}
                first.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/70">
                Private releases, curing stories and harvest news — one considered letter a month.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  to="/shop"
                  className="inline-flex h-14 items-center rounded-full bg-gold px-10 text-sm font-medium text-cocoa transition-all duration-300 hover:bg-gold-soft hover:shadow-xl"
                >
                  Explore the Collection
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex h-14 items-center rounded-full border border-cream/30 px-10 text-sm font-medium text-ivory transition-all duration-300 hover:border-gold hover:text-gold"
                >
                  Contact the House
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
