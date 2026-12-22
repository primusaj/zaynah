import { sanitySchemaTypes } from './lib/sanity/schemas';

export const sanityConfig = {
  name: 'zaynah-studio',
  title: 'ZAYNAH CMS',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'configure-in-env',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  basePath: '/studio',
  schema: {
    types: sanitySchemaTypes,
  },
};

export default sanityConfig;
