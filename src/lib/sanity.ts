/**
 * Sanity data layer.
 *
 * Reads use the public CDN endpoint (no token) — all published content is
 * public anyway. Configure via env:
 *   SANITY_PROJECT_ID, SANITY_DATASET (default "production")
 *
 * When SANITY_PROJECT_ID is unset (local template development), every
 * fetcher falls back to the clearly-marked demo data so the site still
 * builds. At launch, set the env vars in Cloudflare Pages and the demo
 * layer is bypassed entirely.
 */
import type { Product, Pick, Faq, MerchantLink } from './types';
import { demoProducts, demoPicks, demoFaqs, demoAuthor } from './demo-data';

const projectId = import.meta.env.SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.SANITY_DATASET as string | undefined) ?? 'production';
const apiVersion = '2024-01-01';

export const sanityConfigured = Boolean(projectId);

async function groq<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  if (!projectId) throw new Error('Sanity not configured');
  const url = new URL(`https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}`);
  url.searchParams.set('query', query);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(`$${k}`, JSON.stringify(v));
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity query failed: ${res.status} ${await res.text()}`);
  const { result } = (await res.json()) as { result: T };
  return result;
}

/** Shared projection: product with resolved brand + merchant links. */
const PRODUCT_PROJECTION = `{
  name,
  "brand": brand->name,
  "slug": slug.current,
  specs,
  footprintSqIn,
  ventilationNote,
  "image": image.asset->url,
  imageAlt,
  factsVerifiedDate,
  verificationSource,
  "merchantLinks": merchantLinks[]->{
    "merchant": merchant->name,
    "allowsRedirects": merchant->allowsRedirects,
    "goSlug": goSlug.current,
    "directUrl": url,
    status
  }
}`;

/** Map a raw merchant link, enforcing the Amazon/no-cloak rule at read time. */
function mapMerchantLink(raw: any): MerchantLink {
  return {
    merchant: raw.merchant,
    goSlug: raw.allowsRedirects ? raw.goSlug : '',
    directUrl: raw.directUrl,
    status: raw.status ?? 'active',
  };
}

function mapProduct(raw: any): Product {
  return {
    name: raw.name,
    brand: raw.brand ?? '',
    slug: raw.slug,
    specs: raw.specs ?? {},
    footprintSqIn: raw.footprintSqIn,
    ventilationNote: raw.ventilationNote,
    merchantLinks: (raw.merchantLinks ?? []).map(mapMerchantLink),
    image: raw.image,
    imageAlt: raw.imageAlt,
    factsVerifiedDate: raw.factsVerifiedDate,
    verificationSource: raw.verificationSource,
  };
}

export interface ComparisonDoc {
  title: string;
  metaDescription: string;
  slug: string;
  primaryKeyword: string;
  datePublished: string;
  dateModified: string;
  author: { name: string; slug: string; role?: string };
  clusterPath: string;
  picks: Pick[];
  faqs: Faq[];
}

/** All published comparisons (for getStaticPaths). */
export async function getComparisons(): Promise<ComparisonDoc[]> {
  if (!sanityConfigured) return []; // demo pages are file-routed, not CMS-routed
  const raw = await groq<any[]>(`*[_type == "comparison" && defined(slug.current)]{
    title,
    metaDescription,
    "slug": slug.current,
    primaryKeyword,
    datePublished,
    dateModified,
    "author": author->{name, "slug": slug.current, role},
    "clusterPath": cluster->parentCategory + cluster->slug.current + "/",
    picks[]{
      awardLabel,
      rationale,
      pros,
      cons,
      buyIf,
      skipIf,
      "product": product->${PRODUCT_PROJECTION}
    },
    faqs
  }`);
  return raw.map((c) => ({
    ...c,
    picks: (c.picks ?? []).map((p: any) => ({
      product: mapProduct(p.product),
      awardLabel: p.awardLabel ?? '',
      rationale: p.rationale ?? '',
      prosCons: { pros: p.pros ?? [], cons: p.cons ?? [] },
      buyIf: p.buyIf ?? [],
      skipIf: p.skipIf ?? [],
    })),
    faqs: c.faqs ?? [],
  }));
}

/** All published reviews (for getStaticPaths). */
export async function getReviews(): Promise<any[]> {
  if (!sanityConfigured) return [];
  const raw = await groq<any[]>(`*[_type == "review" && defined(slug.current)]{
    title,
    metaDescription,
    "slug": slug.current,
    verdict,
    pros, cons, buyIf, skipIf,
    testingNotes,
    datePublished,
    dateModified,
    "author": author->{name, "slug": slug.current, role},
    "clusterPath": cluster->parentCategory + cluster->slug.current + "/",
    "product": product->${PRODUCT_PROJECTION},
    alternatives[]{ note, "product": product->${PRODUCT_PROJECTION} },
    faqs
  }`);
  return raw.map((r) => ({ ...r, product: mapProduct(r.product) }));
}

/** All authors. */
export async function getAuthors(): Promise<any[]> {
  if (!sanityConfigured) return [demoAuthor];
  return groq(`*[_type == "author"]{
    name, "slug": slug.current, role, bio, credentials, sameAs,
    "photo": photo.asset->url
  }`);
}

/** Redirect documents → consumed by scripts/build-redirects.mjs */
export async function getRedirects(): Promise<{ from: string; to: string; statusCode: number }[]> {
  if (!sanityConfigured) return [];
  return groq(`*[_type == "redirect"]{ from, to, statusCode }`);
}

// Re-export demo data so templates have a single import point during
// the pre-CMS phase.
export { demoProducts, demoPicks, demoFaqs, demoAuthor };
