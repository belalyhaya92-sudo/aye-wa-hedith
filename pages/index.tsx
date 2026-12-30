import Link from "next/link";
import Head from "next/head";
import Layout from "../components/Layout";
import { COUNTRIES, packagePrice, TELEGRAM } from "../lib/config";

const FEATURES = [
  {
    title: "إتقان",
    text: "لا ننتقل للمستوى الجديد إلا بعد إتقان المستوى الحالي بمراجعة وتثبيت.",
    icon: "M12 12a4 4 0 100-8 4 4 0 000 8zm0 0c-4 0-7 2-7 5v2h14v-2c0-3-3-5-7-5z",
  },
  {
    title: "تيسير",
    text: "مواعيد مرنة تناسب مصر والخليج والشام، مع تذكير تلقائي قبل كل حصة.",
    icon: "M12 5a7 7 0 100 14 7 7 0 000-14zm0 3v4l3 2",
  },
  {
    title: "أصالة",
    text: "نقل مباشر من معلمين مجازين بالسند المتصل إلى النبي ﷺ، برواية حفص عن عاصم.",
    icon: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
  },
];

const STEPS = [
  { n: "1", title: "احجز تجربتك", text: "حصة تجريبية 30 دقيقة مجانية: تشخيص مستواك، عينة من المنهج، وخطة مقترحة تناسبك." },
  { n: "2", title: "اختر باقتك", text: "باقات واضحة بالساعات والأسعار، تناسب كل الأعمار من 5 سنوات للبالغين، بجميع العملات العربية." },
  { n: "3", title: "ابدأ رحلتك", text: "معلم مجاز بالسند، موعد ثابت أسبوعي، وتقرير تقدم مفصل يصلك على التليجرام بعد كل حصة." },
];

const HOME_COUNTRIES = ["EG", "SA", "AE"].map((c) => COUNTRIES.find((x) => x.code === c)!);

const FLAG: Record<string, string> = { EG: "🇪🇬", SA: "🇸🇦", AE: "🇦🇪" };

