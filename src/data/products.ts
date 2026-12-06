const NNBSP = '\u202f';

function formatNumber(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
}

/** Jednotné formátování hmotnosti v gramech s úzkou nedělitelnou mezerou (včetně oddělovače tisíců). */
export function formatGrams(grams: number): string {
  return `${formatNumber(grams)}${NNBSP}g`;
}

/** Jednotné formátování cen v Kč s úzkou nedělitelnou mezerou (včetně oddělovače tisíců). */
export function formatPrice(amount: number, prefix = ''): string {
  return `${prefix}${formatNumber(amount)}${NNBSP}Kč`;
}

/** Jednotné formátování průměru v cm s úzkou nedělitelnou mezerou. */
export function formatCm(cm: number): string {
  return `${formatNumber(cm)}${NNBSP}cm`;
}

/** Jednotné formátování násobku (např. 2 × 500 g) s úzkou nedělitelnou mezerou. */
export function formatMultiplier(count: number, unit: string): string {
  return `${count}${NNBSP}×${NNBSP}${unit}`;
}

export interface ProductPhoto {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
}

export interface OfferCategory {
  id: string;
  title: string;
  subtitle: string;
  priceFrom: string;
  path: string;
  badge: string;
  image: ProductPhoto;
}

export type AllergenCode = 5 | 8;

export interface AllergenInfo {
  code: AllergenCode;
  label: string;
  highlight?: boolean;
}

export const ALLERGENS: Record<AllergenCode, AllergenInfo> = {
  5: { code: 5, label: 'Podzemnice olejná (arašídy)', highlight: true },
  8: { code: 8, label: 'Skořápkové plody' },
};

const ALLERGEN_INGREDIENTS_REGEX =
  /(100%\s+arašídové\s+máslo|lískové\s+ořechy|pekanové\s+ořechy|mandle|kešu|arašídy|pistácie)/gi;

export function highlightAllergensHtml(ingredients: string): string {
  return ingredients.replace(
    ALLERGEN_INGREDIENTS_REGEX,
    '<strong class="font-semibold text-ink">$1</strong>',
  );
}

export interface ChristmasCookie {
  id: string;
  name: string;
  ingredients: string;
  allergens: readonly AllergenCode[];
  note?: string;
  photo: ProductPhoto;
}

export interface ChristmasBoxItem {
  id: string;
  title: string;
  price: string;
  description: string;
  highlight?: boolean;
  whatsappMessage: string;
  photo: ProductPhoto;
}

export interface WholeCake {
  id: string;
  name: string;
  category: 'ovocny' | 'neovocny';
  ingredients: string;
  allergens: readonly AllergenCode[];
  photos: ProductPhoto[];
}

export interface DessertSlice {
  id: string;
  name: string;
  note: string;
  allergens: readonly AllergenCode[];
  photo: ProductPhoto;
}

export const ABOUT_PARAGRAPHS = [
  'Rawtík je raw dortík s výbornou chutí a složením, ze kterého bude mít radost i vaše tělo.',
  'Naším cílem je tvořit dezerty s čistým a poctivým složením. Věříme, že sladké potěšení nemusí být jen hříchem, ale může být i příjemnou součástí každodenního života.',
  'Základem našich dezertů jsou oříšky, datle, ovoce, kokos a kakao. Používáme kvalitní suroviny a naše krémy doslazujeme pouze kvalitním medem od včelaře.',
  'Ať už si dopřejete kousek dortu ke kávě, nebo objednáte celý dort pro své blízké, chceme, aby vám každé sousto přineslo radost a dobrý pocit.',
] as const;

