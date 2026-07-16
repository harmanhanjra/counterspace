/**
 * Shared content types used by templates.
 * These mirror the Sanity schemas in /sanity/schemaTypes — when the CMS is
 * connected, the GROQ layer maps documents into these shapes so templates
 * never change.
 */

export interface ProductSpecs {
  /** External dims as measured, e.g. "11.0 × 10.3 × 12.8 in" */
  dimensions?: string;
  weightLbs?: number;
  wattage?: number;
  /** Usable capacity, e.g. "4 qt" */
  capacity?: string;
  noiseDb?: number;
}

export interface MerchantLink {
  merchant: string;
  /** slug under /go/ — the Worker resolves it to the tracked destination */
  goSlug: string;
  /** Amazon links must NOT be cloaked per Amazon ToS — direct URL used instead */
  directUrl?: string;
  status: 'active' | 'broken' | 'oos';
}

export interface Product {
  name: string;
  brand: string;
  slug: string;
  specs: ProductSpecs;
  /** Counter footprint in square inches — our signature metric */
  footprintSqIn?: number;
  /** Does it need ventilation/clearance a small kitchen may lack? */
  ventilationNote?: string;
  merchantLinks: MerchantLink[];
  image?: string;
  imageAlt?: string;
  factsVerifiedDate?: string;
  verificationSource?: string;
}

export interface ProsCons {
  pros: string[];
  cons: string[];
}

export interface Pick {
  product: Product;
  awardLabel: string; // e.g. "Best overall", "Best under $60"
  rationale: string;
  prosCons: ProsCons;
  buyIf: string[];
  skipIf: string[];
  /** internal path to full review, when one exists */
  reviewPath?: string;
}

export interface Faq {
  question: string;
  answer: string;
}
