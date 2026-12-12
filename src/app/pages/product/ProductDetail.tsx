import { Link, useParams } from 'react-router';
import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ProductCard } from '../../components/ProductCard';
import { Reveal } from '../../components/Reveal';
import { formatPrice, getProduct, relatedProducts } from '../../data/products';
import { useCart } from '../../context/CartContext';

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProduct(slug) : undefined;
  const { add } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQtyLocal] = useState(1);
  const [added, setAdded] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>('origin');

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
        <p className="eyebrow text-gold">404</p>
        <h1 className="mt-4 font-serif text-4xl text-cocoa">This pod has left the vault.</h1>
        <Link
          to="/shop"
          className="mt-8 inline-flex h-13 items-center gap-2 rounded-full bg-cocoa px-8 py-4 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-truffle"
        >
          Back to the collection <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  const related = relatedProducts(product);

  const handleAdd = () => {
    add(product.slug, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const sections = [
    {
      id: 'origin',
      title: 'Origin',
      content: (
        <div>
          <p className="text-sm leading-relaxed text-cocoa/70">{product.story}</p>
          <p className="mt-4 text-sm text-cocoa/50">Grown and cured in {product.origin}.</p>
        </div>
      ),
    },
    {
      id: 'grade',
      title: 'Quality Grade',
      content: (
        <div>
          <p className="text-sm font-medium text-cocoa">{product.grade}</p>
          <dl className="mt-4 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between gap-6 border-b hairline pb-2">
                <dt className="text-xs uppercase tracking-[0.18em] text-cocoa/45">{s.label}</dt>
                <dd className="text-right text-sm text-cocoa">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ),
    },
    {
      id: 'certifications',
      title: 'Quality & Certifications',
      content: (
        <ul className="space-y-3">
          {[
            'Certificate of analysis issued for every batch',
            'Vanillin content and moisture verified at export',
            'Full traceability: plantation and curing family named',
            'Phytosanitary documentation included with shipment',
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-cocoa/70">
              <Check size={16} className="mt-0.5 shrink-0 text-olive" strokeWidth={1.8} />
              {item}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        {/* Breadcrumb */}
        <nav className="animate-fade-up flex items-center gap-2 text-xs text-cocoa/45" aria-label="Breadcrumb">
          <Link to="/" className="transition-colors hover:text-cocoa">Home</Link>
          <span>/</span>
          <Link to="/shop" className="transition-colors hover:text-cocoa">Shop</Link>
          <span>/</span>
          <span className="text-cocoa/70">{product.name}</span>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ─── Gallery ─────────────────────────────────── */}
          <div className="animate-fade-up">
            <div className="overflow-hidden rounded-[2rem] bg-sand luxe-shadow">
              <ImageWithFallback
                key={activeImage}
                src={product.gallery[activeImage]}
                alt={`${product.name} — image ${activeImage + 1}`}
                className="aspect-square w-full object-cover"
                loading="eager"
              />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-4">
              {product.gallery.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => setActiveImage(i)}
                  className={`overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                    i === activeImage
                      ? 'border-gold opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <ImageWithFallback
                    src={src}
                    alt=""
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ─── Info panel ──────────────────────────────── */}
          <div className="animate-fade-up animation-delay-150 lg:pt-4">
            <p className="eyebrow text-gold">{product.grade}</p>
            <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-cocoa lg:text-6xl">
              {product.name}
            </h1>
            <p className="mt-4 font-serif text-lg italic text-truffle">{product.tagline}</p>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-gold" aria-label={`Rated ${product.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < Math.round(product.rating) ? 'fill-gold' : 'fill-none opacity-30'}
                  />
                ))}
              </div>
              <span className="text-sm text-cocoa/55">
                {product.rating.toFixed(1)} · {product.reviewCount} reviews
              </span>
            </div>

            <div className="mt-8 flex items-baseline gap-3">
              <p className="font-serif text-4xl text-cocoa">{formatPrice(product.price)}</p>
              <p className="text-sm text-cocoa/50">{product.unit}</p>
            </div>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-cocoa/65">
              {product.description}
            </p>

            {/* Quantity + add to cart */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <div className="inline-flex h-14 items-center rounded-full border hairline bg-ivory">
                <button
                  onClick={() => setQtyLocal(Math.max(1, qty - 1))}
                  className="flex h-full w-12 items-center justify-center rounded-l-full text-cocoa/60 transition-colors hover:text-cocoa"
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span className="w-10 text-center text-sm font-medium text-cocoa" aria-live="polite">
                  {qty}
                </span>
                <button
                  onClick={() => setQtyLocal(Math.min(99, qty + 1))}
                  className="flex h-full w-12 items-center justify-center rounded-r-full text-cocoa/60 transition-colors hover:text-cocoa"
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className={`group inline-flex h-14 flex-1 items-center justify-center gap-3 rounded-full px-8 text-sm font-medium tracking-wide transition-all duration-300 ${
                  added
                    ? 'bg-olive text-ivory'
                    : 'bg-cocoa text-ivory hover:bg-truffle hover:shadow-xl'
                }`}
              >
                {added ? (
                  <>
                    <Check size={17} /> Added to cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={17} strokeWidth={1.5} />
                    Add to Cart — {formatPrice(product.price * qty)}
                  </>
                )}
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t hairline pt-6 text-sm text-cocoa/60">
              <p className="flex items-center gap-2.5">
                <Truck size={16} className="text-truffle" strokeWidth={1.5} />
                Free shipping over $75
              </p>
              <p className="flex items-center gap-2.5">
                <ShieldCheck size={16} className="text-truffle" strokeWidth={1.5} />
                Quality-guaranteed batch
              </p>
            </div>

            {/* Accordion sections */}
            <div className="mt-10 divide-y divide-[rgba(42,31,26,0.1)] border-y hairline">
              {sections.map((section) => {
                const open = openSection === section.id;
                return (
                  <div key={section.id}>
                    <button
                      onClick={() => setOpenSection(open ? null : section.id)}
                      className="flex w-full items-center justify-between py-5 text-left"
                      aria-expanded={open}
                    >
                      <span className="text-sm font-medium uppercase tracking-[0.18em] text-cocoa">
                        {section.title}
                      </span>
                      <ChevronDown
                        size={17}
                        className={`text-cocoa/50 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-400 ease-out ${
                        open ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        {section.content}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ─── Reviews ───────────────────────────────────── */}
        <section className="mt-28 lg:mt-36">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-gold">Reviews</p>
                <h2 className="mt-4 font-serif text-4xl text-cocoa lg:text-5xl">
                  What connoisseurs <span className="italic text-truffle">say</span>
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-serif text-3xl text-cocoa">{product.rating.toFixed(1)}</span>
                <span className="text-sm text-cocoa/50">out of 5 · {product.reviewCount} reviews</span>
              </div>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {product.reviews.map((review, i) => (
              <Reveal key={review.author} delay={i * 0.1}>
                <figure className="h-full rounded-3xl border hairline bg-ivory p-8">
                  <div className="flex items-center gap-0.5 text-gold">
                    {Array.from({ length: review.rating }).map((_, s) => (
                      <Star key={s} size={13} className="fill-gold" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-cocoa/75">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 text-xs text-cocoa/50">
                    <span className="font-medium text-cocoa/75">{review.author}</span> · {review.location} · {review.date}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─── Related ───────────────────────────────────── */}
        <section className="mt-28 lg:mt-36">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-gold">Continue the Tasting</p>
                <h2 className="mt-4 font-serif text-4xl text-cocoa lg:text-5xl">
                  You may also <span className="italic text-truffle">savour</span>
                </h2>
              </div>
              <Link
                to="/shop"
                className="group hidden items-center gap-2 text-sm font-medium text-cocoa sm:inline-flex"
              >
                View all
                <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-12" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