export const OFFER_CATEGORIES: readonly OfferCategory[] = [
  {
    id: 'vanocni-cukrovi',
    title: 'Vánoční cukroví',
    subtitle: `5 druhů raw cukroví • krabičky ${formatGrams(300)} / ${formatGrams(500)} / ${formatGrams(1000)}`,
    priceFrom: `od ${formatPrice(500)}`,
    path: '/vanocni-cukrovi',
    badge: 'Vánoce 2026',
    image: {
      src: '/images/cukrovi/uvodni-cukrovi.webp',
      alt: 'Vánoční krabička raw cukroví Rawtík – mix 5 druhů',
    },
  },
  {
    id: 'cele-dorty',
    title: 'Celé dorty',
    subtitle: `10 příchutí • velikosti ${formatCm(18)} a ${formatCm(24)}`,
    priceFrom: `od ${formatPrice(750)}`,
    path: '/cele-dorty',
    badge: 'Stálá nabídka',
    image: {
      src: '/images/dorty/uvodni-dort.webp',
      alt: 'Celý raw dort Rawtík zdobený ovocem a ořechy',
    },
  },
  {
    id: 'dezerty',
    title: 'Dezerty',
    subtitle: 'Jednotlivé klínky ke kávě • vždy 3 druhy v nabídce',
    priceFrom: `${formatPrice(100)} / ks`,
    path: '/dezerty',
    badge: 'Ke kávě',
    image: {
      src: '/images/dezerty/uvodni-dezerty.webp',
      alt: 'Jednotlivé klínky raw dezertů Rawtík',
    },
  },
];

export const CHRISTMAS_BOX_PRICES = [
  { weight: formatGrams(300), price: formatPrice(500), note: 'Mix 5 druhů', highlight: false },
  { weight: formatGrams(500), price: formatPrice(800), note: 'Mix 5 druhů', highlight: true },
  {
    weight: formatGrams(1000),
    price: formatPrice(1600),
    note: `Mix 5 druhů • ${formatMultiplier(2, formatGrams(500))} krabička`,
    highlight: false,
  },
] as const;

export const CHRISTMAS_COOKIES: ChristmasCookie[] = [
  {
    id: 'arasidove-kosicky',
    name: 'Arašídové košíčky s čokoládou',
    ingredients:
      'Mandle, datle, kešu, 100% arašídové máslo, raw med, Maldonská mořská sůl, kokosový olej, kakao, arašídy.',
    allergens: [5, 8],
    photo: {
      src: '/images/cukrovi/arasidove-kosicky.webp',
      alt: 'Arašídové košíčky s čokoládou',
    },
  },
  {
    id: 'oriskove-rohlicky',
    name: 'Oříškové rohlíčky',
    ingredients:
      'Lískové ořechy, datle, vanilka, Maldonská mořská sůl, kokosový květový cukr, strouhaný kokos, raw med, kakao, kokosový olej.',
    allergens: [8],
    photo: {
      src: '/images/cukrovi/oriskove-rohlicky.webp',
      alt: 'Oříškové rohlíčky s čokoládovou polevou',
    },
  },
  {
    id: 'pistaciove-kornoutky',
    name: 'Pistáciové kornoutky s malinami',
    ingredients:
      'Pistácie, kešu, mandle, datle, maliny, raw med, citron, kokosový olej, dračí ovoce.',
    allergens: [8],
    photo: {
      src: '/images/cukrovi/pistaciove-kornoutky.webp',
      alt: 'Pistáciové kornoutky s malinovým krémem a pistáciemi',
    },
  },
  {
    id: 'karamelove-tartaletky',
    name: 'Karamelové tartaletky',
    ingredients:
      'Mandle, kokosový olej, bio javorový sirup, raw med, 100% arašídové máslo, vanilka, kakao, kokos.',
    allergens: [5, 8],
    note: 'Maliny na posypání podle aktuálního zdobení.',
    photo: {
      src: '/images/cukrovi/karamelove-tartaletky.webp',
      alt: 'Karamelové tartaletky zdobené hořkou čokoládou',
    },
  },
  {
    id: 'pernickove-orechy',
    name: 'Perníčkové ořechy',
    ingredients:
      'Pekanové ořechy, datle, skořice, kešu, raw med, perníkové koření, kokosový olej.',
    allergens: [8],
    photo: {
      src: '/images/cukrovi/pernickove-orechy.webp',
      alt: 'Perníčkové ořechy plněné krémem',
    },
  },
];

