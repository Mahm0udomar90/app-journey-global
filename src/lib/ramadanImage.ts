import type { Ramadan } from '@/lib/hijri';
import type { Lang } from '@/lib/i18n';
import { COLUMNS, type City, type RamadanDay } from '@/lib/ramadan';
import { ramadanText } from '@/lib/ramadanText';

const W = 1080;
const H = 1920;
const GOLD = '#E6C25A';

const loadLogo = () =>
  new Promise<HTMLImageElement | null>(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = `${import.meta.env.BASE_URL}icon-192.png`;
  });

/** Draws the full month as a 1080×1920 PNG, the size of a phone story */
export const drawTimetable = async (city: City, days: RamadanDay[], lang: Lang, ramadan: Ramadan): Promise<Blob> => {
  const tr = ramadanText[lang];
  const rtl = lang === 'ar';
  const face = rtl ? 'Amiri, serif' : 'Inter, sans-serif';
  const sample = rtl ? 'إمساكية رمضان' : 'Ramadan';
  const [logo] = await Promise.all([
    loadLogo(),
    ...[`700 40px ${face}`, `400 40px ${face}`, '600 26px Inter', '700 26px Inter'].map(f => document.fonts.load(f, sample + '0123').catch(() => [])),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d')!;
  c.textBaseline = 'middle';

  const text = (value: string, x: number, y: number, font: string, color: string | CanvasGradient, align: CanvasTextAlign = 'center', maxWidth = W - 120) => {
    c.font = font;
    c.fillStyle = color;
    c.textAlign = align;
    c.direction = rtl ? 'rtl' : 'ltr';
    c.fillText(value, x, y, maxWidth);
  };
  const box = (x: number, y: number, w: number, h: number, r: number) => {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  };

  // Night background
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#0C2433');
  sky.addColorStop(0.5, '#081820');
  sky.addColorStop(1, '#050F14');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    c.globalAlpha = 0.2 + ((i * 37) % 50) / 100;
    c.fillStyle = '#FFE9A8';
    c.beginPath();
    c.arc((i * 397) % W, (i * 211) % 330, 1 + (i % 3) * 0.7, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;
  c.strokeStyle = GOLD;
  c.lineWidth = 3;
  box(22, 22, W - 44, H - 44, 36);
  c.stroke();

  // Heading
  if (logo) {
    c.save();
    box(W / 2 - 50, 48, 100, 100, 24);
    c.clip();
    c.drawImage(logo, W / 2 - 50, 48, 100, 100);
    c.restore();
  }
  const gold = c.createLinearGradient(0, 160, 0, 260);
  gold.addColorStop(0, '#FFE98A');
  gold.addColorStop(1, '#C9A227');
  text(`${tr.title} ${tr.years(ramadan)}`, W / 2, 205, `700 ${rtl ? 66 : 56}px ${face}`, gold);
  text(`${city.name[lang]}  •  ${tr.imageMonths(ramadan)}`, W / 2, 282, `700 ${rtl ? 40 : 34}px ${face}`, '#EEF1EA');

  // Table
  const left = 48;
  const width = W - 96;
  const top = 330;
  const headHeight = 56;
  const rowHeight = 45;
  const dayWidth = 236;
  const columnWidth = (width - dayWidth) / COLUMNS.length;
  const centre = (i: number) => {
    const offset = dayWidth + columnWidth * (i + 0.5);
    return rtl ? left + width - offset : left + offset;
  };
  const start = rtl ? left + width - 16 : left + 16;
  const startAlign: CanvasTextAlign = rtl ? 'right' : 'left';

  c.fillStyle = GOLD;
  box(left, top, width, headHeight, 14);
  c.fill();
  text(tr.ramadan, start, top + headHeight / 2, `700 ${rtl ? 28 : 24}px ${face}`, '#1A1405', startAlign);
  COLUMNS.forEach((column, i) => text(tr.columns[column], centre(i), top + headHeight / 2, `700 ${rtl ? 28 : 22}px ${face}`, '#1A1405'));

  days.forEach((day, i) => {
    const y = top + headHeight + 6 + i * rowHeight;
    const middle = y + rowHeight / 2;
    if (i % 2 === 0) {
      c.fillStyle = 'rgba(255,255,255,0.055)';
      box(left, y, width, rowHeight, 10);
      c.fill();
    }
    text(String(day.day), start + (rtl ? -18 : 18), middle, '700 26px Inter, sans-serif', GOLD);
    text(day.weekday, start + (rtl ? -50 : 50), middle, `400 ${rtl ? 26 : 22}px ${face}`, '#EEF1EA', startAlign);
    c.direction = 'ltr';
    text(day.date, rtl ? left + width - dayWidth + 34 : left + dayWidth - 34, middle, '400 21px Inter, sans-serif', '#A9BBC2');
    COLUMNS.forEach((column, k) => {
      const key = column === 'fajr' || column === 'maghrib';
      text(day.times[column], centre(k), middle, `${key ? 700 : 500} 25px Inter, sans-serif`, key ? '#FFE08A' : '#E4EAEC');
    });
  });

  // Footer
  const footer = top + headHeight + 6 + 30 * rowHeight + 30;
  text(tr.imageNote, W / 2, footer, `400 ${rtl ? 25 : 21}px ${face}`, '#B9C8CE');
  text(city.timeZone ? tr.imageAbroad : tr.imageMethod, W / 2, footer + 34, `400 ${rtl ? 23 : 20}px ${face}`, '#93A6AE');
  text(`${tr.imageApp}  •  sukunpray.com`, W / 2, footer + 78, `700 ${rtl ? 34 : 30}px ${face}`, GOLD);

  return new Promise((resolve, reject) =>
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('The timetable image is empty'))), 'image/png'),
  );
};
