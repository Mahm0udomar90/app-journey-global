import surahs from '@/lib/surahs.json';

export const PAGE_COUNT = 604;

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  meccan: boolean;
  ayahs: number;
  page: number;
}

export const SURAHS: Surah[] = (surahs as [string, string, number, number, number][]).map(([name, englishName, meccan, ayahs, page], i) => ({
  number: i + 1,
  name,
  englishName,
  meccan: meccan === 1,
  ayahs,
  page,
}));

export type Ayah = readonly [surah: number, ayah: number];

/** Part of an ayah on one line. `ends`: the last word is the ayah's number mark */
type Segment = [surah: number, ayah: number, words: string[], ends: 0 | 1];
type Line = ['s' | 'b', number] | ['a', 0 | 1, Segment[]];

interface PageData {
  /** The page font's ascent and descent, for a font size of 1 */
  m: [number, number];
  l: Line[];
  /** The text of the page's ayahs, by "surah:ayah" */
  t: Record<string, string>;
}

const FILES = `${import.meta.env.BASE_URL}quran/`;
// Changes when the files do, so browsers don't keep old ones
const VERSION = '?v=1';

/** Every file a page needs, its tafsir included: what is saved for reading without internet */
export const pageFiles = (page: number) =>
  [
    `pages/${page}.json`,
    `tafsir/${page}.json`,
    `fonts/p${page}.woff2`,
    'fonts/surah-names.woff2',
    'ayah.webp',
    'basmala.webp',
    'surah.webp',
    page === 1 ? 'frame1.webp' : 'frame2.webp',
  ].map(path => `${FILES}${path}${VERSION}`);

const once = <T>(load: (key: string) => Promise<T>) => {
  const kept = new Map<string, Promise<T>>();
  return (key: string) => {
    let value = kept.get(key);
    if (!value) {
      value = load(key);
      kept.set(key, value);
      value.catch(() => kept.delete(key)); // so it can be tried again
    }
    return value;
  };
};

const json = async <T>(path: string): Promise<T> => {
  const response = await fetch(`${FILES}${path}${VERSION}`);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
};

const font = once(async (name: string) => {
  const face = new FontFace(`quran-${name}`, `url(${FILES}fonts/${name}.woff2${VERSION})`);
  await face.load();
  document.fonts.add(face);
});

const image = once(async (name: string) => {
  const img = new Image();
  img.src = `${FILES}${name}.webp${VERSION}`;
  await img.decode();
  return img;
});

export const loadTafsir = once((page: string) => json<Record<string, string>>(`tafsir/${page}.json`));

export interface LoadedPage extends PageData {
  number: number;
  images: Record<'ayah' | 'basmala' | 'surah' | 'frame', HTMLImageElement>;
}

export const loadPage = once(async (key: string): Promise<LoadedPage> => {
  const number = Number(key);
  const [data, ayah, basmala, surah, frame] = await Promise.all([
    json<PageData>(`pages/${key}.json`),
    image('ayah'),
    image('basmala'),
    image('surah'),
    image(number === 1 ? 'frame1' : 'frame2'),
    font(`p${key}`),
    font('surah-names'),
  ]);
  return { ...data, number, images: { ayah, basmala, surah, frame } };
});

// ── Drawing: the same rules and numbers as the app's page (MadaniPageView and MadaniPageLayout) ──

const TEXT = '#33281C';
const INK = '#1A1A1A';
const HIGHLIGHT = 'rgba(46,125,79,0.16)';
const BOLD = 0.008;
const BOLD_OFFSETS = [[0, 0], [-1, 0], [1, 0], [0, -0.6], [0, 0.6]];
const LINES = 15;

/** Where each word was drawn, to find the ayah under a tap */
export interface Placed {
  surah: number;
  ayah: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
}

const arabicNumber = (n: number) => String(n).replace(/\d/g, d => String.fromCharCode(0x660 + Number(d)));