export const CHRISTMAS_BOX_GALLERY: ChristmasBoxItem[] = [
  {
    id: 'krabicka-300g',
    title: `Krabička ${formatGrams(300)}`,
    price: formatPrice(500),
    description: 'Kompaktní mix vánočního cukroví.',
    whatsappMessage: `Dobrý den, ráda bych si objednala krabičku ${formatGrams(300)} vánočního cukroví (${formatPrice(500)}).`,
    photo: {
      src: '/images/cukrovi/krabicka-300g.webp',
      alt: `Krabička ${formatGrams(300)} vánočního raw cukroví Rawtík`,
    },
  },
  {
    id: 'krabicka-500g',
    title: `Krabička ${formatGrams(500)}`,
    price: formatPrice(800),
    description: 'Nejoblíbenější varianta.',
    highlight: true,
    whatsappMessage: `Dobrý den, ráda bych si objednala krabičku ${formatGrams(500)} vánočního cukroví (${formatPrice(800)}).`,
    photo: {
      src: '/images/cukrovi/krabicka-500g.webp',
      alt: `Krabička ${formatGrams(500)} vánočního raw cukroví Rawtík`,
      objectPosition: '50% 65%',
    },
  },
  {
    id: 'krabicka-1000g',
    title: `Balení ${formatGrams(1000)}`,
    price: formatPrice(1600),
    description: `Štědrá nadílka (balíme do dvou ${formatGrams(500)} krabiček).`,
    whatsappMessage: `Dobrý den, ráda bych si objednala balení ${formatGrams(1000)} vánočního cukroví (${formatMultiplier(2, formatGrams(500))} za ${formatPrice(1600)}).`,
    photo: {
      src: '/images/cukrovi/krabicka-1000g.webp',
      alt: `Dvě otevřené ${formatGrams(500)} krabičky vánočního raw cukroví Rawtík (celkem ${formatGrams(1000)})`,
    },
  },
];

export const CAKE_PRICES = [
  { label: `Dort ${formatCm(18)}`, portions: '6–8 klínků', price: formatPrice(750) },
  { label: `Dort ${formatCm(24)}`, portions: '12 klínků', price: formatPrice(1200) },
  {
    label: 'Zdobení na přání',
    portions: 'pralinky a ovoce dle výběru, nápisy a čísla',
    price: formatPrice(100, '+'),
  },
] as const;

