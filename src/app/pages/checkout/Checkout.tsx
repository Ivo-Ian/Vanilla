import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowLeft, Check, CreditCard, Lock } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { Reveal } from '../../components/Reveal';
import { formatPrice, getProduct } from '../../data/products';
import { useCart } from '../../context/CartContext';

export function Checkout() {
  const { lines, subtotal, shipping, total, clear, count } = useCart();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);

  if (count === 0 && !placed) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
        <h1 className="font-serif text-4xl text-cocoa">Your cart is empty.</h1>
        <Link
          to="/shop"
          className="mt-8 inline-flex h-14 items-center rounded-full bg-cocoa px-10 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-truffle"
        >
          Explore the Collection
        </Link>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-2xl border hairline bg-ivory px-5 py-3.5 text-sm text-cocoa outline-none transition-all duration-300 placeholder:text-cocoa/35 focus:border-gold';

  if (placed) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-24 text-center">
        <Reveal>
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-olive/15 text-olive">
            <Check size={34} strokeWidth={1.5} />
          </div>
          <p className="eyebrow mt-8 text-gold">Order Confirmed</p>
          <h1 className="mt-4 font-serif text-4xl text-cocoa lg:text-6xl">
            Merci — and <span className="italic text-truffle">misaotra</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-cocoa/60">
            Your order has been received. A confirmation letter with tracking details will reach
            your inbox shortly, and your vanilla will leave Antalaha within two business days.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/shop"
              className="inline-flex h-13 items-center rounded-full bg-cocoa px-9 py-4 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-truffle"
            >
              Continue Shopping
            </Link>
            <Link
              to="/journal"
              className="inline-flex h-13 items-center rounded-full border border-cocoa/20 px-9 py-4 text-sm font-medium text-cocoa transition-all duration-300 hover:border-gold"
            >
              Read the Journal
            </Link>
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        <Link
          to="/cart"
          className="animate-fade-up inline-flex items-center gap-2 text-sm text-cocoa/55 transition-colors hover:text-cocoa"
        >
          <ArrowLeft size={15} /> Back to cart
        </Link>
        <h1 className="animate-fade-up animation-delay-150 mt-5 font-serif text-5xl leading-tight tracking-tight text-cocoa lg:text-6xl">
          Checkout
        </h1>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          {/* ─── Form ──────────────────────────────────── */}
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPlaced(true);
                clear();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <fieldset>
                <legend className="eyebrow text-gold">Contact</legend>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <input required placeholder="Full name" aria-label="Full name" className={inputClass} />
                  <input required type="email" placeholder="Email address" aria-label="Email address" className={inputClass} />
                </div>
              </fieldset>

              <fieldset className="mt-12">
                <legend className="eyebrow text-gold">Shipping</legend>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <input required placeholder="Street address" aria-label="Street address" className={`${inputClass} sm:col-span-2`} />
                  <input required placeholder="City" aria-label="City" className={inputClass} />
                  <input required placeholder="Postal code" aria-label="Postal code" className={inputClass} />
                  <input required placeholder="Country" aria-label="Country" className={`${inputClass} sm:col-span-2`} />
                </div>
              </fieldset>

              <fieldset className="mt-12">
                <legend className="eyebrow text-gold">Payment</legend>
                <div className="mt-6 rounded-3xl border hairline bg-ivory p-7">
                  <div className="flex items-center gap-3 pb-6">
                    <CreditCard size={18} className="text-truffle" strokeWidth={1.5} />
                    <p className="text-sm font-medium text-cocoa">Card payment</p>
                    <span className="ml-auto flex items-center gap-1.5 text-[11px] text-cocoa/45">
                      <Lock size={12} /> Encrypted
                    </span>
                  </div>
                  <div className="grid gap-5">
                    <input
                      required
                      inputMode="numeric"
                      placeholder="Card number"
                      aria-label="Card number"
                      className={inputClass}
                    />
                    <div className="grid grid-cols-2 gap-5">
                      <input required placeholder="MM / YY" aria-label="Expiry date" className={inputClass} />
                      <input required inputMode="numeric" placeholder="CVC" aria-label="CVC" className={inputClass} />
                    </div>
                    <input required placeholder="Name on card" aria-label="Name on card" className={inputClass} />
                  </div>
                </div>
              </fieldset>

              <button
                type="submit"
                className="mt-10 flex h-14 w-full items-center justify-center rounded-full bg-cocoa text-sm font-medium tracking-wide text-ivory transition-all duration-300 hover:bg-truffle hover:shadow-xl"
              >
                Confirm Order — {formatPrice(total)}
              </button>
              <p className="mt-4 text-center text-xs text-cocoa/40">
                Demo checkout — no payment is processed and no data is stored.
              </p>
            </form>
          </Reveal>

          {/* ─── Summary ───────────────────────────────── */}
          <Reveal delay={0.12}>
            <div className="h-fit rounded-[2rem] border hairline bg-ivory p-8 lg:sticky lg:top-32">
              <h2 className="font-serif text-2xl text-cocoa">Your Order</h2>
              <ul className="mt-7 space-y-5">
                {lines.map((line) => {
                  const product = getProduct(line.slug);
                  if (!product) return null;
                  return (
                    <li key={line.slug} className="flex items-center gap-4">
                      <div className="relative shrink-0 overflow-hidden rounded-xl bg-sand">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="h-16 w-14 object-cover"
                          loading="lazy"
                        />
                        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-cocoa px-1 text-[10px] font-medium text-ivory">
                          {line.qty}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-cocoa">{product.name}</p>
                        <p className="mt-0.5 text-xs text-cocoa/45">{product.unit}</p>
                      </div>
                      <p className="text-sm text-cocoa">{formatPrice(product.price * line.qty)}</p>
                    </li>
                  );
                })}
              </ul>
              <dl className="mt-8 space-y-4 border-t hairline pt-6 text-sm">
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
              <div className="mt-8 rounded-2xl bg-cream p-5">
                <p className="text-xs leading-relaxed text-cocoa/55">
                  Orders leave Antalaha within two business days with tracked express shipping and
                  full export documentation. Duties, where applicable, are collected on delivery.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="mt-6 w-full text-center text-xs text-cocoa/45 underline-offset-4 transition-colors hover:text-cocoa hover:underline"
              >
                Edit your cart
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