const bounds = (c: CanvasRenderingContext2D, text: string) => {
  const m = c.measureText(text);
  return { width: m.width, height: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, middle: (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2 };
};

/** Draws text in the middle of a point, at the largest size that fits in a box */
const drawFitted = (c: CanvasRenderingContext2D, text: string, family: string, x: number, y: number, maxW: number, maxH: number, bold = 0) => {
  c.font = `${family.replace('$', '100px')}`;
  const at100 = bounds(c, text);
  const size = Math.min(maxW / Math.max(1, at100.width), maxH / Math.max(1, at100.height)) * 100;
  c.font = family.replace('$', `${size}px`);
  c.textAlign = 'center';
  const baseline = y - bounds(c, text).middle;
  c.fillText(text, x, baseline);
  if (bold) {
    c.lineWidth = size * bold;
    c.strokeText(text, x, baseline);
  }
};

const SERIF = 'bold $ "Noto Naskh Arabic", "Amiri", serif';
const SURAH_NAMES = '$ quran-surah-names';
const surahLigature = (surah: number) => `surah${String(surah).padStart(3, '0')}`;

/** The surah's frame: both ends keep their shape and the middle stretches */
const drawSurahName = (c: CanvasRenderingContext2D, page: LoadedPage, surah: number, x: number, width: number, center: number, grid: number) => {
  const img = page.images.surah;
  const height = grid * 1.2;
  const [x0, x1, x2, x3, y0, y1] = [7, 850, 1610, 2461, 23, 368];
  const scale = (height / (y1 - y0)) * Math.min(1, width / (((x1 - x0 + x3 - x2) * height) / (y1 - y0)));
  const left = (x1 - x0) * scale;
  const right = (x3 - x2) * scale;
  const top = center - height / 2;
  c.drawImage(img, x1, y0, x2 - x1, y1 - y0, x + left - 0.5, top, width - left - right + 1, height);
  c.drawImage(img, x0, y0, x1 - x0, y1 - y0, x, top, left, height);
  c.drawImage(img, x2, y0, x3 - x2, y1 - y0, x + width - right, top, right, height);

  c.fillStyle = c.strokeStyle = INK;
  drawFitted(c, surahLigature(surah), SURAH_NAMES, x + width / 2, center, width * 0.42, height * 0.74, 0.006);
  const circle = (cx: number, label: string, n: number) => {
    drawFitted(c, label, SERIF, cx, center - 0.11 * height, 172 * scale * 0.8, height * 0.22);
    drawFitted(c, arabicNumber(n), SERIF, cx, center + 0.13 * height, 172 * scale * 0.8, height * 0.22);
  };
  circle(x + width - (x3 - 1960) * scale, 'ترتيبها', surah);
  circle(x + (511 - x0) * scale, 'آياتها', SURAHS[surah - 1].ayahs);
};

const drawBasmala = (c: CanvasRenderingContext2D, page: LoadedPage, x: number, width: number, center: number, grid: number) => {
  const [sx, sy, sw, sh] = [56, 28, 2151, 396];
  const h = Math.min(grid * 1.05, (width * 0.8 * sh) / sw) * 0.82;
  const w = (h * sw) / sh;
  // The picture is a shape: it takes the colour of the text
  const scale = c.getTransform().a;
  const layer = document.createElement('canvas');
  layer.width = Math.max(1, Math.round(w * scale));
  layer.height = Math.max(1, Math.round(h * scale));
  const l = layer.getContext('2d')!;
  l.imageSmoothingQuality = 'high';
  l.drawImage(page.images.basmala, sx, sy, sw, sh, 0, 0, layer.width, layer.height);
  l.globalCompositeOperation = 'source-in';
  l.fillStyle = TEXT;
  l.fillRect(0, 0, layer.width, layer.height);
  c.drawImage(layer, x + (width - w) / 2, center - h / 2, w, h);
};

export const drawPage = (canvas: HTMLCanvasElement, page: LoadedPage, width: number, height: number, highlight: Ayah | null): Placed[] => {
  const ratio = Math.min(3, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const c = canvas.getContext('2d')!;
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  c.imageSmoothingQuality = 'high';
  c.direction = 'rtl';

  // The first two pages sit inside a decorated frame, with the surah's name in its top box
  const framed = page.number <= 2;
  let [x, y, w, h] = [14, 10, width - 28, height - 20];
  let lines = page.l;
  if (framed) {
    c.drawImage(page.images.frame, 0, 0, width, height);
    c.fillStyle = INK;
    drawFitted(c, surahLigature(page.number), SURAH_NAMES, width / 2, height * (0.03 + 0.053), width * 0.4 * 0.96, height * 0.106 * 0.8);
    [w, h, y] = [width * 0.91, height * 0.66, height * 0.17];
    x = (width - w) / 2;
    lines = lines.filter(line => line[0] !== 's');
  }

  const family = `quran-p${page.number}`;
  c.font = `100px ${family}`;
  const space = (c.measureText(' ').width || 25) / 100;
  const words = lines.map(line =>
    line[0] === 'a'
      ? line[2].flatMap(([surah, ayah, list, ends]) =>
          list.map((text, i) => ({ surah, ayah, text, width: c.measureText(text).width / 100, mark: ends === 1 && i === list.length - 1 })),
        )
      : [],
  );
  const natural = (i: number) => words[i].reduce((sum, word) => sum + word.width, 0) + space * Math.max(0, words[i].length - 1);
  const text = lines.map((_, i) => i).filter(i => words[i].length > 0);
  const full = text.filter(i => lines[i][1] !== 1);
  const longest = Math.max(...(full.length ? full : text).map(natural));

  const perPage = framed ? lines.length : LINES;
  const grid = h / perPage;
  const lineHeight = lines.length < perPage ? Math.min(h / lines.length, grid * 1.4) : grid;
  const size = Math.min(w / longest, lineHeight * 0.88);
  const blockTop = y + Math.max(0, h - lineHeight * lines.length) / 2;
  const [ascent, descent] = page.m;
  const placed: Placed[] = [];

  lines.forEach((line, i) => {
    const top = blockTop + i * lineHeight;
    const center = top + lineHeight / 2;
    if (line[0] === 's') return drawSurahName(c, page, line[1], x, w, center, grid);
    if (line[0] === 'b') return drawBasmala(c, page, x, w, center, grid);

    const list = words[i];
    const sum = list.reduce((total, word) => total + word.width * size, 0);
    const gaps = list.length - 1;
    const justify = line[1] !== 1 && gaps > 0 && sum + space * size * gaps <= w + 0.5;
    const gap = justify ? (w - sum) / gaps : space * size;
    let right = justify ? x + w : x + w - (w - sum - gap * gaps) / 2;
    const spots = list.map(word => {
      const spot = { surah: word.surah, ayah: word.ayah, left: right - word.width * size, right, top, bottom: top + lineHeight };
      right = spot.left - gap;
      return spot;
    });
    placed.push(...spots);

    const chosen = spots.filter(s => highlight && s.surah === highlight[0] && s.ayah === highlight[1]);
    if (chosen.length) {
      const l = Math.min(...chosen.map(s => s.left)) - 2;
      const r = Math.max(...chosen.map(s => s.right)) + 2;
      c.fillStyle = HIGHLIGHT;
      c.beginPath();
      c.roundRect(l, center - grid / 2 + 2, r - l, grid - 4, 6);
      c.fill();
    }

    const baseline = center + ((ascent - descent) / 2) * size;
    list.forEach((word, j) => {
      c.font = `${size}px ${family}`;
      c.textAlign = 'left';
      c.fillStyle = TEXT;
      const spot = spots[j];
      if (!word.mark) {
        for (const [dx, dy] of BOLD_OFFSETS) c.fillText(word.text, spot.left + dx * BOLD * size, baseline + dy * BOLD * size);
        return;
      }
      // The ayah's number, in the app's own mark, at the place and size of the font's
      const img = page.images.ayah;
      const m = bounds(c, word.text);
      const cx = (spot.left + spot.right) / 2;
      const cy = baseline + m.middle;
      const markH = Math.min(m.height * 1.05, (word.width * size * 1.15 * img.height) / img.width);
      const markW = (markH * img.width) / img.height;
      c.drawImage(img, cx - markW / 2, cy - markH / 2, markW, markH);
      c.fillStyle = '#000';
      drawFitted(c, arabicNumber(word.ayah), SERIF, cx, cy, markW * 0.62, markH * 0.34);
    });
  });
  return placed;
};

/** The ayah under a point: the same line, and the nearest word on it */
export const ayahAt = (placed: Placed[], x: number, y: number): Ayah | null => {
  const distance = (p: Placed) => Math.max(p.left - x, x - p.right, 0);
  const line = placed.filter(p => y >= p.top && y < p.bottom);
  if (!line.length) return null;
  const nearest = line.reduce((best, p) => (distance(p) < distance(best) ? p : best));
  return [nearest.surah, nearest.ayah];
};