export const WHOLE_CAKES: WholeCake[] = [
  {
    id: 'malinovy',
    name: 'Malinový dort',
    category: 'ovocny',
    ingredients:
      'Mandle, datle, maliny, kešu, raw med, citrón, kokos, kokosový olej, pistácie, dračí ovoce.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/malinovy-24cm.webp',
        alt: `Malinový raw dort ${formatCm(24)}`,
        caption: `Malinový dort (${formatCm(24)})`,
      },
      {
        src: '/images/dorty/malinovy-18cm.webp',
        alt: `Malinový raw dort ${formatCm(18)}`,
        caption: `Malinový dort (${formatCm(18)})`,
      },
      {
        src: '/images/dorty/malinovy-klinek.webp',
        alt: 'Malinový raw dort – detail klínku',
        caption: 'Detail v řezu (klínek)',
      },
      {
        src: '/images/dorty/malinovy-velikonoce.webp',
        alt: 'Malinový raw dort – sváteční zdobení',
        caption: 'Ukázka svátečního zdobení',
      },
    ],
  },
  {
    id: 'boruvkovy',
    name: 'Borůvkový dort',
    category: 'ovocny',
    ingredients:
      'Kešu, mandle, datle, kakao, borůvky, raw med, citrón, kokos, kokosový olej.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/boruvkovy-nova-verze.webp',
        alt: 'Borůvkový raw dort s mramorováním a pralinkami',
        caption: 'Borůvkový dort',
      },
      {
        src: '/images/dorty/boruvkovy-2.webp',
        alt: 'Borůvkový raw dort – detail zdobení pralinkami',
        caption: 'Detail zdobení pralinkami',
      },
      {
        src: '/images/dorty/boruvkovy-3.webp',
        alt: 'Borůvkový raw dort – detail okraje a zdobení',
        caption: 'Borůvkový dort – detail',
      },
      {
        src: '/images/dorty/boruvkovy.webp',
        alt: 'Borůvkový raw dort – další varianta zdobení',
        caption: 'Další varianta zdobení',
      },
    ],
  },
  {
    id: 'mangovy',
    name: 'Mangový dort',
    category: 'ovocny',
    ingredients:
      'Kešu, datle, skořice, mango, raw med, citrón, kokos, kokosový olej.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/mangovy-1.webp',
        alt: 'Mangový raw dort zdobený pralinkami a lyofilizovaným ovocem',
        caption: 'Mangový dort',
      },
      {
        src: '/images/dorty/mangovy-2.webp',
        alt: 'Mangový raw dort – pohled z boku v krabičce',
        caption: 'Mangový dort – pohled z boku',
      },
      {
        src: '/images/dorty/mangovy.webp',
        alt: 'Mangový raw dort – další varianta zdobení',
        caption: 'Další varianta zdobení',
      },
    ],
  },
  {
    id: 'citronovy',
    name: 'Citrónový dort',
    category: 'ovocny',
    ingredients:
      'Kešu, datle, skořice, citrón, raw med, kokosový olej, kokos.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/citronovy-1.webp',
        alt: 'Citrónový raw dort zdobený citrusovými plátky a květy',
        caption: 'Citrónový dort',
      },
      {
        src: '/images/dorty/citronovy.webp',
        alt: 'Citrónový raw dort – další varianta zdobení',
        caption: 'Další varianta zdobení',
      },
      {
        src: '/images/dorty/citronovy-klinek.webp',
        alt: 'Citrónový raw dort – detail klínku',
        caption: 'Detail v řezu (klínek)',
      },
    ],
  },
  {
    id: 'visnovy',
    name: 'Višňový dort',
    category: 'ovocny',
    ingredients:
      'Mandle, datle, kakao, višně, kešu, kokosový olej, raw med, citrón, kokos.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/visnovy-1.webp',
        alt: 'Višňový raw dort',
        caption: 'Višňový dort',
      },
      {
        src: '/images/dorty/visnovy-2.webp',
        alt: 'Višňový raw dort – jiný pohled',
        caption: 'Višňový dort – detail',
      },
      {
        src: '/images/dorty/visnovy-cokolada.webp',
        alt: 'Višňový raw dort – varianta s čokoládou',
        caption: 'Varianta s čokoládou',
      },
    ],
  },
  {
    id: 'pomerancovy',
    name: 'Pomerančový dort',
    category: 'ovocny',
    ingredients:
      'Mandle, datle, kakao, pomeranč, kešu, kokosový olej, raw med, kokos, skořice.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/pomerancovy-1.webp',
        alt: 'Pomerančový raw dort zdobený pralinkami a citrusovými měsíčky',
        caption: 'Pomerančový dort',
      },
      {
        src: '/images/dorty/pomerancovy-2.webp',
        alt: 'Pomerančový raw dort s pomerančovou kůrou a kakaovými boby',
        caption: 'Pomerančový dort s pomerančovou kůrou',
      },
      {
        src: '/images/dorty/pomerancovy-3.webp',
        alt: 'Pomerančový raw dort – detail klínku na talířku',
        caption: 'Detail v řezu (klínek)',
      },
    ],
  },
  {
    id: 'slany-arasid-snickers',
    name: 'Slaný arašíd / Snickers dort',
    category: 'neovocny',
    ingredients:
      'Mandle, datle, kešu, arašídy, raw med, Maldonská mořská sůl, kokosový olej, kakao.',
    allergens: [5, 8],
    photos: [
      {
        src: '/images/dorty/snickers-1.webp',
        alt: 'Snickers raw dort',
        caption: 'Snickers varianta',
      },
      {
        src: '/images/dorty/slany-arasid-zdobeny.webp',
        alt: 'Slaný arašíd raw dort – zdobená verze',
        caption: 'Slaný arašíd – zdobený',
      },
      {
        src: '/images/dorty/slany-arasid-zakladni.webp',
        alt: 'Slaný arašíd raw dort – základní verze',
        caption: 'Slaný arašíd – základní verze',
      },
      {
        src: '/images/dorty/snickers-2.webp',
        alt: 'Snickers raw dort – druhý pohled',
        caption: 'Snickers – detail',
      },
      {
        src: '/images/dorty/snickers-klinek.webp',
        alt: 'Snickers raw dort – klínek',
        caption: 'Detail v řezu (klínek)',
      },
    ],
  },
  {
    id: 'cokoladovy',
    name: 'Čokoládový dort',
    category: 'neovocny',
    ingredients:
      'Mandle, kakao, datle, kešu, raw med, Maldonská mořská sůl, kokosový olej.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/cokoladovy-novy.webp',
        alt: 'Čokoládový raw dort s mramorováním a lyofilizovanými malinami',
        caption: 'Čokoládový dort',
      },
      {
        src: '/images/dorty/cokoladovy-1.webp',
        alt: 'Čokoládový raw dort – další varianta zdobení',
        caption: 'Další varianta zdobení',
      },
      {
        src: '/images/dorty/cokoladovy-2.webp',
        alt: 'Čokoládový raw dort – druhý pohled',
        caption: 'Čokoládový dort – detail',
      },
    ],
  },
  {
    id: 'misa',
    name: 'Míša dort',
    category: 'neovocny',
    ingredients:
      'Mandle, kokos, kakao, datle, kešu, citrón, jablečný ocet, raw med, kokosový olej.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/misa-novy-2.webp',
        alt: 'Míša raw dort s bílou vrstvou, čokoládovou polevou a pralinkami',
        caption: 'Míša dort',
      },
      {
        src: '/images/dorty/misa-novy-1.webp',
        alt: 'Míša raw dort – pohled shora na zdobení pralinkami a ovocem',
        caption: 'Míša dort – pohled shora',
      },
      {
        src: '/images/dorty/misa-dort.webp',
        alt: 'Míša raw dort – další varianta zdobení',
        caption: 'Další varianta zdobení',
      },
      {
        src: '/images/dorty/misa-klinek-1.webp',
        alt: 'Míša raw dort – klínek 1',
        caption: 'Detail v řezu',
      },
      {
        src: '/images/dorty/misa-klinek-2.webp',
        alt: 'Míša raw dort – klínek 2',
        caption: 'Klínek – druhý pohled',
      },
      {
        src: '/images/dorty/misa-klinek-3.webp',
        alt: 'Míša raw dort – klínek 3',
        caption: 'Servírování ke kávě',
      },
    ],
  },
  {
    id: 'makovy',
    name: 'Makový dezert',
    category: 'neovocny',
    ingredients:
      'Kešu, kokos, mák, datle, citrón, raw med, švestky, višně, mandle.',
    allergens: [8],
    photos: [
      {
        src: '/images/dorty/makovy-1.webp',
        alt: 'Makový raw dezert',
        caption: 'Makový dezert',
      },
      {
        src: '/images/dorty/makovy-2.webp',
        alt: 'Makový raw dezert – detail',
        caption: 'Makový dezert – detail',
      },
      {
        src: '/images/dorty/makovy-klinek.webp',
        alt: 'Makový raw dezert – klínek na talířku',
        caption: 'Detail v řezu (klínek)',
      },
    ],
  },
];

