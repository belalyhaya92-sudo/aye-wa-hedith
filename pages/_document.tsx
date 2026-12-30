import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="ar" dir="rtl">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#493127" />

        {/* Favicon & App Icons */}
        <link rel="icon" href="/brand/logo.jpeg" sizes="any" />
        <link rel="apple-touch-icon" href="/brand/logo.jpeg" />
        <link rel="manifest" href="/manifest.json" />

        {/* Primary SEO */}
        <title>أكاديمية آية وحديث | حفظ القرآن والتجويد أونلاين مع معلمين مجازين بالسند</title>
        <meta name="title" content="أكاديمية آية وحديث | حفظ القرآن والتجويد أونلاين مع معلمين مجازين بالسند" />
        <meta name="description" content="أكاديمية آية وحديث: حصص فردية أونلاين في حفظ القرآن الكريم والتجويد برواية حفص عن عاصم، مع معلمين مجازين بالسند. متابعة دقيقة، تقارير أسبوعية على التليجرام، حصة تجريبية مجانية. باقات تناسب كل الأعمار من 350 ج.م/شهر." />
        <meta name="keywords" content="حفظ القرآن, تجويد, أكاديمية قرآن, معلم قرآن, حفص عن عاصم, قرآن أونلاين, حصة تجريبية مجانية, تجويد القرآن, إجازة قرآن, متابعة حفظ" />
        <meta name="author" content="أكاديمية آية وحديث" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aye-wa-hedith.vercel.app" />

        {/* Open Graph / Facebook / LinkedIn */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aye-wa-hedith.vercel.app" />
        <meta property="og:title" content="أكاديمية آية وحديث | حفظ القرآن والتجويد أونلاين" />
        <meta property="og:description" content="حصص فردية في حفظ القرآن والتجويد برواية حفص عن عاصم مع معلمين مجازين بالسند. تقارير أسبوعية، مواعيد مرنة، حصة تجريبية مجانية." />
        <meta property="og:image" content="https://aye-wa-hedith.vercel.app/brand/logo.jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="أكاديمية آية وحديث" />
        <meta property="og:locale" content="ar_SA" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://aye-wa-hedith.vercel.app" />
        <meta name="twitter:title" content="أكاديمية آية وحديث | حفظ القرآن والتجويد أونلاين" />
        <meta name="twitter:description" content="حصص فردية في حفظ القرآن والتجويد برواية حفص عن عاصم مع معلمين مجازين بالسند. تقارير أسبوعية، مواعيد مرنة، حصة تجريبية مجانية." />
        <meta name="twitter:image" content="https://aye-wa-hedith.vercel.app/brand/logo.jpeg" />

        {/* Additional SEO */}
        <meta name="geo.region" content="EG" />
        <meta name="geo.placename" content="مصر" />
        <meta name="language" content="Arabic" />

        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="aYhJw8voy8YhZW9eQoXmDU3YM86matn3GyATMDLmYjU" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "أكاديمية آية وحديث",
              "alternateName": "أكاديمية آية وحديث لحفظ القرآن والتجويد",
              "url": "https://aye-wa-hedith.vercel.app",
              "logo": "https://aye-wa-hedith.vercel.app/brand/logo.jpeg",
              "description": "أكاديمية آية وحديث: حصص فردية أونلاين في حفظ القرآن الكريم والتجويد برواية حفص عن عاصم مع معلمين مجازين بالسند. متابعة دقيقة وتقرير تقدم أسبوعي على التليجرام.",
              "foundingDate": "2024",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "EG",
                "addressRegion": "مصر"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+20-XXX-XXXXXXX",
                "contactType": "customer service",
                "availableLanguage": ["Arabic"],
                "url": "https://t.me/YahiaKaK"
              },
              "sameAs": [
                "https://t.me/YahiaKaK"
              ],
              "offers": {
                "@type": "Offer",
                "name": "باقات حفظ القرآن والتجويد",
                "description": "باقات شهرية وسنوية لحفظ القرآن والتجويد برواية حفص عن عاصم",
                "priceCurrency": "EGP",
                "price": "350",
                "availability": "https://schema.org/InStock",
                "url": "https://aye-wa-hedith.vercel.app/packages"
              },
              "course": [
                {
                  "@type": "Course",
                  "name": "حفظ القرآن الكريم برواية حفص عن عاصم",
                  "description": "حفظ متدرج جزءاً جزءاً مع مراجعة دورية وتثبيت وربط الأجزاء المتجاورة",
                  "provider": {
                    "@type": "EducationalOrganization",
                    "name": "أكاديمية آية وحديث"
                  },
                  "educationalLevel": ["مبتدئ", "متوسط", "متقدم"],
                  "audience": {
                    "@type": "Audience",
                    "audienceType": "أطفال / شباب / بالغين"
                  }
                },
                {
                  "@type": "Course",
                  "name": "التجويد النظري والعملي",
                  "description": "أحكام التجويد من الأصل مع تطبيق عملي وتصحيح الأخطاء الشائعة",
                  "provider": {
                    "@type": "EducationalOrganization",
                    "name": "أكاديمية آية وحديث"
                  },
                  "educationalLevel": ["متوسط", "متقدم"],
                  "audience": {
                    "@type": "Audience",
                    "audienceType": "شباب / بالغين"
                  }
                }
              ]
            })
          }}
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}