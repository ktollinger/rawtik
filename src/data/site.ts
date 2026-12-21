import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Přepínač vánoční sezóny (po Vánocích změnit výchozí hodnotu na false, nebo přepsat přes env CHRISTMAS_SEASON=false) */
const CHRISTMAS_SEASON =
  process.env.CHRISTMAS_SEASON !== undefined
    ? process.env.CHRISTMAS_SEASON !== 'false'
    : true;

/** Přepínač vyprodání vánočního cukroví (sekce zůstane viditelná, ale objednávky jsou deaktivované) */
const CHRISTMAS_SOLD_OUT =
  process.env.CHRISTMAS_SOLD_OUT !== undefined
    ? process.env.CHRISTMAS_SOLD_OUT !== 'false'
    : true;

export const SITE = {
  brand: 'RAWTÍK',
  tagline: CHRISTMAS_SEASON
    ? 'Raw dorty & vánoční cukroví bez výčitek'
    : 'Raw dorty & dezerty bez výčitek',
  owner: 'Andrea Hrochová',
  ico: '87968657',
  location: 'Praha 7 – Holešovice',
  pickupPoint: 'Nádraží Holešovice',
  phoneDisplay: '+420 605 071 007',
  phoneShort: '605 071 007',
  phoneHref: 'tel:+420605071007',
  whatsappNumber: '420605071007',
  email: 'rawtik@seznam.cz',
  instagramHandle: '@rawtik_cz',
  instagramUrl: 'https://www.instagram.com/rawtik_cz/',
  orderNoticeDays: 2,
  christmasSeason: CHRISTMAS_SEASON,
  christmasSoldOut: CHRISTMAS_SOLD_OUT,
  christmasPickupNotice: CHRISTMAS_SOLD_OUT
    ? 'Cukroví pro letošní Vánoce je již kompletně vyprodané\u00a0🎄'
    : 'K vyzvednutí od 16.\u00a012. do 23.\u00a012.\u00a0🎄',
} as const;

const assetHashCache = new Map<string, string>();

function getPublicAssetHash(normalizedPath: string): string | null {
  if (import.meta.env.PROD && assetHashCache.has(normalizedPath)) {
    return assetHashCache.get(normalizedPath) ?? null;
  }
  try {
    const filePath = join(process.cwd(), 'public', normalizedPath);
    const hash = createHash('sha256').update(readFileSync(filePath)).digest('hex').slice(0, 8);
    if (import.meta.env.PROD) {
      assetHashCache.set(normalizedPath, hash);
    }
    return hash;
  } catch {
    return null;
  }
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') {
    return `${base}/`;
  }
  if (path.startsWith('#')) {
    return `${base}/${path}`;
  }
  const normalized = path.replace(/^\//, '');
  const fullPath = `${base}/${normalized}`;
  if (normalized.startsWith('images/')) {
    const hash = getPublicAssetHash(normalized);
    if (hash) {
      return `${fullPath}?v=${hash}`;
    }
  }
  return fullPath;
}

export function getWhatsAppUrl(prefillMessage: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(prefillMessage)}`;
}

const OFFER_NAV_CHILDREN = CHRISTMAS_SEASON
  ? [
      { label: '1. Vánoční cukroví', path: '/vanocni-cukrovi' },
      { label: '2. Celé dorty', path: '/cele-dorty' },
      { label: '3. Dezerty', path: '/dezerty' },
    ]
  : [
      { label: '1. Celé dorty', path: '/cele-dorty' },
      { label: '2. Dezerty', path: '/dezerty' },
    ];

export const NAV_ITEMS = [
  { label: 'Domů', path: '/' },
  { label: 'O nás', path: '/#o-nas' },
  {
    label: 'Nabídka a ceník',
    path: '/#nabidka',
    children: OFFER_NAV_CHILDREN,
  },
  { label: 'Jak objednat a převzetí', path: '/#jak-objednat' },
  { label: 'Kontakt', path: '/#kontakt' },
] as const;
