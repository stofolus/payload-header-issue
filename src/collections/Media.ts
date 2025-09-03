import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  upload: {
    adminThumbnail: 'medium',
    resizeOptions: {
      withoutEnlargement: true,
    },
    imageSizes: [
      {
        name: 'small',
        width: 96,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'smallMedium',
        width: 128,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'medium',
        width: 256,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'largeSmall',
        width: 320,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'large',
        width: 384,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'extraLarge',
        width: 640,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'xxLarge',
        width: 750,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'xxxLarge',
        width: 828,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'ultraHD',
        width: 1080,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'hdPlus',
        width: 1200,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'fullHD',
        width: 1920,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'quadHD',
        width: 2048,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
      {
        name: 'ultraQuadHD',
        width: 3840,
        withoutEnlargement: true,
        formatOptions: { format: 'webp' },
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
}
