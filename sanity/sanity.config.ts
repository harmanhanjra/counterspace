/**
 * Sanity Studio configuration.
 *
 * Setup (once, at launch):
 *   1. npx sanity@latest init --project-plan free   (or create at sanity.io/manage)
 *   2. Put the project ID in .env as SANITY_STUDIO_PROJECT_ID / SANITY_PROJECT_ID
 *   3. cd sanity && npx sanity dev     → Studio at localhost:3333
 *   4. npx sanity deploy               → hosted Studio
 *
 * Structure groups documents by function: Editorial / Products / Monetization.
 */
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
  name: 'counterspace',
  title: 'CounterSpace CMS',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? 'REPLACE_ME',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('📝 Editorial')
              .child(
                S.list()
                  .title('Editorial')
                  .items([
                    S.documentTypeListItem('comparison').title('Comparisons (best-of)'),
                    S.documentTypeListItem('review').title('Single reviews'),
                    S.documentTypeListItem('guide').title('Guides'),
                    S.documentTypeListItem('hubPage').title('Category hubs'),
                    S.documentTypeListItem('cluster').title('Topic clusters'),
                    S.documentTypeListItem('author').title('Authors'),
                  ])
              ),
            S.listItem()
              .title('📦 Products')
              .child(
                S.list()
                  .title('Products')
                  .items([
                    S.documentTypeListItem('product').title('Products'),
                    S.documentTypeListItem('brand').title('Brands'),
                  ])
              ),
            S.listItem()
              .title('💰 Monetization')
              .child(
                S.list()
                  .title('Monetization')
                  .items([
                    S.documentTypeListItem('merchant').title('Merchants'),
                    S.documentTypeListItem('affiliateProgram').title('Programs'),
                    S.documentTypeListItem('merchantLink').title('Merchant links'),
                  ])
              ),
            S.documentTypeListItem('redirect').title('🔀 Redirects'),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
