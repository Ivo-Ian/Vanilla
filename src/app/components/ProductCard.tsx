import { Link } from 'react-router';
import { Plus } from 'lucide-react';
import { formatPrice, type Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { add } = useCart();

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block"
      aria-label={`${product.name} — ${formatPrice(product.price)}`}
    >
      <div className="relative overflow-hidden rounded-3xl bg-sand">
        <div className="aspect-[4/5]">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </div>
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cocoa backdrop-blur-sm">
            {product.badge}
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            add(product.slug);
          }}
          className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-cocoa text-ivory opacity-0 shadow-lg transition-all duration-400 hover:bg-truffle group-hover:translate-y-0 group-hover:opacity-100"
          aria-label={`Add ${product.name} to cart`}
        >
          <Plus size={18} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex items-start justify-between gap-4 px-1 pt-5">
        <div>
          <h3 className="font-serif text-lg leading-snug text-cocoa transition-colors duration-300 group-hover:text-truffle">
            {product.name}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-cocoa/45">{product.grade}</p>
        </div>
        <p className="pt-0.5 text-sm font-medium text-cocoa">{formatPrice(product.price)}</p>
      </div>
      <p className="mt-1 px-1 text-sm text-cocoa/55">{product.unit}</p>
    </Link>
  );
}
