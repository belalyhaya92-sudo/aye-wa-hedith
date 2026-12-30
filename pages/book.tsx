import { useState } from "react";
import Layout from "../components/Layout";
import { COUNTRIES, CountryCode } from "../lib/config";

export default function Book() {
  const [submitting, setSubmitting] = useState(false);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const body: Record<string, string> = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      country: formData.get("country") as string,
      ageGroup: formData.get("ageGroup") as string,
      guardianName: formData.get("guardianName") as string,
      level: formData.get("level") as string,
      goal: formData.get("goal") as string,
      need: formData.get("need") as string,
      preferredTime: formData.get("preferredTime") as string,
      timezone: formData.get("timezone") as string,
      consent: formData.get("consent") as string,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "حدث خطأ");
      setOk(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر إرسال الطلب، حاول مرة أخرى");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout title="احجز تجربتك المجانية">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="glass-header mb-8 text-center">
          <h1 className="font-amiri text-4xl text-base-brown md:text-5xl">احجز تجربتك</h1>
          <p className="mx-auto mt-3 max-w-lg text-center text-secondary-text">
            احجز حصة تجريبية مجانية 20-30 دقيقة لتقييم مستواك ووضع خطة تعلمك.
          </p>
        </div>

        {ok ? (
          <div className="rounded-2xl border border-highlight bg-highlight/10 p-8 text-center">
            <div className="text-highlight font-bold text-xl mb-2">تم الإرسال بنجاح</div>
            <p className="text-secondary-text">
              سنتواصل معك خلال أوقات العمل لتأكيد موعد حصتك التجريبية المجانية.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-8 shadow-sm space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-base-brown">الاسم الكامل</label>
                <input
                  name="name"
                  required
                  className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-base-brown">رقم الهاتف</label>
                <input
                  name="phone"
                  type="tel"
                  required
                  className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-base-brown">دولتك</label>
                <select
                  name="country"
                  className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-base-brown">الفئة العمرية</label>
                <select name="ageGroup" className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none">
                  <option value="بالغ">بالغ</option>
                  <option value="طفل">طفل</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-base-brown">اسم ولي الأمر (للأطفال)</label>
              <input
                name="guardianName"
                className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-base-brown">المستوى</label>
                <select name="level" className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none">
                  <option value="مبتدئ">مبتدئ</option>
                  <option value="متوسط">متوسط</option>
                  <option value="متقدم">متقدم</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-base-brown">الهدف</label>
                <select name="goal" className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none">
                  <option value="حفظ">حفظ القرآن</option>
                  <option value="تجويد">تجويد القرآن</option>
                  <option value="مدمج">حفظ وتجويد</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-base-brown">الحاجة</label>
                <select name="need" className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none">
                  <option value="فردي">حصة فردية</option>
                  <option value="طفل">تعليم طفل</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-base-brown">الموعد المفضل</label>
                <input
                  name="preferredTime"
                  type="text"
                  placeholder="مثل: مساءً يوم السبت"
                  className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-base-brown">المنطقة الزمنية</label>
                <select name="timezone" className="rounded-lg border border-calm bg-paper px-4 py-2 text-base-brown focus:border-highlight focus:outline-none">
                  <option value="UTC+2">UTC+2 (مصر)</option>
                  <option value="UTC+3">UTC+3 (السعودية، الكويت، قطر، البحرين، العراق)</option>
                  <option value="UTC+4">UTC+4 (الإمارات، عُمان)</option>
                  <option value="UTC+1">UTC+1 (المغرب، الجزائر، تونس)</option>
                  <option value="other">أخرى</option>
                </select>
            </div>

            <div className="flex items-start gap-2">
              <input
                name="consent"
                type="checkbox"
                required
                className="mt-0.5 rounded text-highlight focus:ring-highlight"
              />
              <label className="text-sm text-secondary-text leading-relaxed">
                أوافق على التواصل معي لحجز التجربة وتأكيد الموعد.
              </label>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-red-700 text-sm">
                {error}
              </div>
            )}

            <div className="mt-2">
              <button
                disabled={submitting}
                className="rounded-full bg-highlight px-8 py-3 text-lg font-bold text-white shadow transition disabled:opacity-70 hover:bg-base-brown"
              >
                {submitting ? "جاري الإرسال..." : "احجز"}
              </button>
            </div>
          </form>
        )}
      </div>
    </Layout>
  );
}
