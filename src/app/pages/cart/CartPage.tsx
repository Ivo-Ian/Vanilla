import { Link } from 'react-router';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { Reveal } from '../../components/Reveal';
import { formatPrice, getProduct } from '../../data/products';
import { useCart } from '../../context/CartContext';

const FREE_SHIPPING_THRESHOLD = 75;

export function CartPage() {
  const { lines, subtotal, shipping, total, setQty, remove, count } = useCart();

  if (count === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 text-truffle">
          <ShoppingBag size={30} strokeWidth={1.2} />
        </div>
        <h1 className="mt-8 font-serif text-4xl text-cocoa lg:text-5xl">
          Your cart awaits its <span className="italic text-truffle">first pod</span>
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-cocoa/60">
          Nothing here yet. The harvest, however, is plentiful.
        </p>
        <Link
          to="/shop"
          className="group mt-10 inline-flex h-14 items-center gap-3 rounded-full bg-cocoa px-10 text-sm font-medium text-ivory transition-all duration-300 hover:bg-truffle"
        >
          Explore the Collection
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    );
  }

  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        <p className="eyebrow animate-fade-up text-gold">Your Selection</p>
        <h1 className="animate-fade-up animation-delay-150 mt-4 font-serif text-5xl leading-tight tracking-tight text-cocoa lg:text-6xl">
          Cart <span className="italic text-truffle">({count})</span>
        </h1>

        {/* Free shipping progress */}
        <Reveal>
          <div className="mt-10 rounded-3xl border hairline bg-ivory p-6">
            {shipping === 0 ? (
              <p className="text-sm text-cocoa/70">
                <span className="font-medium text-olive">Complimentary shipping</span> — your order
                travels free, worldwide.
              </p>
            ) : (
              <p className="text-sm text-cocoa/70">
                {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} away from{' '}
                <span className="font-medium text-cocoa">complimentary shipping</span>.
              </p>
            )}
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-sand">
              <div
                className="h-full rounded-full bg-gold transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          {/* ─── Lines ─────────────────────────────────── */}
          <Reveal>
            <ul className="divide-y divide-[rgba(42,31,26,0.1)] border-y hairline">
              {lines.map((line) => {
                const product = getProduct(line.slug);
                if (!product) return null;
                return (
                  <li key={line.slug} className="flex gap-5 py-7 sm:gap-8">
                    <Link
                      to={`/products/${product.slug}`}
                      className="shrink-0 overflow-hidden rounded-2xl bg-sand"
                    >
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="h-28 w-24 object-cover transition-transform duration-500 hover:scale-105 sm:h-32 sm:w-28"
                        loading="lazy"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between py-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            to={`/products/${product.slug}`}
                            className="font-serif text-lg text-cocoa transition-colors hover:text-truffle"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-cocoa/45">
                            {product.unit}
                          </p>
                        </div>
                        <p className="text-sm font-medium text-cocoa">
                          {formatPrice(product.price * line.qty)}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex h-10 items-center rounded-full border hairline bg-ivory">
                          <button
                            onClick={() => setQty(line.slug, line.qty - 1)}
                            className="flex h-full w-9 items-center justify-center rounded-l-full text-cocoa/60 transition-colors hover:text-cocoa"
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-8 text-center text-sm text-cocoa">{line.qty}</span>
                          <button
                            onClick={() => setQty(line.slug, line.qty + 1)}
                            className="flex h-full w-9 items-center justify-center rounded-r-full text-cocoa/60 transition-colors hover:text-cocoa"
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button
                          onClick={() => remove(line.slug)}
                          className="group flex items-center gap-2 text-xs text-cocoa/45 transition-colors hover:text-destructive"
                          aria-label={`Remove ${product.name} from cart`}
                        >
                          <Trash2 size={14} className="transition-transform duration-300 group-hover:scale-110" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link
              to="/shop"
              className="mt-8 inline-block text-sm text-cocoa/55 underline-offset-4 transition-colors hover:text-cocoa hover:underline"
            >
              ← Continue browsing
            </Link>
          </Reveal>

          {/* ─── Summary ───────────────────────────────── */}
          <Reveal delay={0.12}>
            <div className="h-fit rounded-[2rem] border hairline bg-ivory p-8 lg:sticky lg:top-32">
              <h2 className="font-serif text-2xl text-cocoa">Summary</h2>
              <dl className="mt-7 space-y-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-cocoa/55">Subtotal</dt>
                  <dd className="text-cocoa">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-cocoa/55">Shipping</dt>
                  <dd className={shipping === 0 ? 'text-olive' : 'text-cocoa'}>
                    {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t hairline pt-4 text-base font-medium">
                  <dt className="text-cocoa">Total</dt>
                  <dd className="font-serif text-2xl text-cocoa">{formatPrice(total)}</dd>
                </div>
              </dl>
              <p className="mt-2 text-xs text-cocoa/40">Duties and taxes calculated at checkout.</p>
              <Link
                to="/checkout"
                className="group mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-full bg-cocoa text-sm font-medium tracking-wide text-ivory transition-all duration-300 hover:bg-truffle hover:shadow-xl"
              >
                Proceed to Checkout
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <p className="mt-5 text-center text-xs text-cocoa/40">
                Secure payment · Tracked express delivery
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
