/**
 * Sanity schemas: editorial content
 * review, comparison, guide, hubPage, author, cluster, keywordMap.
 * Keyword uniqueness is validated so two docs can't target the same primary
 * keyword (cannibalization guard).
 */

const primaryKeywordField = {
  name: 'primaryKeyword',
  title: 'Primary keyword (one per URL, sitewide-unique)',
  type: 'string',
  validation: (r: any) =>
    r.required().custom(async (kw: string, ctx: any) => {
      if (!kw) return true;
      const client = ctx.getClient({ apiVersion: '2024-01-01' });
      const id = ctx.document._id.replace(/^drafts\./, '');
      const dupes = await client.fetch(
        `count(*[primaryKeyword == $kw && !(_id in [$id, "drafts." + $id])])`,
        { kw, id }
      );
      return dupes > 0 ? `"${kw}" is already the primary keyword of another document` : true;
    }),
};

const seoFields = [
  { name: 'title', title: 'SEO title (≤60 chars)', type: 'string', validation: (r: any) => r.required().max(60) },
  { name: 'metaDescription', title: 'Meta description (≤160 chars)', type: 'text', rows: 2, validation: (r: any) => r.required().max(160) },
  { name: 'slug', title: 'Slug', type: 'slug', validation: (r: any) => r.required() },
  primaryKeywordField,
  { name: 'datePublished', title: 'Publish date', type: 'date' },
  { name: 'dateModified', title: 'Last substantive update', type: 'date' },
  { name: 'author', title: 'Author', type: 'reference', to: [{ type: 'author' }], validation: (r: any) => r.required() },
];

export const author = {
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (r: any) => r.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' } },
    { name: 'role', title: 'Role', type: 'string' },
    { name: 'bio', title: 'Bio', type: 'text' },
    { name: 'credentials', title: 'Credentials / experience', type: 'text' },
    { name: 'sameAs', title: 'Profile URLs (LinkedIn, etc.)', type: 'array', of: [{ type: 'url' }] },
    { name: 'photo', title: 'Photo', type: 'image' },
  ],
};

export const cluster = {
  name: 'cluster',
  title: 'Topic cluster',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name (e.g. Air fryers)', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug' },
    { name: 'parentCategory', title: 'Parent category path (e.g. /appliances/)', type: 'string' },
  ],
};

export const review = {
  name: 'review',
  title: 'Single review',
  type: 'document',
  fields: [
    ...seoFields,
    { name: 'product', title: 'Product', type: 'reference', to: [{ type: 'product' }], validation: (r: any) => r.required() },
    { name: 'cluster', title: 'Cluster', type: 'reference', to: [{ type: 'cluster' }] },
    { name: 'verdict', title: 'Verdict (2-3 sentences, appears first)', type: 'text', validation: (r: any) => r.required() },
    { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }, { type: 'image' }] },
    {
      name: 'testingNotes',
      title: 'Testing notes (first-party only — leave empty if not tested)',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'needsTesting',
      title: '⚠ Claims flagged for testing/verification before publish',
      type: 'array',
      of: [{ type: 'string' }],
    },
    { name: 'pros', title: 'Pros', type: 'array', of: [{ type: 'string' }] },
    { name: 'cons', title: 'Cons', type: 'array', of: [{ type: 'string' }] },
    { name: 'buyIf', title: 'Buy it if…', type: 'array', of: [{ type: 'string' }] },
    { name: 'skipIf', title: 'Skip it if…', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'alternatives',
      title: 'Alternatives',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'product', type: 'reference', to: [{ type: 'product' }] },
            { name: 'note', type: 'string' },
          ],
        },
      ],
    },
    { name: 'faqs', title: 'FAQs (rendered on page)', type: 'array', of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text' }] }] },
  ],
};

export const comparison = {
  name: 'comparison',
  title: 'Comparison (best-of)',
  type: 'document',
  fields: [
    ...seoFields,
    { name: 'cluster', title: 'Cluster', type: 'reference', to: [{ type: 'cluster' }] },
    { name: 'intro', title: 'Intro', type: 'array', of: [{ type: 'block' }] },
    {
      name: 'picks',
      title: 'Picks (editorial order — never commission order)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'product', type: 'reference', to: [{ type: 'product' }], validation: (r: any) => r.required() },
            { name: 'awardLabel', title: 'Award (e.g. Best overall)', type: 'string' },
            {
              name: 'rationale',
              title: 'Rationale (must not reference commission)',
              type: 'text',
            },
            { name: 'pros', type: 'array', of: [{ type: 'string' }] },
            { name: 'cons', type: 'array', of: [{ type: 'string' }] },
            { name: 'buyIf', type: 'array', of: [{ type: 'string' }] },
            { name: 'skipIf', type: 'array', of: [{ type: 'string' }] },
          ],
        },
      ],
    },
    { name: 'methodologyNotes', title: 'How we chose (page-specific methodology)', type: 'array', of: [{ type: 'block' }] },
    { name: 'faqs', title: 'FAQs', type: 'array', of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text' }] }] },
  ],
};

export const guide = {
  name: 'guide',
  title: 'Guide / informational article',
  type: 'document',
  fields: [
    ...seoFields,
    { name: 'cluster', title: 'Cluster', type: 'reference', to: [{ type: 'cluster' }] },
    { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }, { type: 'image' }] },
    { name: 'faqs', title: 'FAQs', type: 'array', of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text' }] }] },
  ],
};

export const hubPage = {
  name: 'hubPage',
  title: 'Category hub',
  type: 'document',
  fields: [
    ...seoFields,
    { name: 'intro', title: 'Hub intro (300-500 words of genuine guidance)', type: 'array', of: [{ type: 'block' }] },
    { name: 'clusters', title: 'Child clusters', type: 'array', of: [{ type: 'reference', to: [{ type: 'cluster' }] }] },
  ],
};
