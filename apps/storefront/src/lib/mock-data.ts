export interface MockBrand {
   id: string
   title: string
   description: string
   logo: string | null
}

export interface MockCategory {
   id: string
   title: string
   description: string
   createdAt: Date
   updatedAt: Date
}

export interface MockProduct {
   id: string
   title: string
   description: string
   images: string[]
   keywords: string[]
   metadata: Record<string, unknown> | null
   price: number
   discount: number
   stock: number
   isPhysical: boolean
   isAvailable: boolean
   isFeatured: boolean
   brandId: string
   brand: MockBrand
   categories: MockCategory[]
   createdAt: Date
   updatedAt: Date
}

export interface MockBlog {
   slug: string
   title: string
   image: string
   description: string
   content: string
   categories: string[]
   keywords: string[]
   author: {
      id: string
      name: string
      email: string
      avatar: string | null
   }
   createdAt: Date
   updatedAt: Date
}

export interface MockBanner {
   id: string
   image: string
   title: string
   subtitle: string
   ctaLabel: string
   ctaHref: string
}

const now = new Date('2025-03-10T10:00:00Z')

export const MOCK_BRANDS: MockBrand[] = [
   {
      id: 'brand-kora',
      title: 'Atelier Kora',
      description: 'In-house wheel-thrown stoneware and everyday architectural objects.',
      logo: null,
   },
   {
      id: 'brand-mori',
      title: 'Mori Studio',
      description: 'Hand-carved ash wood serving pieces and kitchen tools.',
      logo: null,
   },
   {
      id: 'brand-sable',
      title: 'Sable Linen',
      description: 'Belgian flax table textiles dyed in mineral earth tones.',
      logo: null,
   },
   {
      id: 'brand-verge',
      title: 'Verge Glass',
      description: 'Mouth-blown borosilicate carafes, tumblers, and lighting vessels.',
      logo: null,
   },
]

export const MOCK_CATEGORIES: MockCategory[] = [
   {
      id: 'cat-ceramics',
      title: 'Ceramics',
      description: 'Wheel-thrown bowls, mugs, plates, and sculptural vessels.',
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'cat-tableware',
      title: 'Tableware',
      description: 'Quiet dining essentials crafted for shared meals.',
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'cat-lighting',
      title: 'Lighting',
      description: 'Warm diffused lamps and sculptural candleholders.',
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'cat-textiles',
      title: 'Textiles',
      description: 'Heavyweight flax linens, throws, and woven runners.',
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'cat-objects',
      title: 'Objects',
      description: 'Architectural trays, incense holders, and study pieces.',
      createdAt: now,
      updatedAt: now,
   },
]

export const MOCK_BANNERS: MockBanner[] = [
   {
      id: 'banner-1',
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1800&q=85',
      title: 'Quiet objects for daily ritual.',
      subtitle: 'Wheel-thrown stoneware, brushed ash wood, and mineral-dyed linen crafted in small studio runs.',
      ctaLabel: 'Explore Collection',
      ctaHref: '/products',
   },
   {
      id: 'banner-2',
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1800&q=85',
      title: 'The Raw Stoneware Table.',
      subtitle: 'Hand-glazed dinnerware fired at 1280°C for a soft matte finish and lasting warmth.',
      ctaLabel: 'Shop Tableware',
      ctaHref: '/products?category=Tableware',
   },
   {
      id: 'banner-3',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85',
      title: 'Sculpted Light & Stillness.',
      subtitle: 'Architectural table lamps and fluted glass vessels designed to soften evening interiors.',
      ctaLabel: 'View Lighting',
      ctaHref: '/products?category=Lighting',
   },
]

