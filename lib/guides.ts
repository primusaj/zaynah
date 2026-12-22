import type { JewelryProduct } from '@/lib/catalog';

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductGuide {
  slug: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  readTime: string;
  accent: 'forest' | 'midnight';
  image: string;
  alt: string;
  sections: Array<{
    heading: string;
    body: string;
    bullets?: string[];
  }>;
}

export interface ModelLookItem {
  id: string;
  image: string;
  alt: string;
  name: string;
  caption: string;
  pieceLabel: string;
  href: string;
  accent: 'forest' | 'midnight';
}

export const MODEL_LOOKBOOK_PRIMARY: ModelLookItem[] = [
  {
    id: 'look-bridal-solitaire',
    image: '/assets/aistudio/7_5a8971a4.jpeg',
    alt: 'Model wearing a platinum diamond solitaire engagement ring and cushion diamond stud earrings',
    name: 'Bridal Luminance',
    caption: 'Diamond solitaire ring paired with classic bezel-set studs.',
    pieceLabel: 'Shop Lenox Emerald Solitaire',
    href: '/products/lenox-emerald-solitaire',
    accent: 'midnight',
  },
  {
    id: 'look-sculptural-drops',
    image: '/assets/aistudio/1_474d069a.jpeg',
    alt: 'Model in espresso knitwear wearing sculpted hammered 18k gold teardrop earrings',
    name: 'Sculpted Gold',
    caption: 'Hammered hollow-form teardrop earrings catching soft afternoon light.',
    pieceLabel: 'Shop Solis Drop Hoops',
    href: '/products/solis-sculptural-drop-hoops',
    accent: 'forest',
  },
  {
    id: 'look-bold-chain',
    image: '/assets/aistudio/2_bd03738c.jpeg',
    alt: 'Model in black linen shirt wearing a bold solid gold link chain necklace and sculpted gold hoop earrings',
    name: 'Everyday Architecture',
    caption: 'Heavyweight 18k gold links layered with double-curve huggie hoops.',
    pieceLabel: 'Shop Fine Jewelry',
    href: '/collections/fine-jewelry',
    accent: 'forest',
  },
  {
    id: 'look-pearl-drops',
    image: '/assets/aistudio/4_a8f56cc8.jpeg',
    alt: 'Editorial polaroid portrait of model wearing delicate pearl drop earrings',
    name: 'Evening Quiet',
    caption: 'Soft pearl drops framed for intimate candlelit dinners and modern bridal wear.',
    pieceLabel: 'Shop Bridal Collection',
    href: '/collections/bridal',
    accent: 'midnight',
  },
];

export const MODEL_LOOKBOOK_CAMPAIGN: ModelLookItem[] = [
  {
    id: 'look-crimson-wave',
    image: '/assets/aistudio/5_d404d921.jpeg',
    alt: 'High-fashion editorial portrait in sculptural burgundy tailoring',
    name: 'Atelier Campaign',
    caption: 'Poised modern glamour echoing our Antwerp and New York house heritage.',
    pieceLabel: 'Explore The Diamond Vault',
    href: '/collections/loose-natural-diamonds',
    accent: 'midnight',
  },
  {
    id: 'look-sun-tennis',
    image: '/assets/aistudio/6_2b4e56ca.jpeg',
    alt: 'Model lounging on terracotta tennis court wearing gold huggie earrings and diamond tennis bracelet',
    name: 'Court to Evening',
    caption: 'Low-profile gold huggies and luminous wrist strands built for daily motion.',
    pieceLabel: 'Shop Ready To Gift',
    href: '/collections/ready-to-ship',
    accent: 'forest',
  },
  {
    id: 'look-monochrome-hoops',
    image: '/assets/aistudio/3_2caec10c.jpeg',
    alt: 'Fine-art black and white portrait showcasing minimalist gold micro-huggie hoop earrings',
    name: 'Minimal Forms',
    caption: 'Whisper-fine gold micro-hoops designed to live permanently in your stack.',
    pieceLabel: 'Shop Earrings',
    href: '/collections/earrings',
    accent: 'midnight',
  },
  {
    id: 'look-scarf-edit',
    image: '/assets/aistudio/8_4d054663.jpeg',
    alt: 'Editorial model portrait styled in patterned silk scarf and geometric eyewear',
    name: 'Modern Heirlooms',
    caption: 'Timeless personal signatures layered with vintage-inspired warmth.',
    pieceLabel: 'Open 3D Ring Designer',
    href: '/designer',
    accent: 'forest',
  },
];

