import { Link } from 'react-router';
import { ArrowRight, Award, HandHeart, Leaf, MapPin } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { Reveal } from '../../components/Reveal';
import { galleryImages } from '../../data/posts';
import horizon from '../../../photos/horizon.jpg';
import horizon2 from '../../../photos/horizon2.jpg';
import cult from '../../../photos/cult.jpg';
import certificat from '../../../photos/certificat.png';
import sorting from '../../../photos/vanilla-sorting.jpeg';

const values = [
  {
    icon: HandHeart,
    title: 'Growers First',
    text: 'Fair, grower-set pricing and multi-season commitments with the families who cultivate our vines.',
  },
  {
    icon: Leaf,
    title: 'Patience Over Speed',
    text: 'Nine months of curing, unhurried. Aroma is built slowly, and shortcuts always show.',
  },
  {
    icon: Award,
    title: 'Uncompromising Grading',
    text: 'Every pod measured, weighed and graded by hand. If it would not enter our own kitchen, it does not ship.',
  },
];

const timeline = [
  {
    year: 'The Region',
    title: 'Roots in the SAVA',
    text: 'Northeast Madagascar — where rainforest ridges meet volcanic soil, and vanilla has been cured by families for over a century.',
  },
  {
    year: 'The Choice',
    title: 'A Direct House',
    text: 'We chose to build a house without brokers: growers set their price, we sign at the farm gate, and the value stays in the valley.',
  },
  {
    year: 'The Craft',
    title: 'Cured, Never Rushed',
    text: 'Traditional blanching, sweating and sun-curing, followed by months of rest in wooden boxes. Over 200 aromatic compounds develop in the dark.',
  },
  {
    year: 'Today',
    title: 'Vanilla Royale',
    text: 'From Antalaha to forty countries — one standard, one origin, and a tube that names the family behind every pod.',
  },
];

