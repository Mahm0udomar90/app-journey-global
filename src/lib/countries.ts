import type { Lang } from '@/lib/i18n';
import type { City } from '@/lib/ramadan';
import { zoneInfo } from '@/lib/zones';

export interface Country {
  code: string;
  name: Record<Lang, string>;
  arab: boolean;
  /** The first city of each time zone is the one shown to visitors from there */
  cities: City[];
}

type Row = [ar: string, en: string, lat: number, lng: number, timeZone?: string];

const country = (code: string, ar: string, en: string, timeZone: string, rows: Row[], arab = false): Country => ({
  code,
  name: { ar, en },
  arab,
  cities: rows.map(([cityAr, cityEn, lat, lng, zone]) => ({
    slug: cityEn.toLowerCase().replace(/[^a-z]+/g, '-'),
    name: { ar: `${cityAr}، ${ar}`, en: `${cityEn}, ${en}` },
    shortName: { ar: cityAr, en: cityEn },
    lat,
    lng,
    timeZone: zone ?? timeZone,
    country: code,
  })),
});

export const COUNTRIES: Country[] = [
  country('SA', 'السعودية', 'Saudi Arabia', 'Asia/Riyadh', [
    ['الرياض', 'Riyadh', 24.7136, 46.6753], ['مكة المكرمة', 'Makkah', 21.4225, 39.8262], ['المدينة المنورة', 'Madinah', 24.4672, 39.6112],
    ['جدة', 'Jeddah', 21.5433, 39.1728], ['الدمام', 'Dammam', 26.4207, 50.0888], ['الطائف', 'Taif', 21.2703, 40.4158],
    ['تبوك', 'Tabuk', 28.3838, 36.555], ['بريدة', 'Buraidah', 26.326, 43.975], ['أبها', 'Abha', 18.2164, 42.5053],
    ['حائل', 'Hail', 27.5114, 41.7208], ['جازان', 'Jazan', 16.8892, 42.5511], ['نجران', 'Najran', 17.4917, 44.1322],
  ], true),
  country('AE', 'الإمارات', 'United Arab Emirates', 'Asia/Dubai', [
    ['دبي', 'Dubai', 25.2048, 55.2708], ['أبوظبي', 'Abu Dhabi', 24.4539, 54.3773], ['الشارقة', 'Sharjah', 25.3463, 55.4209], ['العين', 'Al Ain', 24.2075, 55.7447],
  ], true),
  country('KW', 'الكويت', 'Kuwait', 'Asia/Kuwait', [['مدينة الكويت', 'Kuwait City', 29.3759, 47.9774]], true),
  country('QA', 'قطر', 'Qatar', 'Asia/Qatar', [['الدوحة', 'Doha', 25.2854, 51.531]], true),
  country('BH', 'البحرين', 'Bahrain', 'Asia/Bahrain', [['المنامة', 'Manama', 26.2285, 50.586]], true),
  country('OM', 'عُمان', 'Oman', 'Asia/Muscat', [['مسقط', 'Muscat', 23.588, 58.3829], ['صلالة', 'Salalah', 17.0151, 54.0924]], true),
  country('YE', 'اليمن', 'Yemen', 'Asia/Aden', [['صنعاء', 'Sanaa', 15.3694, 44.191], ['عدن', 'Aden', 12.7855, 45.0187], ['تعز', 'Taiz', 13.5795, 44.0209]], true),
  country('IQ', 'العراق', 'Iraq', 'Asia/Baghdad', [
    ['بغداد', 'Baghdad', 33.3152, 44.3661], ['البصرة', 'Basra', 30.5085, 47.7804], ['الموصل', 'Mosul', 36.34, 43.13], ['أربيل', 'Erbil', 36.1911, 44.0092],
  ], true),
  country('JO', 'الأردن', 'Jordan', 'Asia/Amman', [['عمّان', 'Amman', 31.9539, 35.9106], ['إربد', 'Irbid', 32.5556, 35.85], ['العقبة', 'Aqaba', 29.532, 35.0063]], true),
  country('PS', 'فلسطين', 'Palestine', 'Asia/Hebron', [
    ['القدس', 'Jerusalem', 31.7683, 35.2137, 'Asia/Jerusalem'], ['غزة', 'Gaza', 31.5017, 34.4668, 'Asia/Gaza'], ['رام الله', 'Ramallah', 31.9038, 35.2034], ['الخليل', 'Hebron', 31.5326, 35.0998], ['نابلس', 'Nablus', 32.2211, 35.2544],
  ], true),
  country('SY', 'سوريا', 'Syria', 'Asia/Damascus', [['دمشق', 'Damascus', 33.5138, 36.2765], ['حلب', 'Aleppo', 36.2021, 37.1343], ['حمص', 'Homs', 34.7324, 36.7137]], true),
  country('LB', 'لبنان', 'Lebanon', 'Asia/Beirut', [['بيروت', 'Beirut', 33.8938, 35.5018], ['طرابلس', 'Tripoli', 34.4367, 35.8497]], true),
  country('LY', 'ليبيا', 'Libya', 'Africa/Tripoli', [['طرابلس', 'Tripoli', 32.8872, 13.1913], ['بنغازي', 'Benghazi', 32.1167, 20.0667], ['مصراتة', 'Misrata', 32.3754, 15.0925]], true),
  country('SD', 'السودان', 'Sudan', 'Africa/Khartoum', [['الخرطوم', 'Khartoum', 15.5007, 32.5599], ['بورتسودان', 'Port Sudan', 19.6158, 37.2164]], true),
  country('TN', 'تونس', 'Tunisia', 'Africa/Tunis', [['تونس العاصمة', 'Tunis', 36.8065, 10.1815], ['صفاقس', 'Sfax', 34.7406, 10.7603]], true),
  country('DZ', 'الجزائر', 'Algeria', 'Africa/Algiers', [
    ['الجزائر العاصمة', 'Algiers', 36.7538, 3.0588], ['وهران', 'Oran', 35.6987, -0.6349], ['قسنطينة', 'Constantine', 36.365, 6.6147],
  ], true),
  country('MA', 'المغرب', 'Morocco', 'Africa/Casablanca', [
    ['الدار البيضاء', 'Casablanca', 33.5731, -7.5898], ['الرباط', 'Rabat', 34.0209, -6.8416], ['مراكش', 'Marrakesh', 31.6295, -7.9811], ['فاس', 'Fes', 34.0181, -5.0078], ['طنجة', 'Tangier', 35.7595, -5.834],
  ], true),
  country('MR', 'موريتانيا', 'Mauritania', 'Africa/Nouakchott', [['نواكشوط', 'Nouakchott', 18.0735, -15.9582]], true),
  country('SO', 'الصومال', 'Somalia', 'Africa/Mogadishu', [['مقديشو', 'Mogadishu', 2.0469, 45.3182]], true),
  country('DJ', 'جيبوتي', 'Djibouti', 'Africa/Djibouti', [['مدينة جيبوتي', 'Djibouti City', 11.5721, 43.1456]], true),
  country('KM', 'جزر القمر', 'Comoros', 'Indian/Comoro', [['موروني', 'Moroni', -11.7172, 43.2473]], true),

  country('TR', 'تركيا', 'Türkiye', 'Europe/Istanbul', [['إسطنبول', 'Istanbul', 41.0082, 28.9784], ['أنقرة', 'Ankara', 39.9334, 32.8597], ['إزمير', 'Izmir', 38.4237, 27.1428]]),
  country('PK', 'باكستان', 'Pakistan', 'Asia/Karachi', [['كراتشي', 'Karachi', 24.8607, 67.0011], ['لاهور', 'Lahore', 31.5204, 74.3587], ['إسلام آباد', 'Islamabad', 33.6844, 73.0479]]),
  country('IN', 'الهند', 'India', 'Asia/Kolkata', [['نيودلهي', 'New Delhi', 28.6139, 77.209], ['مومباي', 'Mumbai', 19.076, 72.8777], ['حيدر آباد', 'Hyderabad', 17.385, 78.4867], ['كولكاتا', 'Kolkata', 22.5726, 88.3639]]),
  country('BD', 'بنغلاديش', 'Bangladesh', 'Asia/Dhaka', [['دكا', 'Dhaka', 23.8103, 90.4125], ['شيتاغونغ', 'Chattogram', 22.3569, 91.7832]]),
  country('AF', 'أفغانستان', 'Afghanistan', 'Asia/Kabul', [['كابل', 'Kabul', 34.5553, 69.2075]]),
  country('IR', 'إيران', 'Iran', 'Asia/Tehran', [['طهران', 'Tehran', 35.6892, 51.389], ['مشهد', 'Mashhad', 36.2605, 59.6168]]),
  country('ID', 'إندونيسيا', 'Indonesia', 'Asia/Jakarta', [['جاكرتا', 'Jakarta', -6.2088, 106.8456], ['سورابايا', 'Surabaya', -7.2575, 112.7521], ['ماكاسار', 'Makassar', -5.1477, 119.4327, 'Asia/Makassar']]),
  country('MY', 'ماليزيا', 'Malaysia', 'Asia/Kuala_Lumpur', [['كوالالمبور', 'Kuala Lumpur', 3.139, 101.6869], ['كوتشينغ', 'Kuching', 1.5535, 110.3593, 'Asia/Kuching']]),
  country('SG', 'سنغافورة', 'Singapore', 'Asia/Singapore', [['سنغافورة', 'Singapore', 1.3521, 103.8198]]),
  country('NG', 'نيجيريا', 'Nigeria', 'Africa/Lagos', [['لاغوس', 'Lagos', 6.5244, 3.3792], ['أبوجا', 'Abuja', 9.0765, 7.3986], ['كانو', 'Kano', 12.0022, 8.592]]),
  country('SN', 'السنغال', 'Senegal', 'Africa/Dakar', [['داكار', 'Dakar', 14.7167, -17.4677]]),
  country('KE', 'كينيا', 'Kenya', 'Africa/Nairobi', [['نيروبي', 'Nairobi', -1.2921, 36.8219]]),
  country('ET', 'إثيوبيا', 'Ethiopia', 'Africa/Addis_Ababa', [['أديس أبابا', 'Addis Ababa', 9.03, 38.74]]),
  country('ZA', 'جنوب أفريقيا', 'South Africa', 'Africa/Johannesburg', [['جوهانسبرغ', 'Johannesburg', -26.2041, 28.0473], ['كيب تاون', 'Cape Town', -33.9249, 18.4241]]),
  country('GB', 'المملكة المتحدة', 'United Kingdom', 'Europe/London', [['لندن', 'London', 51.5074, -0.1278], ['برمنغهام', 'Birmingham', 52.4862, -1.8904], ['مانشستر', 'Manchester', 53.4808, -2.2426], ['غلاسكو', 'Glasgow', 55.8642, -4.2518]]),
  country('IE', 'أيرلندا', 'Ireland', 'Europe/Dublin', [['دبلن', 'Dublin', 53.3498, -6.2603]]),
  country('FR', 'فرنسا', 'France', 'Europe/Paris', [['باريس', 'Paris', 48.8566, 2.3522], ['مرسيليا', 'Marseille', 43.2965, 5.3698], ['ليون', 'Lyon', 45.764, 4.8357]]),
  country('DE', 'ألمانيا', 'Germany', 'Europe/Berlin', [['برلين', 'Berlin', 52.52, 13.405], ['هامبورغ', 'Hamburg', 53.5511, 9.9937], ['ميونخ', 'Munich', 48.1351, 11.582], ['فرانكفورت', 'Frankfurt', 50.1109, 8.6821], ['كولونيا', 'Cologne', 50.9375, 6.9603]]),
  country('NL', 'هولندا', 'Netherlands', 'Europe/Amsterdam', [['أمستردام', 'Amsterdam', 52.3676, 4.9041]]),
  country('BE', 'بلجيكا', 'Belgium', 'Europe/Brussels', [['بروكسل', 'Brussels', 50.8503, 4.3517]]),
  country('IT', 'إيطاليا', 'Italy', 'Europe/Rome', [['روما', 'Rome', 41.9028, 12.4964], ['ميلانو', 'Milan', 45.4642, 9.19]]),
  country('ES', 'إسبانيا', 'Spain', 'Europe/Madrid', [['مدريد', 'Madrid', 40.4168, -3.7038], ['برشلونة', 'Barcelona', 41.3874, 2.1686]]),
  country('CH', 'سويسرا', 'Switzerland', 'Europe/Zurich', [['زيورخ', 'Zurich', 47.3769, 8.5417], ['جنيف', 'Geneva', 46.2044, 6.1432]]),
  country('AT', 'النمسا', 'Austria', 'Europe/Vienna', [['فيينا', 'Vienna', 48.2082, 16.3738]]),
  country('SE', 'السويد', 'Sweden', 'Europe/Stockholm', [['ستوكهولم', 'Stockholm', 59.3293, 18.0686], ['مالمو', 'Malmo', 55.605, 13.0038], ['غوتنبرغ', 'Gothenburg', 57.7089, 11.9746]]),
  country('NO', 'النرويج', 'Norway', 'Europe/Oslo', [['أوسلو', 'Oslo', 59.9139, 10.7522]]),
  country('DK', 'الدنمارك', 'Denmark', 'Europe/Copenhagen', [['كوبنهاغن', 'Copenhagen', 55.6761, 12.5683]]),
  country('GR', 'اليونان', 'Greece', 'Europe/Athens', [['أثينا', 'Athens', 37.9838, 23.7275]]),
  country('BA', 'البوسنة والهرسك', 'Bosnia and Herzegovina', 'Europe/Sarajevo', [['سراييفو', 'Sarajevo', 43.8563, 18.4131]]),
  country('RU', 'روسيا', 'Russia', 'Europe/Moscow', [['موسكو', 'Moscow', 55.7558, 37.6173], ['قازان', 'Kazan', 55.7963, 49.1088]]),
  country('US', 'الولايات المتحدة', 'United States', 'America/New_York', [
    ['نيويورك', 'New York', 40.7128, -74.006], ['واشنطن', 'Washington DC', 38.9072, -77.0369], ['ديترويت', 'Detroit', 42.3314, -83.0458, 'America/Detroit'],
    ['شيكاغو', 'Chicago', 41.8781, -87.6298, 'America/Chicago'], ['هيوستن', 'Houston', 29.7604, -95.3698, 'America/Chicago'], ['دالاس', 'Dallas', 32.7767, -96.797, 'America/Chicago'],
    ['دنفر', 'Denver', 39.7392, -104.9903, 'America/Denver'], ['فينيكس', 'Phoenix', 33.4484, -112.074, 'America/Phoenix'], ['لوس أنجلوس', 'Los Angeles', 34.0522, -118.2437, 'America/Los_Angeles'],
  ]),
  country('CA', 'كندا', 'Canada', 'America/Toronto', [
    ['تورونتو', 'Toronto', 43.6532, -79.3832], ['مونتريال', 'Montreal', 45.5019, -73.5674], ['أوتاوا', 'Ottawa', 45.4215, -75.6972], ['كالغاري', 'Calgary', 51.0447, -114.0719, 'America/Edmonton'], ['فانكوفر', 'Vancouver', 49.2827, -123.1207, 'America/Vancouver'],
  ]),
  country('BR', 'البرازيل', 'Brazil', 'America/Sao_Paulo', [['ساو باولو', 'Sao Paulo', -23.5505, -46.6333]]),
  country('AU', 'أستراليا', 'Australia', 'Australia/Sydney', [['سيدني', 'Sydney', -33.8688, 151.2093], ['ملبورن', 'Melbourne', -37.8136, 144.9631, 'Australia/Melbourne'], ['بيرث', 'Perth', -31.9523, 115.8613, 'Australia/Perth']]),
];

