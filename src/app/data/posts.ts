import cult from '../../photos/cult.jpg';
import horizon from '../../photos/horizon.jpg';
import horizon2 from '../../photos/horizon2.jpg';
import sorting from '../../photos/vanilla-sorting.jpeg';
import p1 from '../../photos/1.jpg';
import p2 from '../../photos/2.jpg';
import p3 from '../../photos/3.jpg';
import p4 from '../../photos/4.jpg';
import p5 from '../../photos/5.jpg';
import p6 from '../../photos/6.jpg';
import p7 from '../../photos/7.jpg';

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  body: string[];
}

export const posts: Post[] = [
  {
    slug: 'from-flower-to-pod',
    title: 'From Flower to Pod: The Nine-Month Journey of a Vanilla Bean',
    excerpt:
      'Each orchid blooms for a single morning and must be pollinated by hand before noon. What follows is nine months of patience.',
    category: 'Craft',
    date: 'March 2026',
    readTime: '6 min',
    image: cult,
    body: [
      'In the shaded plantations of the SAVA region, vanilla begins as an orchid — Vanilla planifolia — whose pale yellow-green flower opens for just a few hours, one morning a year. Miss the window and the flower drops by dusk, taking its fruit with it.',
      'Our growers move through the rows at dawn, pollinating each flower by hand with a splinter of bamboo. It is delicate, repetitive, utterly human work — the reason true Bourbon vanilla cannot be industrialized.',
      'The pollinated flower sets a slender green pod that grows for eight to nine months, drinking the region’s unique balance of heat, humidity and volcanic soil. Harvest begins only when the pod’s tip starts to yellow — the plant itself announcing ripeness.',
      'What happens next — blanching, sweating, sun-curing, resting in wooden boxes — is where aroma is built. Over two hundred aromatic compounds develop slowly in the dark. We simply refuse to rush them.',
    ],
  },
  {
    slug: 'reading-a-vanilla-grade',
    title: 'How to Read a Vanilla Grade (And Why It Matters)',
    excerpt:
      'Black, red, dry — grading is not marketing. It tells you exactly what a pod will do in your kitchen.',
    category: 'Guide',
    date: 'February 2026',
    readTime: '5 min',
    image: sorting,
    body: [
      'Vanilla grading looks arcane until you translate each grade into a kitchen intention. Grade A black beans are supple and oily — they split like butter and infuse creams with round, sweet depth.',
      'Grade A red or gourmet beans are slightly drier but generously fragrant; the workhorse of home pastry. Grade B beans are dry and concentrated, less pretty and more potent — exactly what extract making wants.',
      'Moisture and vanillin content are measured at export, not guessed. A supple 16 cm black bean at 32% moisture will never behave like a 12 cm dry bean at 18%, no matter what the label implies.',
      'Our advice is simple: buy the grade that matches the recipe, not the highest number. The best vanilla is the one used.',
    ],
  },
  {
    slug: 'sava-terroir',
    title: 'The SAVA Terroir: Why Madagascar Still Cannot Be Copied',
    excerpt:
      'A narrow band of island soil and climate produces 80% of the world’s finest vanilla. Attempts to replicate it continue to fall short.',
    category: 'Origin',
    date: 'January 2026',
    readTime: '7 min',
    image: horizon,
    body: [
      'The SAVA region — Sambava, Antalaha, Vohémar, Andapa — occupies the northeast shoulder of Madagascar, where rainforest ridges fall toward the Indian Ocean and the soil stays rich, loose and volcanic.',
      'This combination of climate, altitude and generations of curing knowledge produced what the world now calls Bourbon vanilla: beans with an unusually deep, sweet, creamy aromatic profile.',
      'Plant vanilla elsewhere — as many have — and the orchid grows, but the cured bean reads thinner on the palate. Terroir in vanilla is not a romantic notion; it is chemistry you can taste.',
      'Every Vanilla Royale pod is traceable to a named plantation in this region, and to the family that cured it.',
    ],
  },
  {
    slug: 'storing-vanilla',
    title: 'Storing Vanilla Like a Professional',
    excerpt:
      'Your beans are alive with aroma — a few storage habits keep them that way for a year or more.',
    category: 'Guide',
    date: 'December 2025',
    readTime: '4 min',
    image: horizon2,
    body: [
      'Wrap supple beans in wax paper inside an airtight glass tube, away from light. The wax paper lets them breathe just enough; the tube holds their moisture steady.',
      'Never refrigerate — condensation is the enemy. A cool, dark cupboard between 15 and 20°C is ideal.',
      'If beans do firm up, a twenty-minute soak in warm (not boiling) water restores flexibility. Dry Grade B beans are supposed to be dry; do not rescue them.',
      'And when a pod has given its seeds to a recipe, dry it and bury it in a jar of sugar. Two weeks later, you have vanilla sugar — the professional’s zero-waste trick.',
    ],
  },
];

export const galleryImages = [p1, p2, p3, p4, p5, p6, p7];