export const MOCK_PRODUCTS: MockProduct[] = [
   {
      id: 'kora-fluted-vase-01',
      title: 'Solis Fluted Stoneware Vase',
      description:
         'Hand-thrown tall ceramic vessel with subtle vertical ribs and an unglazed raw sand exterior. Finished with a waterproof satin interior glaze.',
      images: [
         'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['vase', 'stoneware', 'ceramics', 'minimalist'],
      metadata: { height: '24 cm', material: 'Speckled Stoneware', origin: 'Kyoto Kiln' },
      price: 128,
      discount: 0,
      stock: 14,
      isPhysical: true,
      isAvailable: true,
      isFeatured: true,
      brandId: 'brand-kora',
      brand: MOCK_BRANDS[0],
      categories: [MOCK_CATEGORIES[0], MOCK_CATEGORIES[4]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-dinner-set-02',
      title: 'Sora Matte Ceramic Dinner Set',
      description:
         'Twelve-piece stoneware service for four including dinner plates, side plates, and deep coupe bowls in warm alabaster glaze.',
      images: [
         'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['dinnerware', 'plates', 'tableware', 'ceramic set'],
      metadata: { pieces: '12', dishwasherSafe: true, finish: 'Alabaster Matte' },
      price: 245,
      discount: 35,
      stock: 9,
      isPhysical: true,
      isAvailable: true,
      isFeatured: true,
      brandId: 'brand-kora',
      brand: MOCK_BRANDS[0],
      categories: [MOCK_CATEGORIES[1], MOCK_CATEGORIES[0]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-pour-over-03',
      title: 'Koma Ceramic Pour-Over Carafe',
      description:
         'Architectural morning coffee dripper paired with a thick-walled stoneware server designed to retain heat through slow brews.',
      images: [
         'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['coffee', 'pour over', 'carafe', 'ceramic'],
      metadata: { capacity: '600 ml', material: 'High-fire Clay', finish: 'Charcoal & Stone' },
      price: 92,
      discount: 0,
      stock: 18,
      isPhysical: true,
      isAvailable: true,
      isFeatured: true,
      brandId: 'brand-kora',
      brand: MOCK_BRANDS[0],
      categories: [MOCK_CATEGORIES[1], MOCK_CATEGORIES[0]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-ash-tray-04',
      title: 'Mori Carved Ash Serving Tray',
      description:
         'CNC-roughed and hand-sanded solid European ash wood tray sealed with food-safe matte beeswax oil.',
      images: [
         'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['tray', 'wood', 'ash', 'serving'],
      metadata: { dimensions: '42 × 28 cm', material: 'Solid Ash Wood' },
      price: 86,
      discount: 0,
      stock: 12,
      isPhysical: true,
      isAvailable: true,
      isFeatured: true,
      brandId: 'brand-mori',
      brand: MOCK_BRANDS[1],
      categories: [MOCK_CATEGORIES[4], MOCK_CATEGORIES[1]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-linen-runner-05',
      title: 'Sable Heavyweight Linen Runner',
      description:
         'Stone-washed Belgian flax table runner with mitered hems and natural drape. Softens gracefully after every wash.',
      images: [
         'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['linen', 'runner', 'textile', 'dining'],
      metadata: { dimensions: '240 × 45 cm', weight: '260 gsm Flax' },
      price: 78,
      discount: 12,
      stock: 22,
      isPhysical: true,
      isAvailable: true,
      isFeatured: false,
      brandId: 'brand-sable',
      brand: MOCK_BRANDS[2],
      categories: [MOCK_CATEGORIES[3], MOCK_CATEGORIES[1]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-table-lamp-06',
      title: 'Aureole Linen Shade Table Lamp',
      description:
         'Sculptural stoneware base paired with a pleated raw linen diffuser that casts a calm ambient glow across desks and sideboards.',
      images: [
         'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['lamp', 'lighting', 'ceramic', 'linen'],
      metadata: { height: '38 cm', bulb: 'Warm 2700K LED included', cord: 'Braided Linen' },
      price: 215,
      discount: 0,
      stock: 7,
      isPhysical: true,
      isAvailable: true,
      isFeatured: true,
      brandId: 'brand-verge',
      brand: MOCK_BRANDS[3],
      categories: [MOCK_CATEGORIES[2]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-tumblers-07',
      title: 'Verge Smoked Glass Tumblers',
      description:
         'Set of four mouth-blown borosilicate water glasses with weighted bases and a soft olive-smoke tint.',
      images: [
         'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['glasses', 'tumblers', 'glassware', 'dining'],
      metadata: { setOf: '4', capacity: '310 ml', material: 'Borosilicate Glass' },
      price: 68,
      discount: 0,
      stock: 30,
      isPhysical: true,
      isAvailable: true,
      isFeatured: false,
      brandId: 'brand-verge',
      brand: MOCK_BRANDS[3],
      categories: [MOCK_CATEGORIES[1]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-incense-08',
      title: 'Basalt Brass Incense Holder',
      description:
         'Minimal honed basalt tray with a removable brushed brass pin designed to catch ash cleanly for both Japanese and stick incense.',
      images: [
         'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['incense', 'basalt', 'object', 'minimal'],
      metadata: { dimensions: '22 × 5 cm', material: 'Honed Basalt & Brass' },
      price: 54,
      discount: 0,
      stock: 25,
      isPhysical: true,
      isAvailable: true,
      isFeatured: false,
      brandId: 'brand-kora',
      brand: MOCK_BRANDS[0],
      categories: [MOCK_CATEGORIES[4]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-espresso-09',
      title: 'Nami Speckled Espresso Cups',
      description:
         'Pair of handleless wheel-thrown demitasse cups glazed in warm oatmeal mineral speckle with exposed iron-rich foot rings.',
      images: [
         'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['espresso', 'cups', 'ceramics', 'coffee'],
      metadata: { setOf: '2', capacity: '95 ml', material: 'Iron-flecked Clay' },
      price: 48,
      discount: 8,
      stock: 19,
      isPhysical: true,
      isAvailable: true,
      isFeatured: false,
      brandId: 'brand-kora',
      brand: MOCK_BRANDS[0],
      categories: [MOCK_CATEGORIES[0], MOCK_CATEGORIES[1]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-throw-10',
      title: 'Loom Raw Wool Sofa Throw',
      description:
         'Undyed merino-linen blend woven throw with short hand-knotted fringe. Breathable warmth for reading corners and beds.',
      images: [
         'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['throw', 'wool', 'blanket', 'textiles'],
      metadata: { dimensions: '140 × 200 cm', material: '65% Merino, 35% Linen' },
      price: 185,
      discount: 0,
      stock: 6,
      isPhysical: true,
      isAvailable: true,
      isFeatured: true,
      brandId: 'brand-sable',
      brand: MOCK_BRANDS[2],
      categories: [MOCK_CATEGORIES[3]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-candle-11',
      title: 'Timber Cedar & Moss Candle',
      description:
         'Hand-poured soy and beeswax blend in a reusable matte stoneware vessel. Notes of hinoki bark, damp moss, and dry cedar.',
      images: [
         'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['candle', 'scent', 'stoneware', 'lighting'],
      metadata: { burnTime: '55 hours', weight: '260 g', vessel: 'Reusable Ceramic' },
      price: 58,
      discount: 0,
      stock: 34,
      isPhysical: true,
      isAvailable: true,
      isFeatured: false,
      brandId: 'brand-kora',
      brand: MOCK_BRANDS[0],
      categories: [MOCK_CATEGORIES[2], MOCK_CATEGORIES[4]],
      createdAt: now,
      updatedAt: now,
   },
   {
      id: 'kora-bowl-12',
      title: 'Kanso Low Centerpiece Bowl',
      description:
         'Generously proportioned wide stoneware bowl meant for orchard fruit, dried branches, or quiet placement on a dining table.',
      images: [
         'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=85',
         'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=1200&q=85',
      ],
      keywords: ['bowl', 'centerpiece', 'stoneware', 'ceramics'],
      metadata: { diameter: '31 cm', height: '7 cm', finish: 'Moss Ash Glaze' },
      price: 112,
      discount: 0,
      stock: 0,
      isPhysical: true,
      isAvailable: false,
      isFeatured: false,
      brandId: 'brand-mori',
      brand: MOCK_BRANDS[1],
      categories: [MOCK_CATEGORIES[0], MOCK_CATEGORIES[4]],
      createdAt: now,
      updatedAt: now,
   },
]

export const MOCK_BLOGS: MockBlog[] = [
   {
      slug: 'the-quiet-geometry-of-stoneware',
      title: 'The Quiet Geometry of Wheel-Thrown Stoneware',
      image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=85',
      description: 'How subtle asymmetry, iron-rich clay, and unglazed foot rings bring warmth to minimalist rooms.',
      content: `## Form Follows Touch

Every vessel in the Atelier Kora permanent collection begins on a slow wheel. Unlike slip-cast factory ceramics, hand-thrown stoneware preserves the faint ridges of the maker's fingers—small details that soften how afternoon light moves across a room.

### Firing at 1280°C

High-firing vitrifies the clay body until it becomes dense, durable, and quietly resonant. We pair raw iron-flecked exteriors with satin-matte interior glazes so each piece holds water effortlessly while maintaining its natural mineral texture.`,
      categories: ['Craft', 'Ceramics'],
      keywords: ['stoneware', 'ceramics', 'craftsmanship'],
      author: {
         id: 'author-1',
         name: 'Hana Takahashi',
         email: 'journal@atelierkora.studio',
         avatar: null,
      },
      createdAt: now,
      updatedAt: now,
   },
   {
      slug: 'layering-warm-neutrals-at-home',
      title: 'Layering Warm Neutrals Without Losing Depth',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
      description: 'A tactile guide to combining raw limestone, brushed ash wood, and olive-dyed flax across living spaces.',
      content: `## Contrast Through Texture

When working inside a restrained palette of alabaster, stone, and charcoal, texture replaces loud pigment as the primary design tool.

### Three Grounding Surfaces

- **Unglazed ceramic** absorbs glare and anchors shelves.
- **Washed flax linen** introduces soft movement across dining tables.
- **Honed ash wood** bridges warm plaster walls and dark architectural trim.`,
      categories: ['Interiors', 'Materials'],
      keywords: ['interiors', 'minimalism', 'materials'],
      author: {
         id: 'author-2',
         name: 'Lukas Lindner',
         email: 'journal@atelierkora.studio',
         avatar: null,
      },
      createdAt: now,
      updatedAt: now,
   },
   {
      slug: 'evening-lighting-rituals',
      title: 'Designing Calm Spaces With Low-Glare Evening Light',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85',
      description: 'Why switching from overhead fixtures to warm pleated diffusers transforms how a home settles after dusk.',
      content: `## Light Below Eye Level

Placing a 2700K stoneware lamp on a low console or sideboard creates quiet pools of warmth rather than uniform ceiling brightness. The result is an interior that feels grounded, deliberate, and restorative.

Pair diffused linen shades with natural beeswax candles for layered evening illumination that changes subtly with the room.`,
      categories: ['Lighting', 'Living'],
      keywords: ['lighting', 'interior design', 'evening'],
      author: {
         id: 'author-1',
         name: 'Hana Takahashi',
         email: 'journal@atelierkora.studio',
         avatar: null,
      },
      createdAt: now,
      updatedAt: now,
   },
]
