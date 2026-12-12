import { createBrowserRouter } from 'react-router';
import { Link } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/home/Home';
import { Shop } from './pages/shop/Shop';
import { ProductDetail } from './pages/product/ProductDetail';
import { About } from './pages/about/About';
import { Contact } from './pages/contact/Contact';
import { CartPage } from './pages/cart/CartPage';
import { Checkout } from './pages/checkout/Checkout';
import { Journal, JournalPost } from './pages/journal/Journal';

function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="eyebrow text-gold">404</p>
      <h1 className="mt-4 font-serif text-4xl text-cocoa lg:text-6xl">
        This page has <span className="italic text-truffle">left the vault</span>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-cocoa/60">
        The link you followed leads nowhere. The collection, however, is right where it should be.
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex h-14 items-center rounded-full bg-cocoa px-10 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-truffle"
      >
        Return Home
      </Link>
    </div>
  );
}

const withLayout = (element: React.ReactNode, meta?: { title?: string; description?: string }) => (
  <Layout title={meta?.title} description={meta?.description}>
    {element}
  </Layout>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: withLayout(<Home />, {
      title: 'Vanilla Royale — Premium Madagascar Vanilla',
      description:
        'Hand-cultivated Bourbon vanilla from the SAVA region of Madagascar. Beans, powder and collections, cured for nine months and shipped worldwide.',
    }),
  },
  {
    path: '/shop',
    element: withLayout(<Shop />, {
      title: 'Shop the Collection — Vanilla Royale',
      description: 'Grade A black and gourmet beans, extraction grade, pure powder, caviar and gift collections.',
    }),
  },
  {
    path: '/products/:slug',
    element: withLayout(<ProductDetail />, {
      title: 'Vanilla Royale — Product',
      description: 'Bourbon vanilla from the SAVA region of Madagascar — origin, grading and certifications.',
    }),
  },
  {
    path: '/about',
    element: withLayout(<About />, {
      title: 'Our Story — Vanilla Royale',
      description: 'A vanilla house from the SAVA region of Madagascar. Growers first, patience always.',
    }),
  },
  {
    path: '/contact',
    element: withLayout(<Contact />, {
      title: 'Contact — Vanilla Royale',
      description: 'Write to the house in Antalaha, Madagascar. Wholesale and private enquiries welcome.',
    }),
  },
  {
    path: '/cart',
    element: withLayout(<CartPage />, {
      title: 'Cart — Vanilla Royale',
    }),
  },
  {
    path: '/checkout',
    element: withLayout(<Checkout />, {
      title: 'Checkout — Vanilla Royale',
    }),
  },
  {
    path: '/journal',
    element: withLayout(<Journal />, {
      title: 'Journal — Vanilla Royale',
      description: 'Craft, guides and stories from the vanilla curing houses of the SAVA region.',
    }),
  },
  {
    path: '/journal/:slug',
    element: withLayout(<JournalPost />, {
      title: 'Journal — Vanilla Royale',
    }),
  },
  {
    path: '*',
    element: withLayout(<NotFound />, { title: 'Not Found — Vanilla Royale' }),
  },
]);