export interface CollectionEditorialStory {
  eyebrow: string;
  headline: string;
  story: string;
  wornNote: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  image: string;
  alt: string;
  interstitialEyebrow: string;
  interstitialHeadline: string;
  interstitialStory: string;
  interstitialImage: string;
  interstitialAlt: string;
  interstitialCtaLabel: string;
  interstitialCtaHref: string;
  theme: 'forest' | 'midnight';
  layout: 'image-left' | 'image-right';
}

export const COLLECTION_EDITORIAL_STORIES: Record<string, CollectionEditorialStory> = {
  bridal: {
    eyebrow: 'How It’s Worn · Bridal Story',
    headline: 'Worn close, built for every quiet morning.',
    story:
      'From low-profile east-west bezels to architectural platinum solitaires, ZAYNAH bridal rings are balanced to sit flush against the hand — moving effortlessly from vows and late dinners to everyday life without ever asking to be taken off.',
    wornNote: 'Featured: Lenox Emerald Solitaire & classic diamond studs',
    ctaLabel: 'Design Your Ring in 3D',
    ctaHref: '/designer',
    secondaryLabel: 'Ring Sizing Guide',
    secondaryHref: '/guides/ring-sizing-guide',
    image: '/assets/aistudio/7_5a8971a4.jpeg',
    alt: 'Model wearing platinum diamond solitaire ring and cushion diamond stud earrings',
    interstitialEyebrow: 'After Dark · Bridal Edit',
    interstitialHeadline: 'Candlelight meets quiet radiance.',
    interstitialStory:
      'Luminous pearls and fine diamond melee soften sharp tailoring for rehearsal dinners, intimate ceremonies, and anniversary evenings.',
    interstitialImage: '/assets/aistudio/4_a8f56cc8.jpeg',
    interstitialAlt: 'Editorial portrait of model wearing delicate pearl drop earrings for evening bridal wear',
    interstitialCtaLabel: 'Explore Wedding Bands',
    interstitialCtaHref: '/collections/wedding-bands',
    theme: 'forest',
    layout: 'image-left',
  },
  'fine-jewelry': {
    eyebrow: 'How It’s Worn · Fine Jewelry Story',
    headline: 'Architectural gold made to live in.',
    story:
      'Heavyweight recycled 18k links, sculptural hollow-form drops, and whisper-fine huggies designed to anchor a crisp black linen shirt or soften espresso knitwear with unmistakable weight and warmth.',
    wornNote: 'Featured: Solid 18k gold link chain & double-curve hoops',
    ctaLabel: 'Explore Earrings',
    ctaHref: '/collections/earrings',
    secondaryLabel: 'Metals & Finishes Guide',
    secondaryHref: '/guides/metal-and-finish-guide',
    image: '/assets/aistudio/2_bd03738c.jpeg',
    alt: 'Model in black linen shirt wearing bold solid gold link chain necklace and sculpted gold hoop earrings',
    interstitialEyebrow: 'In Motion · Everyday Icons',
    interstitialHeadline: 'Morning knitwear, hammered warmth.',
    interstitialStory:
      'Our Solis Sculptural Drop Hoops are engineered hollow-form so bold silhouettes feel featherlight from first espresso to last train home.',
    interstitialImage: '/assets/aistudio/1_474d069a.jpeg',
    interstitialAlt: 'Model in espresso knitwear wearing hammered 18k gold teardrop earrings',
    interstitialCtaLabel: 'Shop Solis Drop Hoops',
    interstitialCtaHref: '/products/solis-sculptural-drop-hoops',
    theme: 'midnight',
    layout: 'image-right',
  },
  'loose-natural-diamonds': {
    eyebrow: 'The Diamond Vault · Collector Story',
    headline: 'Rare natural light, chosen before the setting.',
    story:
      'Every loose natural diamond from our Antwerp, Botswana, and Canada parcels begins as a singular study in proportion, warmth, and character — ready to be held loose or mounted around your exact hand inside our 3D studio.',
    wornNote: 'One-of-one certified natural stones · Private viewings in SoHo',
    ctaLabel: 'Pair With Signature Setting',
    ctaHref: '/designer',
    secondaryLabel: 'Diamond 4Cs Guide',
    secondaryHref: '/guides/diamond-4cs-guide',
    image: '/assets/aistudio/5_d404d921.jpeg',
    alt: 'High-fashion editorial portrait in sculptural burgundy tailoring for ZAYNAH Diamond Vault',
    interstitialEyebrow: 'From Loose Stone to Heirloom',
    interstitialHeadline: 'Timeless silhouettes shaped by your story.',
    interstitialStory:
      'Choose an elongated moval, warm champagne cushion, or crisp emerald step-cut and watch it transform in real time with custom band width, finish, and laser engraving.',
    interstitialImage: '/assets/aistudio/8_4d054663.jpeg',
    interstitialAlt: 'Editorial portrait in silk scarf and geometric eyewear representing modern heirloom style',
    interstitialCtaLabel: 'Launch 3D Ring Designer',
    interstitialCtaHref: '/designer',
    theme: 'midnight',
    layout: 'image-left',
  },
  earrings: {
    eyebrow: 'How It’s Worn · Earring Story',
    headline: 'Weightless curves framed to catch daylight.',
    story:
      'Hammered teardrop drops and minimalist micro-huggies designed to echo jawline geometry and transition effortlessly from bare-faced mornings to monochrome evenings.',
    wornNote: 'Featured: Solis Sculptural Drop Hoops in 18k yellow gold',
    ctaLabel: 'Shop Solis Drop Hoops',
    ctaHref: '/products/solis-sculptural-drop-hoops',
    image: '/assets/aistudio/1_474d069a.jpeg',
    alt: 'Model wearing sculptural hammered gold teardrop earrings',
    interstitialEyebrow: 'Monochrome Study',
    interstitialHeadline: 'The hoops you forget you are wearing.',
    interstitialStory:
      'Hinged click closures and seamless profiles mean zero snagging — designed to sleep, travel, and stack across every piercing.',
    interstitialImage: '/assets/aistudio/3_2caec10c.jpeg',
    interstitialAlt: 'Fine-art black and white portrait showcasing minimalist gold micro-huggie hoop earrings',
    interstitialCtaLabel: 'Care & Engraving Guide',
    interstitialCtaHref: '/guides/jewelry-care-and-engraving',
    theme: 'forest',
    layout: 'image-left',
  },
  'ready-to-ship': {
    eyebrow: 'Ready To Gift · Daily Motion',
    headline: 'Sun, sweat & solid recycled gold.',
    story:
      'In-stock icons crafted to live through tennis matches, salt air, and spontaneous flights — shipped insured in under five days inside our Forest Green linen presentation box.',
    wornNote: 'Ships in under 5 days · Complimentary insured express delivery',
    ctaLabel: 'Shop Fine Jewelry',
    ctaHref: '/collections/fine-jewelry',
    image: '/assets/aistudio/6_2b4e56ca.jpeg',
    alt: 'Sun-kissed model on terracotta tennis court wearing gold huggies and diamond tennis bracelet',
    interstitialEyebrow: 'Immediate Classics',
    interstitialHeadline: 'Gifted today, worn for decades.',
    interstitialStory:
      'Every ready-to-ship ring includes one complimentary resizing within 90 days so gifting feels effortless from the very first moment.',
    interstitialImage: '/assets/aistudio/7_5a8971a4.jpeg',
    interstitialAlt: 'Model wearing diamond solitaire ring and studs',
    interstitialCtaLabel: 'Ring Sizing Guide',
    interstitialCtaHref: '/guides/ring-sizing-guide',
    theme: 'forest',
    layout: 'image-right',
  },
};

