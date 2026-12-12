import tkBlack from '../../photos/vanilla-tk-black.jpeg';
import gourmet from '../../photos/vanilla-gourmet.jpeg';
import bGrade from '../../photos/b-grade-vanilla.jpeg';
import powder from '../../photos/vanilla-prowder.jpeg';
import beans from '../../photos/vanilla-beans.jpeg';
import packaging from '../../photos/packaging.jpg';
import heroPic from '../../photos/heroPic.jpg';
import sorting from '../../photos/vanilla-sorting.jpeg';
import beansJar from '../../photos/vanilla-beans.jpeg';

export type ProductCategory = 'beans' | 'pantry' | 'collections';

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  price: number;
  unit: string;
  category: ProductCategory;
  grade: string;
  origin: string;
  image: string;
  gallery: string[];
  specs: { label: string; value: string }[];
  story: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  reviews: { author: string; location: string; rating: number; date: string; text: string }[];
}

export const categoryLabels: Record<ProductCategory, string> = {
  beans: 'Vanilla Beans',
  pantry: 'Pantry',
  collections: 'Collections',
};

export const products: Product[] = [
  {
    slug: 'noir-supreme',
    name: 'Noir Suprême',
    shortName: 'Noir Suprême',
    tagline: 'Grade A black beans — our most intense aroma',
    description:
      'The pinnacle of the SAVA harvest. Hand-selected black beans, cured for nine months until the pods turn glossy, supple and deeply fragrant. Notes of dark chocolate, dried fig and warm oak.',
    price: 48,
    unit: '10 beans · 16–18 cm',
    category: 'beans',
    grade: 'Grade A — Black',
    origin: 'SAVA Region, Madagascar',
    image: tkBlack,
    gallery: [tkBlack, heroPic, sorting, beansJar],
    specs: [
      { label: 'Length', value: '16 – 18 cm' },
      { label: 'Moisture', value: '30 – 32%' },
      { label: 'Vanillin', value: '≥ 2.0%' },
      { label: 'Appearance', value: 'Black, oily, supple' },
      { label: 'Aroma', value: 'Powerful, sweet, woody' },
      { label: 'Best for', value: 'Pastry, crème, gelato' },
    ],
    story:
      'Picked at peak maturity on a single morning, then pollinated, blanched and sun-cured by the same family of growers. Each pod is wrapped by hand the day it leaves the curing boxes.',
    badge: 'Signature',
    rating: 4.9,
    reviewCount: 128,
    reviews: [
      {
        author: 'Camille R.',
        location: 'Paris, France',
        rating: 5,
        date: 'March 2026',
        text: 'The aroma when you open the tube is unreal — like standing in a curing house. My crème brûlée has never tasted like this.',
      },
      {
        author: 'Daniel K.',
        location: 'Copenhagen, Denmark',
        rating: 5,
        date: 'February 2026',
        text: 'Supple, oily, split like butter. These are genuinely restaurant-grade beans at a fair price.',
      },
      {
        author: 'Aiko M.',
        location: 'Tokyo, Japan',
        rating: 5,
        date: 'January 2026',
        text: 'I have bought from several exporters. This is the most consistent black vanilla I have worked with.',
      },
    ],
  },
  {
    slug: 'gourmet-rouge',
    name: 'Gourmet Rouge',
    shortName: 'Gourmet Rouge',
    tagline: 'Grade A red beans — soft, round, generously vanilla',
    description:
      'Classic Bourbon gourmet pods with a rounder, creamier profile. Red-brown, plump and rich in natural oils — the everyday luxury for custards, sauces and home baking.',
    price: 36,
    unit: '10 beans · 14–16 cm',
    category: 'beans',
    grade: 'Grade A — Red/Gourmet',
    origin: 'SAVA Region, Madagascar',
    image: gourmet,
    gallery: [gourmet, heroPic, beansJar, sorting],
    specs: [
      { label: 'Length', value: '14 – 16 cm' },
      { label: 'Moisture', value: '33 – 35%' },
      { label: 'Vanillin', value: '≥ 1.8%' },
      { label: 'Appearance', value: 'Red-brown, fleshy' },
      { label: 'Aroma', value: 'Sweet, creamy, floral' },
      { label: 'Best for', value: 'Custards, baking, infusions' },
    ],
    story:
      'The gourmet grade our growers keep for their own kitchens — softer curing, a gentler profile, and the generous flexibility that home pastry chefs love.',
    rating: 4.8,
    reviewCount: 96,
    reviews: [
      {
        author: 'Sarah L.',
        location: 'London, UK',
        rating: 5,
        date: 'March 2026',
        text: 'Perfect for my weekly custard. Plump pods with an incredible scent that fills the kitchen.',
      },
      {
        author: 'Marc D.',
        location: 'Lyon, France',
        rating: 4,
        date: 'February 2026',
        text: 'Excellent quality. I would love an even larger format for holiday baking.',
      },
      {
        author: 'Elena V.',
        location: 'Milan, Italy',
        rating: 5,
        date: 'December 2025',
        text: 'Beautiful beans, beautifully packed. The ribbon and wax seal feel like a gift.',
      },
    ],
  },
  {
    slug: 'extraction-b',
    name: 'Extraction Grade',
    shortName: 'Extraction Grade',
    tagline: 'Grade B dry beans — made for extracts and infusions',
    description:
      'Drier, concentrated Grade B pods with a deep, tannic backbone. The professional choice for homemade extract, vanilla sugar and long infusions where yield matters.',
    price: 24,
    unit: '15 beans · 10–14 cm',
    category: 'beans',
    grade: 'Grade B — Extraction',
    origin: 'SAVA Region, Madagascar',
    image: bGrade,
    gallery: [bGrade, sorting, heroPic],
    specs: [
      { label: 'Length', value: '10 – 14 cm' },
      { label: 'Moisture', value: '15 – 20%' },
      { label: 'Vanillin', value: '≥ 1.5%' },
      { label: 'Appearance', value: 'Dry, dark brown' },
      { label: 'Aroma', value: 'Concentrated, smoky' },
      { label: 'Best for', value: 'Extract, sugar, infusions' },
    ],
    story:
      'The same fruit as our premium grades, cured longer and drier. Five pods in a bottle of spirits for eight weeks will outperform anything on a shelf.',
    rating: 4.7,
    reviewCount: 64,
    reviews: [
      {
        author: 'Tom H.',
        location: 'Portland, USA',
        rating: 5,
        date: 'March 2026',
        text: 'My fourth batch of homemade extract with these. Deep, complex, cheap per gram of flavor.',
      },
      {
        author: 'Priya S.',
        location: 'Mumbai, India',
        rating: 4,
        date: 'January 2026',
        text: 'Dry as described — perfect for extract. Would not recommend for stuffing, but that is not their job.',
      },
      {
        author: 'Julien B.',
        location: 'Brussels, Belgium',
        rating: 5,
        date: 'November 2025',
        text: 'Vanilla sugar made from these pods changed my morning coffee forever.',
      },
    ],
  },
  {
    slug: 'pure-powder',
    name: 'Pure Vanilla Powder',
    shortName: 'Vanilla Powder',
    tagline: '100% ground beans — nothing added, ever',
    description:
      'Whole cured beans, stone-milled into an intense, free-flowing powder. No sugar, no fillers, no alcohol. A spoonful carries the perfume of an entire pod.',
    price: 29,
    unit: '50 g jar',
    category: 'pantry',
    grade: 'Pure ground beans',
    origin: 'SAVA Region, Madagascar',
    image: powder,
    gallery: [powder, beansJar, heroPic],
    specs: [
      { label: 'Composition', value: '100% vanilla beans' },
      { label: 'Texture', value: 'Fine stone-milled' },
      { label: 'Additives', value: 'None' },
      { label: 'Shelf life', value: '24 months' },
      { label: 'Best for', value: 'Doughs, dry rubs, drinks' },
    ],
    story:
      'Milled in small batches from beans too short for the premium tube lines — the same aristocratic flavor, in its most versatile form.',
    rating: 4.9,
    reviewCount: 87,
    reviews: [
      {
        author: 'Nora F.',
        location: 'Berlin, Germany',
        rating: 5,
        date: 'February 2026',
        text: 'I stir it into yogurt and shortcrust. The smell alone is worth the price.',
      },
      {
        author: 'Kenji T.',
        location: 'Osaka, Japan',
        rating: 5,
        date: 'December 2025',
        text: 'Dissolves beautifully into dry mixes. Finally a powder with no sugar hiding the beans.',
      },
      {
        author: 'Lucia P.',
        location: 'Barcelona, Spain',
        rating: 5,
        date: 'November 2025',
        text: 'A tiny jar of pure perfume. Will repurchase.',
      },
    ],
  },
  {
    slug: 'vanilla-caviar',
    name: 'Vanilla Caviar',
    shortName: 'Vanilla Caviar',
    tagline: 'Seeds of the pod, ready to fold in',
    description:
      'The black-gold seeds of fully cured pods, scraped and jarred for you. Fold into cream, ice cream bases or buttercream and watch the flecks do the talking.',
    price: 26,
    unit: '20 g jar',
    category: 'pantry',
    grade: 'Pure seeds',
    origin: 'SAVA Region, Madagascar',
    image: beans,
    gallery: [beans, heroPic, powder],
    specs: [
      { label: 'Composition', value: '100% vanilla seeds' },
      { label: 'Net weight', value: '20 g' },
      { label: 'Equivalent', value: '≈ 8 pods' },
      { label: 'Storage', value: 'Refrigerate after opening' },
      { label: 'Best for', value: 'Creams, ice cream, buttercream' },
    ],
    story:
      'Scraping pods is the quiet, fiddly work of great kitchens. We do it at origin, the same week the pods finish curing.',
    rating: 4.8,
    reviewCount: 52,
    reviews: [
      {
        author: 'Amélie C.',
        location: 'Québec, Canada',
        rating: 5,
        date: 'March 2026',
        text: 'The flecks in my panna cotta — guests always ask where the vanilla comes from.',
      },
      {
        author: 'Rahul G.',
        location: 'Bengaluru, India',
        rating: 5,
        date: 'January 2026',
        text: 'Saves so much prep in service. Potent and clean.',
      },
      {
        author: 'Ingrid W.',
        location: 'Stockholm, Sweden',
        rating: 4,
        date: 'October 2025',
        text: 'Lovely. I only wish the jar were bigger.',
      },
    ],
  },
  {
    slug: 'signature-collection',
    name: 'The Signature Collection',
    shortName: 'Signature Collection',
    tagline: 'Noir Suprême, Gourmet Rouge and Pure Powder in one presentation case',
    description:
      'Our three essentials, presented in a rigid cream case with a hand-tied ribbon: ten Noir Suprême beans, ten Gourmet Rouge beans and a 50 g jar of Pure Vanilla Powder. The definitive vanilla gift.',
    price: 98,
    unit: 'Presentation case',
    category: 'collections',
    grade: 'Curated selection',
    origin: 'SAVA Region, Madagascar',
    image: packaging,
    gallery: [packaging, tkBlack, gourmet, powder],
    specs: [
      { label: 'Includes', value: '10 black beans · 10 red beans · 50 g powder' },
      { label: 'Packaging', value: 'Rigid case, ribbon, wax seal' },
      { label: 'Gifting', value: 'Handwritten note offered' },
      { label: 'Shelf life', value: '24 months' },
      { label: 'Best for', value: 'Gifting, discoveries, holidays' },
    ],
    story:
      'Designed as the single box we would send to a chef friend: the full arc of the bean, from intense black to everyday powder.',
    badge: 'Gift',
    rating: 5.0,
    reviewCount: 41,
    reviews: [
      {
        author: 'Charlotte E.',
        location: 'New York, USA',
        rating: 5,
        date: 'March 2026',
        text: 'Gave this to my father, a retired pastry chef. He called me mid-opening, speechless.',
      },
      {
        author: 'Hugo M.',
        location: 'Geneva, Switzerland',
        rating: 5,
        date: 'February 2026',
        text: 'The case quality matches the beans. Nothing plastic, nothing cheap.',
      },
      {
        author: 'Fatima Z.',
        location: 'Dubai, UAE',
        rating: 5,
        date: 'December 2025',
        text: 'Ordered three. Kept one. No regrets.',
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function relatedProducts(product: Product): Product[] {
  const sameCategory = products.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  );
  const others = products.filter(
    (p) => p.slug !== product.slug && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, 3);
}

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(value);