export const countryName = (code: string, lang: Lang) => {
  if (code === 'EG') return lang === 'ar' ? 'مصر' : 'Egypt';
  const known = COUNTRIES.find(c => c.code === code);
  return known?.name[lang] ?? new Intl.DisplayNames([lang], { type: 'region' }).of(code) ?? code;
};

export const deviceTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

/** The visitor's country, from their device's time zone: no permission and no request to any server */
export const deviceCountry = () => {
  const timeZone = deviceTimeZone();
  // Jerusalem's phones use this zone; its city is listed under Palestine
  return timeZone === 'Asia/Jerusalem' ? 'PS' : zoneInfo(timeZone)?.country;
};

/** The main city of the visitor's country and time zone. Null in Egypt, or when the time zone says nothing about the place. */
export const visitorPlace = (): City | null => {
  const timeZone = deviceTimeZone();
  const code = deviceCountry();
  if (!code || code === 'EG') return null;
  const cities = COUNTRIES.find(c => c.code === code)?.cities ?? [];
  const match = cities.find(c => c.timeZone === timeZone);
  if (match) return match;
  const zone = zoneInfo(timeZone);
  if (!zone) return null;
  // One listed time zone only: an older name of the same zone, such as Asia/Calcutta
  if (cities.length > 0 && cities.every(c => c.timeZone === cities[0].timeZone)) return { ...cities[0], timeZone };
  const name = { ar: countryName(code, 'ar'), en: countryName(code, 'en') };
  return { slug: code.toLowerCase(), name, shortName: name, lat: zone.lat, lng: zone.lng, timeZone, country: code };
};