export const DEFAULT_COLLECTION_STORY: CollectionEditorialStory = {
  eyebrow: 'ZAYNAH Campaign · How It’s Worn',
  headline: 'Personal heirlooms styled without rules.',
  story:
    'We design every bridal ring, solid gold link, and certified natural diamond to absorb the rhythm of the person wearing it — bold beside crisp tailoring, effortless against bare skin.',
  wornNote: 'Hand-finished in New York City from recycled 18k gold & platinum 950',
  ctaLabel: 'Read Product Guides',
  ctaHref: '/guides',
  secondaryLabel: '3D Ring Designer',
  secondaryHref: '/designer',
  image: '/assets/aistudio/8_4d054663.jpeg',
  alt: 'Editorial model portrait styled in patterned silk scarf and geometric eyewear',
  interstitialEyebrow: 'Studio Campaign',
  interstitialHeadline: 'Built for everyday motion.',
  interstitialStory:
    'Low-profile settings, secure hinged clasps, and satin-brushed alloys engineered to look richer with every year of wear.',
  interstitialImage: '/assets/aistudio/6_2b4e56ca.jpeg',
  interstitialAlt: 'Model on tennis court wearing gold huggies and diamond tennis bracelet',
  interstitialCtaLabel: 'Explore All Guides',
  interstitialCtaHref: '/guides',
  theme: 'forest',
  layout: 'image-left',
};

