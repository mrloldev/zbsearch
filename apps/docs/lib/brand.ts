export const brand = {
  name: 'zbsearch',
  tagline: 'vector search framework',
  essence: 'fast. minimal. open source.',
  motto: '0 bullshit.',
  fonts: {
    sans: {
      family: 'Space Grotesk',
      variable: '--font-space-grotesk',
      weights: [400, 500, 700] as const,
      usage: 'UI text, headings, navigation, logo wordmark',
    },
    mono: {
      family: 'JetBrains Mono',
      variable: '--font-jetbrains-mono',
      weights: [400, 500] as const,
      usage: 'Code blocks, motto, technical labels, file names',
    },
  },
  colors: {
    red: '#E63946',
    offWhite: '#F5F3F0',
    charcoal: '#0D0D0D',
    gray: '#7A7A7A',
  },
  logo: {
    mark: '/logo.svg',
    markColor: '#E63946',
  },
} as const;

export type BrandColor = keyof typeof brand.colors;