export const DESSERT_SLICE_PRICE = formatPrice(100);

export const DESSERT_SLICES: DessertSlice[] = [
  {
    id: 'snickers-slany-arasid',
    name: 'Snickers / Slaný arašíd',
    note: 'Mandle, datle, kešu, arašídy, raw med, Maldonská mořská sůl, kokosový olej, kakao.',
    allergens: [5, 8],
    photo: {
      src: '/images/dezerty/snickers-klinek.webp',
      alt: 'Klínek Snickers / Slaný arašíd',
    },
  },
  {
    id: 'makovy-dezert',
    name: 'Makový dezert',
    note: 'Kešu, kokos, mák, datle, citrón, raw med, švestky, višně, mandle.',
    allergens: [8],
    photo: {
      src: '/images/dezerty/makovy-klinek.webp',
      alt: 'Klínek Makového dezertu',
    },
  },
  {
    id: 'ovocny-dort',
    name: 'Ovocný dort (dle denní nabídky)',
    note: 'Aktuální ovocná příchuť z naší stálé nabídky (malinový, borůvkový, mangový, citrónový, višňový nebo pomerančový). Složení je stejné jako u celých dortů.',
    allergens: [8],
    photo: {
      src: '/images/dezerty/ovocny-klinek.webp',
      alt: 'Klínek ovocného raw dortu',
    },
  },
];