export function getCollectionEditorialStory(slug?: string | null): CollectionEditorialStory {
  if (!slug) return DEFAULT_COLLECTION_STORY;
  if (slug === 'engagement-rings' || slug === 'wedding-bands' || slug === 'mens-bands' || slug === 'bridal-edit' || slug === 'past-bespoke') {
    return COLLECTION_EDITORIAL_STORIES.bridal;
  }
  if (slug === 'diamond-vault' || slug === 'high-jewelry') {
    return COLLECTION_EDITORIAL_STORIES['loose-natural-diamonds'];
  }
  if (slug === 'pinky-rings' || slug === 'handchains' || slug === 'bracelets-anklets' || slug === 'chains' || slug === 'charms-medallions' || slug === 'necklaces' || slug === 'rings' || slug === 'new-in' || slug === 'signature-pinky' || slug === 'personalizable') {
    return COLLECTION_EDITORIAL_STORIES['fine-jewelry'];
  }
  return COLLECTION_EDITORIAL_STORIES[slug] ?? DEFAULT_COLLECTION_STORY;
}

export const PRODUCT_GUIDES: ProductGuide[] = [
  {
    slug: 'ring-sizing-guide',
    category: 'Fit & Sizing',
    title: 'Ring Sizing & Fit Guide',
    shortTitle: 'Ring Sizing Guide',
    description:
      'Measure your exact US ring size at home, understand how wider cigar bands affect fit, and learn about ZAYNAH complimentary resizing.',
    readTime: '3 min read',
    accent: 'forest',
    image: '/assets/aistudio/7_5a8971a4.jpeg',
    alt: 'Model wearing diamond solitaire ring showing hand proportion and fit',
    sections: [
      {
        heading: 'How to measure accurately at home',
        body: 'Wrap a narrow strip of paper snugly around the base of your finger, mark where it overlaps, and measure the length in millimeters against a standard US ring size chart. Measure at the end of the day when fingers are warm and slightly fuller.',
        bullets: [
          'US Size 5: 49.3 mm inner circumference (15.7 mm diameter)',
          'US Size 6: 51.9 mm inner circumference (16.5 mm diameter)',
          'US Size 7: 54.4 mm inner circumference (17.3 mm diameter)',
          'US Size 8: 57.0 mm inner circumference (18.1 mm diameter)',
        ],
      },
      {
        heading: 'Adjusting for wide bands and stacks',
        body: 'Rings wider than 3.5 mm—such as our Bodhi Cigar Band or sculptural dome pinky rings—sit snugly across more skin surface. We recommend ordering a quarter to half size up for effortless daily comfort.',
      },
      {
        heading: 'Complimentary resizing guarantee',
        body: 'Every ZAYNAH bridal ring includes one complimentary resizing within 90 days of delivery. Full-eternity pavé bands are custom-cast per size, so reach out to our concierge before ordering if you are between sizes.',
      },
    ],
  },
  {
    slug: 'diamond-4cs-guide',
    category: 'Diamond Education',
    title: 'The 4Cs & Loose Natural Diamonds Guide',
    shortTitle: 'Diamond 4Cs Guide',
    description:
      'Understand carat spread, step-cut vs. brilliant clarity, warm champagne hues, and GIA certification when selecting a loose natural diamond.',
    readTime: '5 min read',
    accent: 'midnight',
    image: '/images/diamond-vault.jpg',
    alt: 'Loose natural diamonds resting inside white folded gemologist paper',
    sections: [
      {
        heading: 'Why cut dominates real-world sparkle',
        body: 'Cut quality determines how efficiently a diamond bends daylight back to your eye. Elongated ovals, movals, and emerald step cuts offer generous visual spread per carat and flattering finger proportions.',
      },
      {
        heading: 'Color warmth vs. icy white brilliance',
        body: 'Colorless grades (D–F) feel crisp and architectural in platinum or white gold. Near-colorless (G–H) and warm natural tones (M–N or champagne brown) come alive inside satin-brushed 18k yellow gold bezels.',
      },
      {
        heading: 'Clarity and eye-clean value',
        body: 'FL–VVS1 stones offer heirloom rarity for collectors, while VS1 and VS2 natural diamonds appear completely eye-clean without the steep rarity premium. Step cuts such as Emerald and Asscher show clarity more openly than brilliant cuts.',
      },
    ],
  },
  {
    slug: 'metal-and-finish-guide',
    category: 'Materials & Craft',
    title: '18k Gold, Champagne Gold & Platinum Guide',
    shortTitle: 'Metals & Finishes Guide',
    description:
      'Compare recycled 18k yellow gold, muted champagne gold, rose gold, and platinum 950 across satin-brushed, hammered, and mirror finishes.',
    readTime: '4 min read',
    accent: 'forest',
    image: '/images/wedding-stack.jpg',
    alt: 'Stacked 18k gold and baguette diamond wedding bands in brushed and polished finishes',
    sections: [
      {
        heading: 'Choosing your precious metal alloy',
        body: 'All ZAYNAH mountings are cast in solid recycled 18k gold or hypoallergenic platinum 950. Yellow gold brings timeless warmth, champagne gold softens saturation into a modern neutral, and platinum develops a distinguished velvety patina over decades.',
      },
      {
        heading: 'Satin-brushed vs. high-polish vs. hammered',
        body: 'Satin-brushed finishes diffuse light softly and gracefully soften everyday micro-scratches. High-polish mirrors surrounding sky and skin, while hand-hammered bands lend organic sculptural movement.',
      },
    ],
  },
  {
    slug: 'jewelry-care-and-engraving',
    category: 'Care & Personalization',
    title: 'Care, Cleaning & Laser Engraving Guide',
    shortTitle: 'Care & Engraving Guide',
    description:
      'Preserve the finish of your fine jewelry, learn how to clean natural diamonds safely at home, and preview inner-band and girdle laser engraving options.',
    readTime: '4 min read',
    accent: 'midnight',
    image: '/images/engraved-band.jpg',
    alt: 'Wide brushed 18k yellow gold cigar band with precision custom engraving',
    sections: [
      {
        heading: 'Simple weekly diamond cleaning',
        body: 'Soak your diamond ring for ten minutes in warm water with two drops of mild, fragrance-free dish soap. Gently brush behind the pavilion with a soft-bristle toothbrush, rinse thoroughly, and pat dry with a lint-free cloth.',
      },
      {
        heading: 'Custom laser engraving options',
        body: 'Personalize any ZAYNAH ring with an interior band message (up to 32 characters in EB Garamond, Script, or Classic Caps), an exterior monogram, or a microscopic 20-micron inscription etched onto the diamond girdle.',
      },
      {
        heading: 'Annual complimentary studio inspection',
        body: 'Visit our New York City showroom—or mail your piece with our insured kit—for complimentary prong tightening, ultrasonic cleaning, and satin refinishing.',
      },
    ],
  },
];

