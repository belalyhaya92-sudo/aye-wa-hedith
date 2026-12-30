import { useEffect, useState } from "react";
import Link from "next/link";
import Head from "next/head";
import Layout from "../components/Layout";
import { COUNTRIES, CountryCode, packagePrice, TELEGRAM } from "../lib/config";

const FLAG: Record<string, string> = {
  EG: "🇪🇬", SA: "🇸🇦", AE: "🇦🇪", KW: "🇰🇼", QA: "🇶🇦",
  BH: "🇧🇭", OM: "🇴🇲", JO: "🇯🇴", IQ: "🇮🇶",
};

export default function Packages() {
  const [code, setCode] = useState<CountryCode>("EG");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("country");
      if (saved && COUNTRIES.some((c) => c.code === saved)) setCode(saved as CountryCode);
    } catch {}
  }, []);

  const country = COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];

  function pick(next: CountryCode) {
    setCode(next);
    try {
      localStorage.setItem("country", next);
    } catch {}
  }

  return (
    <Layout title="الباقات والأسعار | أكاديمية آية وحديث">
      <Head>
        <title>الباقات والأسعار | أكاديمية آية وحديث - حفظ القرآن والتجويد أونلاين</title>
        <meta name="description" content="باقات شهرية وسنوية لحفظ القرآن والتجويد برواية حفص عن عاصم في أكاديمية آية وحديث. أسعار بالعملة المحلية لـ 9 دول عربية. حصة فردية 1:1، معلم مجاز بالسند، تقارير أسبوعية، حصة تجريبية مجانية." />
        <meta name="keywords" content="باقات حفظ القرآن, أسعار تجويد القرآن, باقات أكاديمية قرآن, حفص عن عاصم, معلم قرآن خاص, أسعار قرآن أونلاين" />
        <link rel="canonical" href="https://aye-wa-hedith.vercel.app/packages" />
        <meta property="og:title" content="الباقات والأسعار | أكاديمية آية وحديث" />
        <meta property="og:description" content="باقات حفظ القرآن والتجويد بالعملة المحلية لـ 9 دول. حصة فردية، معلم بالسند، تقارير أسبوعية، تجربة مجانية." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aye-wa-hedith.vercel.app/packages" />
        <meta property="og:image" content="https://aye-wa-hedith.vercel.app/brand/logo.jpeg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="الباقات والأسعار | أكاديمية آية وحديث" />
        <meta name="twitter:description" content="باقات حفظ القرآن والتجويد برواية حفص عن عاصم. أسعار تناسب كل الدول العربية." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "باقات حفظ القرآن والتجويد",
              "description": "باقات شهرية وسنوية لحفظ القرآن الكريم والتجويد برواية حفص عن عاصم مع معلمين مجازين بالسند",
              "provider": {
                "@type": "EducationalOrganization",
                "name": "أكاديمية آية وحديث",
                "url": "https://aye-wa-hedith.vercel.app"
              },
              "areaServed": ["EG", "SA", "AE", "KW", "QA", "BH", "OM", "JO", "IQ"],
              "offers": country.packages.map((p) => ({
                "@type": "Offer",
                "name": p.name,
                "description": `${p.sessions} حصة × ${p.durationMinutes} دقيقة = ${p.hours} ساعة. ${p.track === "مدمج" ? "حفظ وتجويد" : p.track}. معلم مجاز بالسند، تقارير أسبوعية.`,
                "priceCurrency": p.currency === "ج.م" ? "EGP" : p.currency === "ر.س" ? "SAR" : p.currency === "د.إ" ? "AED" : p.currency === "د.ك" ? "KWD" : p.currency === "ر.ق" ? "QAR" : p.currency === "ر.ع" ? "OMR" : p.currency === "د.ب" ? "BHD" : p.currency === "د.أ" ? "JOD" : "IQD",
                "price": p.price,
                "availability": "https://schema.org/InStock",
                "url": "https://aye-wa-hedith.vercel.app/packages"
              }))
            })
          }}
        />
      </Head>

      <div className="mx-auto max-w-6xl px-4 py-14">
        <header className="mb-10 text-center">
          <h1 className="font-amiri text-4xl text-base-brown md:text-5xl">الباقات والأسعار</h1>
          <p className="mx-auto mt-3 max-w-2xl text-center text-secondary-text">
            باقات شهرية وسنوية لحفظ القرآن الكريم والتجويد برواية حفص عن عاصم.
            اختر دولتك لتظهر الأسعار بالعملة المحلية.
          </p>
        </header>

        {/* Country Selector */}
        <div className="mb-12" role="group" aria-label="اختر دولتك">
          <div className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto">
            {COUNTRIES.map((c) => (
              <button
                key={c.code}
                onClick={() => pick(c.code)}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  c.code === code
                    ? "border-highlight bg-highlight text-white shadow"
                    : "border-calm bg-white/60 text-base-brown hover:border-highlight/50"
                }`}
                aria-pressed={c.code === code}
              >
                <span className="text-lg" aria-hidden="true">{FLAG[c.code]}</span>
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Country Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl" aria-hidden="true">{FLAG[country.code]}</span>
            <div>
              <h2 className="font-amiri text-3xl text-base-brown">{country.name}</h2>
              <p className="text-secondary-text text-sm">{country.currencyName} ({country.currency})</p>
            </div>
          </div>

          {/* Packages Grid */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {country.packages.map((p) => (
              <article
                key={p.id}
                className={`relative rounded-3xl border p-8 shadow-md backdrop-blur flex flex-col h-full ${
                  p.featured
                    ? "border-highlight bg-white/80 ring-1 ring-highlight/40 hover:ring-highlight/60"
                    : "border-calm bg-white/60 hover:border-highlight/50"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-highlight px-4 py-1 text-xs font-bold text-white uppercase tracking-wider">
                    الأكثر طلباً
                  </span>
                )}
                <div className="mb-4">
                  <h3 className="font-amiri text-2xl font-bold text-base-brown">{p.name}</h3>
                  <p className="text-[13px] text-secondary-text">{p.tagline}</p>
                  <p className="mt-1 text-xs text-secondary-text">
                    {p.track === "مدمج" ? "حفظ وتجويد — مسار مدمج" : p.track === "حفظ" ? "حفظ فقط" : "تجويد فقط"} •
                    برواية حفص عن عاصم
                  </p>
                </div>
                <div className="flex items-baseline justify-center gap-1 mb-6">
                  <span className="font-amiri text-4xl font-bold text-highlight">{packagePrice(p)}</span>
                  <span className="text-base text-base-brown">{p.currency}</span>
                  <span className="text-xs text-secondary-text">/شهر</span>
                </div>
                <ul className="space-y-3 mb-6 text-[13px] text-secondary-text flex-1" role="list">
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold" aria-hidden="true">✓</span>
                    <span>{p.sessions} حصة أسبوعياً × {p.durationMinutes} دقيقة = {p.hours} ساعة شهرياً</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold" aria-hidden="true">✓</span>
                    <span>حصة فردية مباشرة 1 مع 1</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold" aria-hidden="true">✓</span>
                    <span>تقرير تقدم مفصل بعد كل حصة على التليجرام</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold" aria-hidden="true">✓</span>
                    <span>مواعيد مرنة تناسب منطقتك الزمنية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold" aria-hidden="true">✓</span>
                    <span>معلم مجاز بالسند المتصل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold" aria-hidden="true">✓</span>
                    <span>مراجعة دورية وتثبيت للأجزاء المحفوظة</span>
                  </li>
                </ul>
                <a
                  href={TELEGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full bg-highlight px-7 py-3 font-bold text-white shadow transition hover:bg-base-brown w-full text-center mt-3"
                >
                  احجز باقتك الآن
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <section className="mb-10" aria-labelledby="payment-title">
          <h2 id="payment-title" className="font-amiri text-2xl text-base-brown text-center mb-6">وسائل الدفع المقبولة</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {["تحويل بنكي", "فودافون كاش", "أورانج كاش", "إنستاباي", "محفظة بنك", "باي بال (للخارج)"].map((m) => (
              <span key={m} className="inline-flex items-center rounded-full bg-calm px-4 py-2 text-secondary-text text-sm">
                {m}
              </span>
            ))}
          </div>
        </section>

        {/* Policies */}
        <section className="mb-10" aria-labelledby="policies-title">
          <h2 id="policies-title" className="font-amiri text-2xl text-base-brown text-center mb-6">سياسات هامة</h2>
          <div className="rounded-2xl border border-highlight/40 bg-white/60 backdrop-blur p-8">
            <ul className="list-inside list-disc space-y-3 text-secondary-text text-right">
              <li>الدفع مسبق بالكامل قبل بداية كل شهر.</li>
              <li>حصة تجريبية مجانية 30 دقيقة مرة واحدة فقط لكل طالب جديد.</li>
              <li>الحصص مباشرة على Google Meet / Zoom وغير مسجلة (للخصوصية).</li>
              <li>الحصة لا تُحسب في حال الغياب مع إشعار قبل 24 ساعة، وتُعوض في نفس الأسبوع.</li>
              <li>لا يوجد استرجاع للباقات بعد الدفع، ويمكن نقل المتبقي لطالب آخر من الأسرة.</li>
              <li>خصم 10% للأخ الثاني والثالث من نفس الأسرة.</li>
            </ul>
          </div>
        </section>

        {/* FAQ / CTA */}
        <section className="text-center" aria-labelledby="cta-title">
          <h2 id="cta-title" className="font-amiri text-2xl text-base-brown mb-4">أسئلة؟ تواصل معنا</h2>
          <p className="text-secondary-text mb-6 max-w-xl mx-auto">
            محتاج تساعد في اختيار الباقة المناسبة؟ فريقنا جاهز للرد عليك ومساعدتك في اختيار الأفضل لك أو لأولادك.
          </p>
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-highlight px-10 py-3.5 text-lg font-bold text-white shadow-lg transition hover:bg-base-brown"
          >
            تواصل معنا على التليجرام ←
          </a>
        </section>
      </div>
    </Layout>
  );
}