export default function Home() {
  return (
    <Layout>
      <Head>
        <meta name="google-site-verification" content="aYhJw8voy8YhZW9eQoXmDU3YM86matn3GyATMDLmYjU" />
      </Head>
      {/* JSON-LD for homepage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "أكاديمية آية وحديث - حفظ القرآن والتجويد أونلاين",
            "description": "أكاديمية آية وحديث: حصص فردية أونلاين في حفظ القرآن الكريم والتجويد برواية حفص عن عاصم مع معلمين مجازين بالسند. متابعة دقيقة، تقارير أسبوعية، حصة تجريبية مجانية.",
            "url": "https://aye-wa-hedith.vercel.app",
            "inLanguage": "ar-SA",
            "potentialAction": {
              "@type": "ReserveAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://t.me/YahiaKaK",
                "actionPlatform": ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"]
              },
              "name": "احجز حصة تجريبية مجانية"
            }
          })
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-calm/40 via-cream to-cream" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-32 text-center">
          <span className="inline-block rounded-full bg-highlight/15 px-4 py-1 text-xs font-bold tracking-widest text-base-brown uppercase">
            أكاديمية آية وحديث
          </span>
          <h1 id="hero-title" className="mt-5 font-amiri text-4xl leading-tight text-base-brown md:text-6xl">
            رتّل بوعي، واحفظ بإتقان
            <br />
            <span className="text-highlight">حصص فردية أونلاين</span> لكل الأعمار.
          </h1>
          <p className="mt-6 text-lg text-secondary-text max-w-2xl mx-auto">
            أكاديمية آية وحديث: حفظ القرآن الكريم والتجويد برواية حفص عن عاصم مع معلمين مجازين بالسند المتصل.
            متابعة دقيقة، تقارير أسبوعية على التليجرام، مواعيد مرنة تناسب ٩ دول عربية.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-highlight px-10 py-3.5 text-lg font-bold text-white shadow-lg transition hover:bg-base-brown"
            >
              ابدأ رحلتك — حصة تجريبية مجانية
            </a>
            <Link
              href="/packages"
              className="rounded-full border-2 border-base-brown px-10 py-3.5 text-lg font-bold text-base-brown transition hover:bg-base-brown hover:text-cream"
            >
              استكشف برامجنا وباقاتنا
            </Link>
          </div>
          <p className="mt-4 text-sm text-secondary-text">
            متاح في: مصر 🇪🇬 • السعودية 🇸🇦 • الإمارات 🇦🇪 • الكويت 🇰🇼 • قطر 🇶🇦 • عُمان 🇴🇲 • البحرين 🇧🇭 • الأردن 🇯🇴 • العراق 🇮🇶
          </p>
        </div>
      </section>

      {/* Value grid */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="features-title">
        <h2 id="features-title" className="sr-only">مميزات أكاديمية آية وحديث</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {FEATURES.map((f) => (
            <article
              key={f.title}
              className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-calm">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#C08950" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={f.icon} />
                </svg>
              </div>
              <h3 className="mb-2 font-amiri text-xl text-base-brown">{f.title}</h3>
              <p className="text-secondary-text">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Packages preview */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="packages-title">
        <h2 id="packages-title" className="text-center font-amiri text-3xl text-base-brown md:text-4xl">
          الباقات الأساسية — الأسعار بالعملة المحلية
        </h2>
        <p className="mt-2 text-center text-secondary-text">
          باقات شهرية وسنوية لحفظ القرآن والتجويد برواية حفص عن عاصم. جميع الباقات تشمل: حصة فردية 1:1، معلم مجاز بالسند، تقارير أسبوعية.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {HOME_COUNTRIES.map((country) => {
            const basic = country.packages.find((p) => p.id === "basic")!;
            return (
              <article
                key={country.code}
                className="rounded-3xl border border-highlight/30 bg-white/80 backdrop-blur p-7 shadow-md hover:shadow-lg transition flex flex-col h-full"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl" aria-hidden="true">{FLAG[country.code]}</span>
                  <span className="font-amiri text-xl font-bold text-base-brown">{country.name}</span>
                </div>
                <div className="flex items-baseline justify-center gap-1 mb-3">
                  <span className="font-amiri text-4xl font-bold text-highlight">{packagePrice(basic)}</span>
                  <span className="text-base text-base-brown">{basic.currency}</span>
                  <span className="text-xs text-secondary-text">/شهر</span>
                </div>
                <p className="text-center text-base text-base-brown font-medium mb-1">{basic.name}</p>
                <p className="text-center text-xs text-secondary-text mb-6">
                  {basic.sessions} حصة × {basic.durationMinutes} دقيقة = {basic.hours} ساعة شهرياً
                </p>
                <ul className="space-y-2 text-[12px] text-secondary-text mb-7 flex-1" role="list">
                  <li>• حفظ وتجويد — مسار مدمج برواية حفص عن عاصم</li>
                  <li>• حصة فردية مباشرة 1 مع 1</li>
                  <li>• تقرير تقدم مفصل بعد كل حصة على التليجرام</li>
                  <li>• مواعيد مرنة تناسب دولتك ومنطقتك الزمنية</li>
                  <li>• معلم مجاز بالسند المتصل</li>
                </ul>
                <Link
                  href="/packages"
                  className="inline-block rounded-full border-2 border-highlight px-6 py-2.5 font-bold text-highlight transition hover:bg-highlight hover:text-white text-center"
                >
                  عرض باقات {country.name}
                </Link>
              </article>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/packages"
            className="inline-block rounded-full border-2 border-highlight px-8 py-3 font-bold text-highlight transition hover:bg-highlight hover:text-white"
          >
            عرض باقات باقي الدول العربية (الكويت، قطر، عُمان، البحرين، الأردن، العراق)
          </Link>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-calm/60 py-12" aria-labelledby="steps-title">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="steps-title" className="text-center font-amiri text-3xl text-base-brown md:text-4xl">كيف تبدأ رحلتك مع آية وحديث؟</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <article key={s.n} className="rounded-2xl bg-white/60 backdrop-blur p-6 shadow-sm border border-white/40">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-highlight font-bold text-white" aria-label={`الخطوة ${s.n}`}>{s.n}</div>
                <h3 className="mb-2 font-amiri text-xl text-base-brown">{s.title}</h3>
                <p className="text-secondary-text">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trust signals / CTA */}
      <section className="mx-auto max-w-6xl px-4 py-14 text-center" aria-labelledby="cta-title">
        <h2 id="cta-title" className="font-amiri text-3xl text-base-brown md:text-4xl">لماذا يختار الأهالي أكاديمية آية وحديث؟</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4 text-center">
          <div className="rounded-2xl bg-white/70 backdrop-blur p-5 border border-calm">
            <div className="font-amiri text-3xl font-bold text-highlight">٥٠٠+</div>
            <div className="text-secondary-text">طالب مسجل</div>
          </div>
          <div className="rounded-2xl bg-white/70 backdrop-blur p-5 border border-calm">
            <div className="font-amiri text-3xl font-bold text-highlight">٩</div>
            <div className="text-secondary-text">دول عربية</div>
          </div>
          <div className="rounded-2xl bg-white/70 backdrop-blur p-5 border border-calm">
            <div className="font-amiri text-3xl font-bold text-highlight">١٠٠٪</div>
            <div className="text-secondary-text">حصص فردية</div>
          </div>
          <div className="rounded-2xl bg-white/70 backdrop-blur p-5 border border-calm">
            <div className="font-amiri text-3xl font-bold text-highlight">مجاني</div>
            <div className="text-secondary-text">حصة تجريبية</div>
          </div>
        </div>
        <div className="mt-10">
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-highlight px-10 py-3.5 text-lg font-bold text-white shadow-lg transition hover:bg-base-brown"
          >
            احجز حصة تجريبية مجانية الآن ←
          </a>
        </div>
      </section>
    </Layout>
  );
}
