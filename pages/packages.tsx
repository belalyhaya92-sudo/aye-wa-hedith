import { useEffect, useState } from "react";
import Link from "next/link";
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
    <Layout title="الباقات والأسعار">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="text-center font-amiri text-4xl text-base-brown md:text-5xl">الباقات والأسعار</h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-secondary-text">
          اختر دولتك لتظهر الأسعار بالعملة المحلية.
        </p>

        <div className="mt-10 flex justify-center">
          <div className="flex flex-wrap gap-2 justify-center max-w-4xl">
            {COUNTRIES.map((c) => (
              <button
                key={c.code}
                onClick={() => pick(c.code)}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  c.code === code
                    ? "border-highlight bg-highlight text-white shadow"
                    : "border-calm bg-white/60 text-base-brown hover:border-highlight/50"
                }`}
              >
                <span className="text-lg">{FLAG[c.code]}</span>
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-5xl">{FLAG[country.code]}</span>
            <div>
              <h2 className="font-amiri text-3xl text-base-brown">{country.name}</h2>
              <p className="text-secondary-text text-sm">{country.currencyName}</p>
            </div>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {country.packages.map((p) => (
              <div
                key={p.id}
                className={`relative rounded-3xl border p-8 shadow-md backdrop-blur flex flex-col h-full ${
                  p.featured
                    ? "border-highlight bg-white/80 ring-1 ring-highlight/40 hover:ring-highlight/60"
                    : "border-calm bg-white/60 hover:border-highlight/50"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-highlight px-4 py-1 text-xs font-bold text-white uppercase tracking-wider">
                    الأكثر طلبًا
                  </span>
                )}
                <div className="mb-2">
                  <h3 className="font-amiri text-2xl font-bold text-base-brown">{p.name}</h3>
                  <p className="text-[13px] text-secondary-text">{p.tagline}</p>
                </div>
                <div className="flex items-baseline justify-center gap-1 mb-5">
                  <span className="font-amiri text-4xl font-bold text-highlight">{packagePrice(p)}</span>
                  <span className="text-base text-base-brown">{p.currency}</span>
                </div>
                <ul className="space-y-2 mb-6 text-[12px] text-secondary-text flex-1">
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold">✓</span>
                    {p.track === "مدمج" ? "حفظ وتجويد — مسار مدمج" : p.track === "حفظ" ? "حفظ فقط" : "تجويد فقط"}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold">✓</span>
                    {p.sessions} حصة × {p.durationMinutes} دقيقة — {p.hours} ساعة إجمالية
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold">✓</span>
                    حصة فردية مباشرة 1 مع 1
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold">✓</span>
                    تقرير تقدم بعد كل حصة
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold">✓</span>
                    مواعيد مرنة تناسب دولتك
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-highlight font-bold">✓</span>
                    معلم مجاز بالسند
                  </li>
                </ul>
                <a
                  href={TELEGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full bg-highlight px-7 py-3 font-bold text-white shadow transition hover:bg-base-brown w-full text-center mt-3"
                >
                  احجز
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-calm bg-white/60 backdrop-blur p-8">
          <h2 className="font-amiri text-2xl text-base-brown">وسائل الدفع</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {["تحويل بنكي", "فودافون كاش", "أورانج كاش", "إنستاباي"].map((m) => (
              <span key={m} className="inline-flex items-center rounded-full bg-calm px-4 py-2 text-secondary-text">
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-highlight/40 bg-white/60 backdrop-blur p-8">
          <h2 className="font-amiri text-2xl text-base-brown">سياسات هامة</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-secondary-text">
            <li>الدفع مسبق بالكامل.</li>
            <li>تجربة مجانية 20-30 دقيقة مرة واحدة فقط.</li>
            <li>الحصص مباشرة على Google Meet وغير مسجلة.</li>
            <li>الحصة لا تُحسب في حال الغياب.</li>
            <li>لا يوجد استرجاع للباقات بعد الدفع.</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
