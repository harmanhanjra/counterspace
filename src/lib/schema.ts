import { SITE } from './site';

export interface Crumb {
  label: string;
  href: string;
}

export interface AuthorInfo {
  name: string;
  slug: string;
  sameAs?: string[];
}

/** Build an absolute URL from a site-relative path. */
export function absUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}

/** BreadcrumbList JSON-LD */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absUrl(c.href),
    })),
  };
}

/**
 * Article JSON-LD.
 * Deliberately NO aggregateRating / Review star schema — editorial policy
 * forbids rating markup until hands-on testing with documented methodology
 * backs it. Do not add rating fields here.
 */
export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  author: AuthorInfo;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: absUrl(opts.path),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    ...(opts.image ? { image: absUrl(opts.image) } : {}),
    author: {
      '@type': 'Person',
      name: opts.author.name,
      url: absUrl(`/authors/${opts.author.slug}/`),
      ...(opts.author.sameAs?.length ? { sameAs: opts.author.sameAs } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: { '@type': 'ImageObject', url: absUrl(SITE.organizationLogo) },
    },
  };
}

/** FAQPage JSON-LD — only pass FAQs that visibly appear on the page. */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** ItemList JSON-LD for comparison pages. */
export function itemListSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: absUrl(it.path),
    })),
  };
}

/**
 * Product JSON-LD with verified fields only.
 * No offers/price (prices live with merchants, not us) and no ratings.
 */
export function productSchema(opts: {
  name: string;
  brand: string;
  description: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: opts.name,
    brand: { '@type': 'Brand', name: opts.brand },
    description: opts.description,
    ...(opts.image ? { image: absUrl(opts.image) } : {}),
  };
}