export function About() {
  return (
    <div className="bg-cream">
      {/* ─── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 lg:pt-44">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow animate-fade-up text-gold">The House of Vanilla Royale</p>
            <h1 className="animate-fade-up animation-delay-150 mt-6 font-serif text-5xl leading-[1.06] tracking-tight text-cocoa text-balance lg:text-7xl">
              Born in Madagascar. <span className="italic text-truffle">Raised by patience.</span>
            </h1>
            <p className="animate-fade-up animation-delay-300 mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-cocoa/60">
              We are a vanilla house from the SAVA region — growers, curers and graders who believe
              the world&rsquo;s finest spice deserves a story told properly.
            </p>
          </div>
          <div className="animate-fade-up animation-delay-450 mx-auto mt-16 max-w-5xl lg:mt-20">
            <div className="overflow-hidden rounded-[2.5rem] luxe-shadow-lg">
              <ImageWithFallback
                src={horizon}
                alt="The SAVA coastline of northeast Madagascar"
                className="aspect-[16/9] w-full object-cover"
                loading="eager"
              />
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs tracking-wide text-cocoa/45">
              <MapPin size={13} /> Antalaha · SAVA Region · Madagascar
            </p>
          </div>
        </div>
      </section>

      {/* ─── Brand story ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] luxe-shadow">
                <ImageWithFallback
                  src={cult}
                  alt="Hand-pollinating vanilla orchids under shade"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 w-1/2 overflow-hidden rounded-[1.5rem] border-4 border-cream luxe-shadow lg:-right-10">
                <ImageWithFallback
                  src={sorting}
                  alt="Hand-sorting cured vanilla pods"
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow text-gold">Our Story</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-cocoa text-balance lg:text-5xl">
              A simple mission, <span className="italic text-truffle">kept for years</span>
            </h2>
            <p className="mt-7 text-base leading-relaxed text-cocoa/65">
              Vanilla Royale began with the growers themselves — families in the SAVA who have
              pollinated orchids by dawn light for generations. Their frustration was always the
              same: a spice of extraordinary value, traded through chains that left them with
              almost none of it.
            </p>
            <p className="mt-5 text-base leading-relaxed text-cocoa/65">
              So we became the chain — buying at the farm gate, curing under our own roofs, grading
              by hand, and carrying the pods straight to the world&rsquo;s finest kitchens. Every
              tube we sell names the plantation it came from. That is not marketing; it is a
              promise we can be held to.
            </p>
            <Link
              to="/shop"
              className="group mt-9 inline-flex h-13 items-center gap-3 rounded-full bg-cocoa px-8 py-4 text-sm font-medium text-ivory transition-all duration-300 hover:bg-truffle"
            >
              Taste the difference
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ─── Madagascar section ──────────────────────────── */}
      <section className="bg-cocoa text-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <p className="eyebrow text-gold">The Terroir</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory text-balance lg:text-5xl">
                Madagascar — where vanilla is <span className="italic text-gold">at home</span>
              </h2>
              <p className="mt-7 text-base leading-relaxed text-cream/70">
                The SAVA — Sambava, Antalaha, Vohémar, Andapa — is a narrow band of northeast
                Madagascar that produces most of the world&rsquo;s finest Bourbon vanilla. Volcanic
                soil, generous rain and the knowledge of a hundred harvest seasons combine into a
                bean the rest of the world keeps trying, and failing, to reproduce.
              </p>
              <p className="mt-5 text-base leading-relaxed text-cream/70">
                Our vanilla is <em>Bourbon</em> not for a spirit but for the old name of
                Réunion Island — the historic birthplace of hand-pollination. The technique
                travelled to Madagascar, found its perfect soil, and stayed.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-cream/10 pt-8">
                {[
                  ['80%', 'of world vanilla grown here'],
                  ['9 mo', 'from flower to cured pod'],
                  ['1', 'flowering morning, pollinated by hand'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <p className="font-serif text-3xl text-gold">{v}</p>
                    <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-cream/50">{l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-5">
                <div className="overflow-hidden rounded-3xl">
                  <ImageWithFallback
                    src={horizon2}
                    alt="Hills of the SAVA region"
                    className="aspect-[3/4] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-10 overflow-hidden rounded-3xl">
                  <ImageWithFallback
                    src={galleryImages[3]}
                    alt="Vanilla vines at the plantation"
                    className="aspect-[3/4] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Timeline ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-gold">The Journey</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-cocoa text-balance lg:text-5xl">
              From one morning of <span className="italic text-truffle">blossoms</span>
            </h2>
          </div>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {timeline.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <div className="relative h-full border-t-2 border-gold/40 pt-8">
                <p className="eyebrow text-[10px] text-gold">{step.year}</p>
                <h3 className="mt-3 font-serif text-xl text-cocoa">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cocoa/60">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── Values ──────────────────────────────────────── */}
      <section className="border-y hairline bg-ivory/70">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="group">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-truffle transition-colors duration-500 group-hover:bg-gold group-hover:text-cocoa">
                    <v.icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-cocoa">{v.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-cocoa/60">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-16 flex flex-col items-center gap-6 rounded-3xl border hairline bg-cream p-8 text-center sm:flex-row sm:text-left">
              <ImageWithFallback
                src={certificat}
                alt="Vanilla Royale quality certificate"
                className="h-20 w-28 rounded-xl object-cover object-top"
                loading="lazy"
              />
              <p className="text-sm leading-relaxed text-cocoa/65">
                Every batch leaves Antalaha with a certificate of analysis — moisture, vanillin and
                appearance verified at export. Documentation travels with your order, always.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-36">
        <Reveal>
          <p className="eyebrow text-gold">Experience It</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-cocoa text-balance lg:text-6xl">
            The finest vanilla begins where the <span className="italic text-truffle">rainforest ends</span>
          </h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/shop"
              className="inline-flex h-14 items-center rounded-full bg-cocoa px-10 text-sm font-medium text-ivory transition-all duration-300 hover:bg-truffle hover:shadow-xl"
            >
              Shop the Collection
            </Link>
            <Link
              to="/journal"
              className="inline-flex h-14 items-center rounded-full border border-cocoa/20 px-10 text-sm font-medium text-cocoa transition-all duration-300 hover:border-gold hover:bg-ivory"
            >
              Read the Journal
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