/**
 * Generates direct-answer, AEO-optimized FAQs tailored to each product.
 * Answers are kept concise (1–2 sentences) for AI Answer Engines & Google FAQPage snippets.
 */
export function getProductFaqs(product: JewelryProduct): ProductFaq[] {
  const isDiamond = product.collection === 'Loose Natural Diamonds';
  const isBridal = product.collection === 'Bridal';

  const metalNames = product.metals
    .map((m) =>
      m === 'yellow-gold'
        ? '18k Yellow Gold'
        : m === 'champagne-gold'
          ? '18k Champagne Gold'
          : m === 'rose-gold'
            ? '18k Rose Gold'
            : m === 'white-gold'
              ? '18k White Gold'
              : 'Platinum 950'
    )
    .join(', ');

  if (isDiamond) {
    return [
      {
        question: `Is the ${product.title} a natural certified diamond?`,
        answer: `Yes. Every stone in the ZAYNAH Diamond Vault is a 100% natural, ethically sourced diamond accompanied by an independent GIA grading dossier verifying carat weight, color, clarity, and origin provenance.`,
      },
      {
        question: `Can I set the ${product.title} inside a custom ZAYNAH engagement ring?`,
        answer: `Yes. You can reserve this loose natural diamond directly or pair it with our Signature Setting inside the interactive 3D Ring Designer to customize band width, metal finish, prongs, and engraving.`,
      },
      {
        question: `How fast does the ${product.title} ship and is delivery insured?`,
        answer: `${product.shipWindow}. All loose natural diamonds ship via complimentary express courier with full door-to-door transit insurance and adult signature required.`,
      },
      {
        question: `Can I inspect this natural diamond in person before purchasing?`,
        answer: `Yes. You can book a private viewing at our SoHo, New York showroom or schedule a high-definition virtual loupe appointment with a ZAYNAH gemologist.`,
      },
      {
        question: `What engraving options are available if I mount this stone?`,
        answer: `We offer complimentary inner-band typographic proofing and optional microscopic 20-micron laser inscription along the diamond girdle before mounting.`,
      },
    ];
  }

  return [
    {
      question: `What metals is the ${product.title} available in?`,
      answer: `The ${product.title} is crafted to order in recycled ${metalNames}. Every metal is hypoallergenic, nickel-safe, and hand-finished in our New York City atelier.`,
    },
    {
      question: `How long does it take to receive the ${product.title}?`,
      answer: `${product.title} carries a delivery timeline of "${product.shipWindow}" via complimentary fully insured express shipping with signature confirmation.`,
    },
    {
      question: isBridal
        ? `Is complimentary ring resizing included with the ${product.title}?`
        : `How do I choose the right ring size for the ${product.title}?`,
      answer: isBridal
        ? `Yes. Every ZAYNAH bridal piece includes one complimentary resizing within 90 days of delivery. For wider bands above 3.5 mm, we recommend sizing up a quarter to half size.`
        : `We offer sizes US 3.5 through 11. Measure your finger in millimeters using our Ring Sizing Guide or size up slightly when stacking wide sculptural rings.`,
    },
    {
      question: `Can I add custom engraving or customize this piece in 3D?`,
      answer: product.customizable
        ? `Yes. Click "Customize in 3D Ring Designer" on this page to modify band profile, metal finish, stone cut, two-tone prongs, outer monogram, inner band text, or diamond girdle inscription.`
        : product.engravable
          ? `Yes. Inner-band laser engraving is available on request during consultation or checkout with a complimentary digital font proof.`
          : `Yes. Contact our New York concierge to discuss bespoke sizing, matching pieces, or personalized gift notes on cotton stationery.`,
    },
    {
      question: `What warranty and ethical standards cover the ${product.title}?`,
      answer: `Every ZAYNAH piece is backed by a lifetime craftsmanship warranty covering prong tightening, annual ultrasonic cleaning, and refinishing, crafted exclusively from recycled precious metals and ethically sourced diamonds.`,
    },
  ];
}
