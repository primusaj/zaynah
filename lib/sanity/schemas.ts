export const productSchema = {
  name: 'product',
  title: 'Jewelry Piece',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: ['Engagement', 'Wedding Bands', 'Fine Jewelry'] },
    },
    { name: 'collection', title: 'Collection', type: 'string' },
    { name: 'price', title: 'Price (USD)', type: 'number' },
    { name: 'summary', title: 'Editorial Summary', type: 'text' },
    { name: 'specs', title: 'Specifications', type: 'array', of: [{ type: 'string' }] },
    { name: 'metals', title: 'Available Metals', type: 'array', of: [{ type: 'string' }] },
    { name: 'defaultMetal', title: 'Default Metal', type: 'string' },
    {
      name: 'mainImage',
      title: 'Primary Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    },
  ],
};

export const ringSettingSchema = {
  name: 'ringSetting',
  title: 'Ring Builder Setting',
  type: 'document',
  fields: [
    { name: 'settingId', title: 'Setting ID', type: 'string' },
    { name: 'label', title: 'Setting Name', type: 'string' },
    { name: 'subtitle', title: 'Subtitle', type: 'string' },
    { name: 'basePrice', title: 'Base Setting Price (USD)', type: 'number' },
    { name: 'bandWidthMm', title: 'Band Width (mm)', type: 'number' },
  ],
};

export const journalStorySchema = {
  name: 'journalStory',
  title: 'Journal Story',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'kicker', title: 'Kicker', type: 'string' },
    { name: 'excerpt', title: 'Excerpt', type: 'text' },
    { name: 'readTime', title: 'Read Time', type: 'string' },
    { name: 'publishedAt', title: 'Published Date Label', type: 'string' },
    { name: 'coverImage', title: 'Cover Image', type: 'image' },
    { name: 'body', title: 'Paragraphs', type: 'array', of: [{ type: 'text' }] },
  ],
};

export const sanitySchemaTypes = [productSchema, ringSettingSchema, journalStorySchema];
