import { Link } from 'react-router';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const shopLinks = [
  { to: '/shop', label: 'All Products' },
  { to: '/products/noir-supreme', label: 'Noir Suprême' },
  { to: '/products/gourmet-rouge', label: 'Gourmet Rouge' },
  { to: '/products/signature-collection', label: 'Signature Collection' },
];

const houseLinks = [
  { to: '/about', label: 'Our Story' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
  { to: '/cart', label: 'Cart' },
];

export function AppFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-cocoa text-cream/70">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <div className="mb-6">
              <span className="eyebrow block text-[10px] text-gold/80">Madagascar</span>
              <span className="font-serif text-2xl text-ivory">
                Vanilla <span className="italic text-gold">Royale</span>
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              Hand-cultivated Bourbon vanilla from the SAVA region — cured with patience, shipped
              with care, delivered worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://wa.me/261383334057"
                className="rounded-full border border-cream/15 p-2.5 transition-colors duration-300 hover:border-gold hover:text-gold"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
              </a>
              <a
                href="mailto:soloniaina@hrsmg.com"
                className="rounded-full border border-cream/15 p-2.5 transition-colors duration-300 hover:border-gold hover:text-gold"
                aria-label="Email"
              >
                <Mail size={16} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="rounded-full border border-cream/15 p-2.5 transition-colors duration-300 hover:border-gold hover:text-gold"
                aria-label="Instagram"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <nav aria-label="Shop">
            <h3 className="eyebrow mb-5 text-[10px] text-gold/80">Shop</h3>
            <ul className="space-y-3 text-sm">
              {shopLinks.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="transition-colors duration-300 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="The House">
            <h3 className="eyebrow mb-5 text-[10px] text-gold/80">The House</h3>
            <ul className="space-y-3 text-sm">
              {houseLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors duration-300 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow mb-5 text-[10px] text-gold/80">The Royal Letter</h3>
            <p className="mb-4 text-sm leading-relaxed text-cream/60">
              Harvest news, curing stories and private releases. One letter a month, never more.
            </p>
            {subscribed ? (
              <p className="text-sm italic text-gold">
                Welcome to the house — your first letter is on its way.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="flex overflow-hidden rounded-full border border-cream/15 focus-within:border-gold/60"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent px-5 py-3 text-sm text-ivory outline-none placeholder:text-cream/40"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-gold px-5 text-sm font-medium text-cocoa transition-colors duration-300 hover:bg-gold-soft"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Vanilla Royale. All rights reserved.</p>
          <p className="tracking-wide">Antalaha · SAVA · Madagascar</p>
        </div>
      </div>
    </footer>
  );
}
