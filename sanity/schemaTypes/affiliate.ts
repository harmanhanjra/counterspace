/**
 * Sanity schemas: affiliate operations
 * merchant, affiliateProgram, merchantLink — centralized monetization data.
 */

export const brand = {
  name: 'brand',
  title: 'Brand',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (r: any) => r.required() },
    { name: 'website', title: 'Website', type: 'url' },
  ],
};

export const merchant = {
  name: 'merchant',
  title: 'Merchant',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (r: any) => r.required() },
    {
      name: 'allowsRedirects',
      title: 'Allows cloaked/redirect links?',
      type: 'boolean',
      description:
        'Amazon does NOT — its links must be direct and tagged. Verify each merchant ToS. When false, links render the direct URL instead of /go/.',
      initialValue: false,
    },
  ],
};

export const affiliateProgram = {
  name: 'affiliateProgram',
  title: 'Affiliate program',
  type: 'document',
  fields: [
    { name: 'merchant', title: 'Merchant', type: 'reference', to: [{ type: 'merchant' }] },
    { name: 'network', title: 'Network (Amazon / Impact / CJ / ShareASale / direct)', type: 'string' },
    {
      name: 'commissionRate',
      title: 'Commission rate (%) — manually verified',
      type: 'number',
    },
    { name: 'cookieWindowHours', title: 'Attribution window (hours) — manually verified', type: 'number' },
    { name: 'payoutTerms', title: 'Payout terms', type: 'string' },
    {
      name: 'termsVerifiedDate',
      title: 'Terms verified on',
      type: 'date',
      description: 'Program terms change unilaterally — re-verify quarterly.',
    },
    { name: 'notes', title: 'Notes / restrictions', type: 'text' },
  ],
};

export const merchantLink = {
  name: 'merchantLink',
  title: 'Merchant link',
  type: 'document',
  fields: [
    { name: 'merchant', title: 'Merchant', type: 'reference', to: [{ type: 'merchant' }], validation: (r: any) => r.required() },
    { name: 'program', title: 'Program', type: 'reference', to: [{ type: 'affiliateProgram' }] },
    { name: 'url', title: 'Destination URL (tagged)', type: 'url', validation: (r: any) => r.required() },
    {
      name: 'goSlug',
      title: '/go/ slug',
      type: 'slug',
      description: 'Used only when the merchant allows redirect links.',
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['active', 'broken', 'oos'] },
      initialValue: 'active',
    },
    { name: 'lastCheckedDate', title: 'Last checked', type: 'date' },
  ],
  preview: {
    select: { title: 'url', subtitle: 'status' },
  },
};

export const redirect = {
  name: 'redirect',
  title: 'Redirect (301)',
  type: 'document',
  fields: [
    { name: 'from', title: 'From path', type: 'string', validation: (r: any) => r.required() },
    { name: 'to', title: 'To path', type: 'string', validation: (r: any) => r.required() },
    { name: 'statusCode', title: 'Status code', type: 'number', initialValue: 301 },
  ],
};
