/**
 * Sanity schema: product
 * Single source of truth for all product facts. Articles reference products;
 * components render facts from these fields — specs are never free-typed
 * into article bodies.
 */
export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (r: any) => r.required() },
    { name: 'brand', title: 'Brand', type: 'reference', to: [{ type: 'brand' }] },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (r: any) => r.required(),
    },
    {
      name: 'specs',
      title: 'Specifications (verified fields only)',
      type: 'object',
      fields: [
        { name: 'dimensions', title: 'External dimensions (W × D × H, in)', type: 'string' },
        { name: 'weightLbs', title: 'Weight (lb)', type: 'number' },
        { name: 'wattage', title: 'Wattage (W)', type: 'number' },
        { name: 'capacity', title: 'Usable capacity', type: 'string' },
        { name: 'noiseDb', title: 'Measured noise (dB) — first-party tested only', type: 'number' },
      ],
    },
    {
      name: 'footprintSqIn',
      title: 'Counter footprint (sq in) — measured, signature metric',
      type: 'number',
    },
    { name: 'ventilationNote', title: 'Ventilation / clearance note', type: 'string' },
    { name: 'asin', title: 'ASIN', type: 'string' },
    {
      name: 'merchantLinks',
      title: 'Merchant links',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'merchantLink' }] }],
    },
    { name: 'image', title: 'Primary image', type: 'image', options: { hotspot: true } },
    {
      name: 'imageAlt',
      title: 'Image alt text',
      type: 'string',
      validation: (r: any) =>
        r.custom((alt: string, ctx: any) =>
          ctx.document?.image && !alt ? 'Alt text is required when an image is set' : true
        ),
    },
    {
      name: 'factsVerifiedDate',
      title: 'Facts verified on',
      type: 'date',
      description: 'Required before publish — when specs were last checked against the source.',
    },
    {
      name: 'verificationSource',
      title: 'Verification source',
      type: 'string',
      description: 'e.g. "manufacturer manual v2.1", "our own measurement 2026-07-01"',
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'factsVerifiedDate' },
    prepare: ({ title, subtitle }: any) => ({
      title,
      subtitle: subtitle ? `verified ${subtitle}` : '⚠ FACTS NOT VERIFIED',
    }),
  },
};
