/**
 * DEMO DATA LAYER — placeholder content for template development.
 *
 * ⚠ EVERY value here is illustrative scaffolding, NOT verified product fact.
 * Product names, specs, and links are fictional/example data so templates can
 * be built and tested. Before launch this module is replaced by lib/sanity.ts
 * (GROQ queries against the CMS), and no page ships until its facts carry a
 * factsVerifiedDate.
 */
import type { Product, Pick, Faq } from './types';

export const demoProducts: Product[] = [
  {
    name: 'Example Compact Air Fryer 4Qt (PLACEHOLDER)',
    brand: 'ExampleBrand',
    slug: 'example-compact-air-fryer-4qt',
    specs: {
      dimensions: '11.0 × 10.3 × 12.8 in',
      weightLbs: 9.9,
      wattage: 1500,
      capacity: '4 qt',
    },
    footprintSqIn: 113,
    ventilationNote: 'Needs 5 in rear clearance — placeholder note',
    merchantLinks: [
      {
        merchant: 'ExampleShop',
        goSlug: 'exampleshop-compact-air-fryer',
        status: 'active',
      },
    ],
    factsVerifiedDate: undefined, // deliberately unverified — placeholder
  },
  {
    name: 'Example Slim Air Fryer 2Qt (PLACEHOLDER)',
    brand: 'ExampleBrand',
    slug: 'example-slim-air-fryer-2qt',
    specs: {
      dimensions: '9.5 × 8.1 × 10.2 in',
      weightLbs: 6.5,
      wattage: 1200,
      capacity: '2 qt',
    },
    footprintSqIn: 77,
    merchantLinks: [
      {
        merchant: 'ExampleShop',
        goSlug: 'exampleshop-slim-air-fryer',
        status: 'active',
      },
    ],
  },
];

export const demoPicks: Pick[] = [
  {
    product: demoProducts[0],
    awardLabel: 'Best overall',
    rationale:
      'Placeholder rationale: strongest capacity-to-footprint ratio of the group in our measurements.',
    prosCons: {
      pros: ['Placeholder pro one', 'Placeholder pro two', 'Placeholder pro three'],
      cons: ['Placeholder con one', 'Placeholder con two'],
    },
    buyIf: ['You have roughly one square foot of spare counter', 'You cook for 1–2 people'],
    skipIf: ['You batch-cook for 4+', 'Your outlets share a circuit with a microwave'],
    reviewPath: '/appliances/air-fryers/example-compact-air-fryer-4qt-review/',
  },
  {
    product: demoProducts[1],
    awardLabel: 'Best for tiny counters',
    rationale: 'Placeholder rationale: smallest measured footprint that still fits a full meal for one.',
    prosCons: {
      pros: ['Placeholder pro', 'Placeholder pro'],
      cons: ['Placeholder con'],
    },
    buyIf: ['Counter space under 80 sq in', 'You mostly reheat and crisp'],
    skipIf: ['You want to roast a whole chicken'],
  },
];

export const demoFaqs: Faq[] = [
  {
    question: 'How much counter space does an air fryer actually need?',
    answer:
      'Placeholder answer: beyond the base footprint, most manufacturers specify 5 inches of clearance on all sides for heat exhaust — we measure real required clearance in testing.',
  },
  {
    question: 'Can I use an air fryer in a rental with no vent hood?',
    answer:
      'Placeholder answer: generally yes — air fryers produce far less aerosolized grease than stovetop frying, but check your lease and our no-vent-hood guide.',
  },
];

export const demoAuthor = {
  name: 'Editorial Team',
  slug: 'editorial-team',
  role: 'Placeholder author — replace with real named author before launch',
};
