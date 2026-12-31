export const SITE = {
  name: "أكاديمية آية وحديث",
  tagline: "رتّل بوعي، واحفظ بإتقان",
  description:
    "أكاديمية آية وحديث: حصص فردية أونلاين في حفظ القرآن الكريم والتجويد مع معلمين مجازين بالسند، متابعة دقيقة وتقرير تقدم بعد كل حصة.",
  year: 2027,
};

export const TELEGRAM = "https://t.me/YahiaKaK";

export const CONTACT = {
  whatsapp: "",
  email: "",
};

export type Track = "حفظ" | "تجويد" | "مدمج";

export type PackageId =
  | "half-month"
  | "basic"
  | "premium"
  | "annual"
  | "annualPremium";

export type Pkg = {
  id: PackageId;
  name: string;
  tagline: string;
  track: Track;
  sessions: number;
  durationMinutes: number;
  hours: number;
  price: number;
  currency: string;
  featured?: boolean;
};

export type CountryCode =
  | "EG" | "LY" | "SA" | "AE" | "KW" | "QA" | "BH" | "OM"
  | "JO" | "IQ";

export type CountryInfo = {
  code: CountryCode;
  name: string;
  currency: string;
  currencyName: string;
  packages: Pkg[];
};

type PkgInput = Omit<Pkg, "currency">;

function withCurrency(currency: string, items: PkgInput[]): Pkg[] {
  return items.map((it) => ({ ...it, currency }));
}

const EG_PACKAGES: PkgInput[] = [
  {
    id: "half-month",
    name: "المخففة الشهرية",
    tagline: "4 حصص × 30 دقيقة — 2 ساعة",
    track: "حفظ",
    sessions: 4,
    durationMinutes: 30,
    hours: 2,
    price: 350,
  },
  {
    id: "basic",
    name: "الأساسية الشهرية",
    tagline: "4 حصص × 60 دقيقة — حفظ وتجويد — 4 ساعات",
    track: "مدمج",
    sessions: 4,
    durationMinutes: 60,
    hours: 4,
    price: 500,
    featured: true,
  },
  {
    id: "premium",
    name: "الممتازة الشهرية",
    tagline: "6 حصص × 60 دقيقة — حفظ وتجويد — 6 ساعات",
    track: "مدمج",
    sessions: 6,
    durationMinutes: 60,
    hours: 6,
    price: 850,
  },
  {
    id: "annual",
    name: "الاشتراك السنوي — الأساسية",
    tagline: "12 شهرًا من الباقة الأساسية — 48 ساعة",
    track: "مدمج",
    sessions: 48,
    durationMinutes: 60,
    hours: 48,
    price: 6000,
  },
  {
    id: "annualPremium",
    name: "الاشتراك السنوي — الممتازة",
    tagline: "12 شهرًا من الباقة الممتازة — 72 ساعة",
    track: "مدمج",
    sessions: 72,
    durationMinutes: 60,
    hours: 72,
    price: 8500,
  },
];

function monthly3(currency: string, prices: [number, number, number]): Pkg[] {
  const [half, basic, premium] = prices;
  return withCurrency(currency, [
    {
      id: "half-month",
      name: "المخففة الشهرية",
      tagline: "4 حصص × 30 دقيقة — 2 ساعة",
      track: "حفظ",
      sessions: 4,
      durationMinutes: 30,
      hours: 2,
      price: half,
    },
    {
      id: "basic",
      name: "الأساسية الشهرية",
      tagline: "4 حصص × 60 دقيقة — حفظ وتجويد — 4 ساعات",
      track: "مدمج",
      sessions: 4,
      durationMinutes: 60,
      hours: 4,
      price: basic,
      featured: true,
    },
    {
      id: "premium",
      name: "الممتازة الشهرية",
      tagline: "6 حصص × 60 دقيقة — حفظ وتجويد — 6 ساعات",
      track: "مدمج",
      sessions: 6,
      durationMinutes: 60,
      hours: 6,
      price: premium,
    },
  ]);
}

function annual2(currency: string, monthlyBasic: number, monthlyPremium: number): Pkg[] {
  return withCurrency(currency, [
    {
      id: "annual",
      name: "الاشتراك السنوي — الأساسية",
      tagline: "12 شهرًا من الباقة الأساسية — 48 ساعة",
      track: "مدمج",
      sessions: 48,
      durationMinutes: 60,
      hours: 48,
      price: monthlyBasic * 12,
    },
    {
      id: "annualPremium",
      name: "الاشتراك السنوي — الممتازة",
      tagline: "12 شهرًا من الباقة الممتازة — 72 ساعة",
      track: "مدمج",
      sessions: 72,
      durationMinutes: 60,
      hours: 72,
      price: monthlyPremium * 12,
    },
  ]);
}

export const COUNTRIES: CountryInfo[] = [
  {
    code: "EG",
    name: "مصر",
    currency: "ج.م",
    currencyName: "جنيه مصري",
    packages: [...withCurrency("EGP", EG_PACKAGES)],
  },
  {
    code: "LY",
    name: "ليبيا",
    currency: "د.ل",
    currencyName: "دينار ليبي",
    packages: [...withCurrency("LYD", EG_PACKAGES)],
  },
  {
    code: "SA",
    name: "السعودية",
    currency: "ر.س",
    currencyName: "ريال سعودي",
    packages: [...monthly3("SAR", [55, 110, 160]), ...annual2("SAR", 110, 160)],
  },
  {
    code: "AE",
    name: "الإمارات",
    currency: "د.إ",
    currencyName: "درهم إماراتي",
    packages: [...monthly3("AED", [55, 110, 160]), ...annual2("AED", 110, 160)],
  },
  {
    code: "QA",
    name: "قطر",
    currency: "ر.ق",
    currencyName: "ريال قطري",
    packages: [...monthly3("QAR", [55, 110, 160]), ...annual2("QAR", 110, 160)],
  },
  {
    code: "KW",
    name: "الكويت",
    currency: "د.ك",
    currencyName: "دينار كويتي",
    packages: [...monthly3("KWD", [4.5, 9, 13.5]), ...annual2("KWD", 9, 13.5)],
  },
  {
    code: "OM",
    name: "عُمان",
    currency: "ر.ع",
    currencyName: "ريال عماني",
    packages: [...monthly3("OMR", [5.5, 11, 16]), ...annual2("OMR", 11, 16)],
  },
  {
    code: "BH",
    name: "البحرين",
    currency: "د.ب",
    currencyName: "دينار بحريني",
    packages: [...monthly3("BHD", [5.5, 11, 16]), ...annual2("BHD", 11, 16)],
  },
  {
    code: "JO",
    name: "الأردن",
    currency: "د.أ",
    currencyName: "دينار أردني",
    packages: [...monthly3("JOD", [8, 16, 24]), ...annual2("JOD", 16, 24)],
  },
  {
    code: "IQ",
    name: "العراق",
    currency: "د.ع",
    currencyName: "دينار عراقي",
    packages: [...monthly3("IQD", [15000, 30000, 45000]), ...annual2("IQD", 30000, 45000)],
  },
];

export const EGYPT_PACKAGES = COUNTRIES.find((c) => c.code === "EG")!.packages;

export function packagePrice(p: Pkg): string {
  return new Intl.NumberFormat("en-US").format(p.price);
}
// rebuild trigger Thu Dec 31 16:09:51 EST 2026
