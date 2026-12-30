import Link from "next/link";
import Layout from "../components/Layout";
import { COUNTRIES, packagePrice, TELEGRAM } from "../lib/config";

const FEATURES = [
  {
    title: "إتقان",
    text: "لا ننتقل للمستوى الجديد إلا بعد إتقان المستوى الحالي.",
    icon: "M12 12a4 4 0 100-8 4 4 0 000 8zm0 0c-4 0-7 2-7 5v2h14v-2c0-3-3-5-7-5z",
  },
  {
    title: "تيسير",
    text: "مواعيد مرنة تناسب مصر والخليج والشام، مع تذكير قبل كل حصة.",
    icon: "M12 5a7 7 0 100 14 7 7 0 000-14zm0 3v4l3 2",
  },
  {
    title: "أصالة",
    text: "نقل مباشر من معلمين مجازين بالسند إلى الطالب.",
    icon: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
  },
];

const STEPS = [
  { n: "1", title: "احجز تجربتك", text: "حصة تجريبية 20-30 دقيقة: تشخيص مستواك وعينة وخطة مقترحة، مجانًا." },
  { n: "2", title: "اختر باقتك", text: "ساعات تُحسب بوضوح، مع تفاصيل الدروس والوقت المخصص." },
  { n: "3", title: "ابدأ رحلتك", text: "معلم مناسب، موعد ثابت، وتقرير تقدم بعد كل حصة." },
];

const HOME_COUNTRIES = ["EG", "SA", "AE"].map((c) => COUNTRIES.find((x) => x.code === c)!);

const FLAG: Record<string, string> = { EG: "🇪🇬", SA: "🇸🇦", AE: "🇦🇪" };

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-calm/40 via-cream to-cream" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-32 text-center">
          <span className="inline-block rounded-full bg-highlight/15 px-4 py-1 text-xs font-bold tracking-widest text-base-brown uppercase">
            أكاديمية آية وحديث
          </span>
          <h1 className="mt-5 font-amiri text-4xl leading-tight text-base-brown md:text-6xl">
            رتّل بوعي، واحفظ بإتقان
            <br />
            <span className="text-highlight">حصص فردية أونلاين</span> لكل الأعمار.
          </h1>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-highlight px-10 py-3.5 text-lg font-bold text-white shadow-lg transition hover:bg-base-brown"
            >
              ابدأ رحلتك — تجربة مجانية
            </a>
            <Link
              href="/packages"
              className="rounded-full border-2 border-base-brown px-10 py-3.5 text-lg font-bold text-base-brown transition hover:bg-base-brown hover:text-cream"
            >
              استكشف برامجنا
            </Link>
          </div>
        </div>
      </section>

      {/* Value grid */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-calm">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#C08950" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={f.icon} />
                </svg>
              </div>
              <h3 className="mb-2 font-amiri text-xl text-base-brown">{f.title}</h3>
              <p className="text-secondary-text">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Packages preview */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center font-amiri text-3xl text-base-brown md:text-4xl">
          الباقات الأساسية
        </h2>
        <p className="mt-2 text-center text-secondary-text">
          الأسعار بالعملة المحلية لكل دولة.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {HOME_COUNTRIES.map((country) => {
            const basic = country.packages.find((p) => p.id === "basic")!;
            return (
              <div
                key={country.code}
                className="rounded-3xl border border-highlight/30 bg-white/80 backdrop-blur p-7 shadow-md hover:shadow-lg transition flex flex-col h-full"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{FLAG[country.code]}</span>
                  <span className="font-amiri text-xl font-bold text-base-brown">{country.name}</span>
                </div>
                <div className="flex items-baseline justify-center gap-1 mb-3">
                  <span className="font-amiri text-4xl font-bold text-highlight">{packagePrice(basic)}</span>
                  <span className="text-base text-base-brown">{basic.currency}</span>
                </div>
                <p className="text-center text-base text-base-brown font-medium mb-1">{basic.name}</p>
                <p className="text-center text-xs text-secondary-text mb-6">
                  {basic.sessions} حصة × {basic.durationMinutes} دقيقة = {basic.hours} ساعة
                </p>
                <ul className="space-y-2 text-[12px] text-secondary-text mb-7 flex-1">
                  <li>• حفظ وتجويد — مسار مدمج</li>
                  <li>• حصة فردية مباشرة 1 مع 1</li>
                  <li>• تقرير تقدم بعد كل حصة</li>
                  <li>• مواعيد مرنة تناسب دولتك</li>
                  <li>• معلم مجاز بالسند</li>
                </ul>
                <Link
                  href="/packages"
                  className="inline-block rounded-full border-2 border-highlight px-6 py-2.5 font-bold text-highlight transition hover:bg-highlight hover:text-white text-center"
                >
                  عرض الباقات
                </Link>
              </div>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/packages"
            className="inline-block rounded-full border-2 border-highlight px-8 py-3 font-bold text-highlight transition hover:bg-highlight hover:text-white"
          >
            عرض باقات باقي الدول العربية
          </Link>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-calm/60 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-amiri text-3xl text-base-brown md:text-4xl">كيف تبدأ؟</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl bg-white/60 backdrop-blur p-6 shadow-sm border border-white/40">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-highlight font-bold text-white">{s.n}</div>
                <h3 className="mb-2 font-amiri text-xl text-base-brown">{s.title}</h3>
                <p className="text-secondary-text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
