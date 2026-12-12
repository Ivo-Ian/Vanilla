import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Reveal } from '../../components/Reveal';
import { useContactForm } from './hooks/useContactForm';

const productOptions = [
  'Noir Suprême (Grade A Black)',
  'Gourmet Rouge (Grade A Red)',
  'Extraction Grade (Grade B)',
  'Pure Vanilla Powder',
  'Vanilla Caviar',
  'The Signature Collection',
  'Wholesale / Professional inquiry',
];

export function Contact() {
  const { formData, isSubmitted, handleChange, handleSubmit } = useContactForm();

  const inputClass =
    'w-full rounded-2xl border hairline bg-ivory px-5 py-3.5 text-sm text-cocoa outline-none transition-all duration-300 placeholder:text-cocoa/35 focus:border-gold';

  return (
    <div className="bg-cream">
      {/* ─── Header ──────────────────────────────────────── */}
      <section className="border-b hairline pb-16 pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="eyebrow animate-fade-up text-gold">Contact</p>
          <h1 className="animate-fade-up animation-delay-150 mt-5 max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight text-cocoa lg:text-7xl">
            Write to <span className="italic text-truffle">the house</span>
          </h1>
          <p className="animate-fade-up animation-delay-300 mt-6 max-w-xl text-base leading-relaxed text-cocoa/60">
            Private clients, pastry chefs and wholesale partners — every letter reaches Antalaha
            and is answered within one business day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          {/* ─── Info ──────────────────────────────────── */}
          <Reveal>
            <div className="space-y-10">
              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-truffle">
                  <Mail size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-cocoa">Email</h2>
                  <a
                    href="mailto:soloniaina@hrsmg.com"
                    className="mt-1 block text-sm text-cocoa/60 transition-colors hover:text-truffle"
                  >
                    soloniaina@hrsmg.com
                  </a>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-truffle">
                  <MessageCircle size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-cocoa">WhatsApp</h2>
                  <a
                    href="https://wa.me/261383334057"
                    className="mt-1 block text-sm text-cocoa/60 transition-colors hover:text-truffle"
                  >
                    +261 38 33 340 57
                  </a>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-truffle">
                  <MapPin size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-cocoa">The House</h2>
                  <p className="mt-1 text-sm leading-relaxed text-cocoa/60">
                    Antalaha, SAVA Region
                    <br />
                    Madagascar
                  </p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-truffle">
                  <Clock size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-cocoa">Hours</h2>
                  <p className="mt-1 text-sm leading-relaxed text-cocoa/60">
                    Monday – Saturday
                    <br />
                    8:00 – 17:00 (EAT, UTC+3)
                  </p>
                </div>
              </div>
              <div className="rounded-3xl border hairline bg-ivory p-7">
                <p className="text-sm leading-relaxed text-cocoa/65">
                  <span className="font-medium text-cocoa">Wholesale?</span> Tell us your volumes
                  and destination — we will send current harvest availability, grade sheets and
                  export pricing within a day.
                </p>
              </div>
            </div>
          </Reveal>

          {/* ─── Form ──────────────────────────────────── */}
          <Reveal delay={0.12}>
            {isSubmitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border hairline bg-ivory px-8 py-20 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-olive/15 text-olive">
                  <Mail size={26} strokeWidth={1.5} />
                </div>
                <h2 className="mt-7 font-serif text-3xl text-cocoa">Your letter is on its way.</h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-cocoa/60">
                  Your email client should have opened with your message. If not, write to us
                  directly at soloniaina@hrsmg.com — we reply within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-[2rem] border hairline bg-ivory p-8 sm:p-12">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.18em] text-cocoa/50">
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.18em] text-cocoa/50">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-2 block text-xs uppercase tracking-[0.18em] text-cocoa/50">
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Optional"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="country" className="mb-2 block text-xs uppercase tracking-[0.18em] text-cocoa/50">
                      Country
                    </label>
                    <input
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="Where should we ship?"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="product" className="mb-2 block text-xs uppercase tracking-[0.18em] text-cocoa/50">
                      Product of interest
                    </label>
                    <select
                      id="product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer appearance-none`}
                    >
                      <option value="">Select a product…</option>
                      {productOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quantity" className="mb-2 block text-xs uppercase tracking-[0.18em] text-cocoa/50">
                      Quantity
                    </label>
                    <input
                      id="quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="e.g. 5 kg / month"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.18em] text-cocoa/50">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your needs, your preferred delivery schedule, or any question at all…"
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="mt-8 inline-flex h-14 w-full items-center justify-center rounded-full bg-cocoa text-sm font-medium tracking-wide text-ivory transition-all duration-300 hover:bg-truffle hover:shadow-xl sm:w-auto sm:px-12"
                >
                  Send the Letter
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
