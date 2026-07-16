import product from './product';
import { brand, merchant, affiliateProgram, merchantLink, redirect } from './affiliate';
import { author, cluster, review, comparison, guide, hubPage } from './editorial';

export const schemaTypes = [
  // products & monetization
  product,
  brand,
  merchant,
  affiliateProgram,
  merchantLink,
  redirect,
  // editorial
  author,
  cluster,
  review,
  comparison,
  guide,
  hubPage,
];
