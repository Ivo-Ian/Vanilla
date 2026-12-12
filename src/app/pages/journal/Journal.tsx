import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { Reveal } from '../../components/Reveal';
import { posts } from '../../data/posts';

export function Journal() {
  const [feature, ...rest] = posts;

  return (
    <div className="bg-cream">
      <section className="border-b hairline pb-14 pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="eyebrow animate-fade-up text-gold">The Journal</p>
          <h1 className="animate-fade-up animation-delay-150 mt-5 max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight text-cocoa lg:text-7xl">
            Notes from the <span className="italic text-truffle">curing house</span>
          </h1>
          <p className="animate-fade-up animation-delay-300 mt-6 max-w-xl text-base leading-relaxed text-cocoa/60">
            Craft, guides and stories from the SAVA region — written by the people who grow and
            cure the vanilla.
          </p>
        </div>
      </section>

      {/* ─── Feature article ─────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <Reveal>
          <Link to={`/journal/${feature.slug}`} className="group grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-[2rem] bg-sand">
              <ImageWithFallback
                src={feature.image}
                alt={feature.title}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                loading="eager"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="eyebrow text-gold">Latest · {feature.category}</p>
              <h2 className="mt-5 font-serif text-3xl leading-tight text-cocoa text-balance transition-colors duration-300 group-hover:text-truffle lg:text-5xl">
                {feature.title}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-cocoa/60">
                {feature.excerpt}
              </p>
              <p className="mt-7 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-cocoa/45">
                {feature.date}
                <span className="h-3 w-px bg-cocoa/20" />
                <span className="flex items-center gap-1.5">
                  <Clock size={12} /> {feature.readTime}
                </span>
              </p>
              <span className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-cocoa">
                Read the story
                <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-12" />
              </span>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* ─── Article grid ────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-36">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.1}>
              <Link to={`/journal/${post.slug}`} className="group block">
                <div className="overflow-hidden rounded-3xl bg-sand">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                </div>
                <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-gold">
                  {post.category}
                </p>
                <h3 className="mt-3 font-serif text-xl leading-snug text-cocoa transition-colors duration-300 group-hover:text-truffle">
                  {post.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-cocoa/55">
                  {post.excerpt}
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-cocoa/40">
                  {post.date} · {post.readTime}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

export function JournalPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);
  const others = posts.filter((p) => p.slug !== slug).slice(0, 2);

  if (!post) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
        <h1 className="font-serif text-4xl text-cocoa">This page was never written.</h1>
        <Link
          to="/journal"
          className="mt-8 inline-flex h-13 items-center gap-2 rounded-full bg-cocoa px-8 py-4 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-truffle"
        >
          Back to the Journal <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream">
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
        <Link
          to="/journal"
          className="animate-fade-up inline-flex items-center gap-2 text-sm text-cocoa/55 transition-colors hover:text-cocoa"
        >
          <ArrowLeft size={15} /> All stories
        </Link>

        <p className="animate-fade-up animation-delay-150 mt-10 text-[11px] uppercase tracking-[0.22em] text-gold">
          {post.category} · {post.date} · {post.readTime}
        </p>
        <h1 className="animate-fade-up animation-delay-150 mt-4 font-serif text-4xl leading-tight tracking-tight text-cocoa text-balance sm:text-5xl lg:text-6xl">
          {post.title}
        </h1>

        <div className="animate-fade-up animation-delay-300 mt-12 overflow-hidden rounded-[2rem] luxe-shadow">
          <ImageWithFallback
            src={post.image}
            alt={post.title}
            className="aspect-[16/10] w-full object-cover"
            loading="eager"
          />
        </div>

        <div className="animate-fade-up animation-delay-450 mt-12 space-y-7">
          {post.body.map((paragraph, i) => (
            <p
              key={i}
              className={`leading-relaxed text-cocoa/75 ${
                i === 0
                  ? 'font-serif text-xl text-cocoa/85 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-gold'
                  : 'text-base'
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 border-t hairline pt-10">
          <p className="text-sm text-cocoa/50">
            Written at the Vanilla Royale curing house, Antalaha — Madagascar.
          </p>
        </div>
      </article>

      {/* More stories */}
      <section className="border-t hairline bg-ivory/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <Reveal>
            <h2 className="font-serif text-3xl text-cocoa lg:text-4xl">
              Continue <span className="italic text-truffle">reading</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {others.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <Link to={`/journal/${p.slug}`} className="group block">
                  <div className="overflow-hidden rounded-3xl bg-sand">
                    <ImageWithFallback
                      src={p.image}
                      alt={p.title}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-gold">{p.category}</p>
                  <h3 className="mt-2 font-serif text-xl text-cocoa transition-colors duration-300 group-hover:text-truffle">
                    {p.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
