import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";

export default function Book() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to Telegram for booking
    router.replace("https://t.me/YahiaKaK");
  }, [router]);

  return (
    <Layout title="احجز تجربتك المجانية | أكاديمية آية وحديث">
      <Head>
        <title>احجز تجربتك المجانية | أكاديمية آية وحديث - حجز حصة قرآن أونلاين</title>
        <meta name="description" content="احجز حصة تجريبية مجانية 30 دقيقة في أكاديمية آية وحديث. تواصل معنا مباشرة على التليجرام @YahiaKaK لحجز موعدك." />
        <meta name="keywords" content="حجز حصة قرآن, تجربة مجانية قرآن, حجز تجويد أونلاين, معلم قرآن خاص" />
        <link rel="canonical" href="https://aye-wa-hedith.vercel.app/book" />
        <meta property="og:title" content="احجز تجربتك المجانية | أكاديمية آية وحديث" />
        <meta property="og:description" content="حصة تجريبية مجانية 30 دقيقة. تواصل على التليجرام @YahiaKaK." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aye-wa-hedith.vercel.app/book" />
        <meta property="og:image" content="https://aye-wa-hedith.vercel.app/brand/logo.jpeg" />
        <meta http-equiv="refresh" content="0; url=https://t.me/YahiaKaK" />
      </Head>

      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="rounded-2xl border border-highlight/40 bg-white/60 backdrop-blur p-10">
          <div className="text-5xl mb-4" aria-hidden="true">📱</div>
          <h1 className="font-amiri text-3xl text-base-brown mb-4">جاري تحويلك للتليجرام...</h1>
          <p className="text-secondary-text mb-6">
            الحجز يتم مباشرة عبر التليجرام لحجز حصة تجريبية مجانية 30 دقيقة.
          </p>
          <a
            href="https://t.me/YahiaKaK"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-highlight px-8 py-3 font-bold text-white shadow transition hover:bg-base-brown"
          >
            افتح التليجرام الآن ←
          </a>
          <p className="mt-4 text-sm text-secondary-text">
            إذا لم يتم التحويل تلقائياً، اضغط الرابط أعلاه.
          </p>
        </div>
      </div>
    </Layout>
  );
}