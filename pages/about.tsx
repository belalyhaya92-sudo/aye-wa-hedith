import Head from "next/head";
import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout title="من نحن | أكاديمية آية وحديث">
      <Head>
        <title>من نحن | أكاديمية آية وحديث - أكاديمية قرآن أونلاين مع معلمين بالسند</title>
        <meta name="description" content="أكاديمية آية وحديث: منصة تعليمية أونلاين متخصصة في حفظ القرآن والتجويد برواية حفص عن عاصم مع معلمين مجازين بالسند المتصل. تعرّف على رؤيتنا، منهجيتنا، وفريقنا." />
        <meta name="keywords" content="أكاديمية قرآن, من نحن أكاديمية آية وحديث, معلمون مجازون بالسند, حفص عن عاصم, تعليم قرآن أونلاين" />
        <link rel="canonical" href="https://aye-wa-hedith.vercel.app/about" />
        <meta property="og:title" content="من نحن | أكاديمية آية وحديث" />
        <meta property="og:description" content="منصة تعليمية لحفظ القرآن والتجويد برواية حفص عن عاصم مع معلمين بالسند. رؤيتنا، منهجيتنا، وفريقنا." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aye-wa-hedith.vercel.app/about" />
        <meta property="og:image" content="https://aye-wa-hedith.vercel.app/brand/logo.jpeg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AboutPage",
              "name": "من نحن - أكاديمية آية وحديث",
              "description": "منصة تعليمية أونلاين متخصصة في حفظ القرآن الكريم والتجويد برواية حفص عن عاصم",
              "url": "https://aye-wa-hedith.vercel.app/about",
              "mainEntity": {
                "@type": "EducationalOrganization",
                "name": "أكاديمية آية وحديث",
                "description": "أكاديمية آية وحديث: حصص فردية أونلاين في حفظ القرآن الكريم والتجويد مع معلمين مجازين بالسند"
              }
            })
          }}
        />
      </Head>

      <div className="mx-auto max-w-4xl px-4 py-14">
        <header className="mb-12 text-center">
          <h1 className="font-amiri text-4xl text-base-brown md:text-5xl">من نحن</h1>
          <div className="arabesque-divider mx-auto my-6 max-w-xs" />
          <p className="mx-auto max-w-2xl text-secondary-text text-lg">
            أكاديمية آية وحديث — منصة تعليمية متخصصة في حفظ القرآن الكريم والتجويد أونلاين،
            برواية حفص عن عاصم، مع معلمين مجازين بالسند المتصل إلى النبي ﷺ.
          </p>
        </header>

        <section className="mb-14" aria-labelledby="vision-title">
          <h2 id="vision-title" className="font-amiri text-3xl text-base-brown text-center mb-8">رؤيتنا</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6">
              <h3 className="font-amiri text-xl text-base-brown mb-3 flex items-center gap-2">
                <span className="text-highlight">✦</span> إتقان قبل كمية
              </h3>
              <p className="text-secondary-text">
                لا ننتقل للطالب للمستوى التالي إلا بعد إتقان المستوى الحالي بمراجعة وتثبيت.
                الإتقان هو أساس الحفظ المتين، ليس السرعة في ختم الأجزاء.
              </p>
            </article>
            <article className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6">
              <h3 className="font-amiri text-xl text-base-brown mb-3 flex items-center gap-2">
                <span className="text-highlight">✦</span> سند متصل
              </h3>
              <p className="text-secondary-text">
                جميع معلمينا مجازون بالسند المتصل إلى النبي ﷺ في رواية حفص عن عاصم.
                النهل من معين صحيح يضمن صحة التلقين وصحة الأداء.
              </p>
            </article>
            <article className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6">
              <h3 className="font-amiri text-xl text-base-brown mb-3 flex items-center gap-2">
                <span className="text-highlight">✦</span> متابعة لا تغيب
              </h3>
              <p className="text-secondary-text">
                تقرير تقدم مفصل بعد كل حصة يصلك على التليجرام: ما حُفظ، مستوى التجويد،
                نسبة المراجعة، ملاحظات المعلم، وخطة الأسبوع القادم.
              </p>
            </article>
            <article className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6">
              <h3 className="font-amiri text-xl text-base-brown mb-3 flex items-center gap-2">
                <span className="text-highlight">✦</span> تيسير لكل الأعمار
              </h3>
              <p className="text-secondary-text">
                من 5 سنوات للبالغين، مواعيد مرنة تناسب 9 دول عربية (مصر، السعودية، الإمارات،
                الكويت، قطر، عُمان، البحرين، الأردن، العراق) مع فارق التوقيت.
              </p>
            </article>
          </div>
        </section>

        <section className="mb-14" aria-labelledby="methodology-title">
          <h2 id="methodology-title" className="font-amiri text-3xl text-base-brown text-center mb-8">منهجيتنا التعليمية</h2>
          <div className="space-y-6">
            <article className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6">
              <h3 className="font-amiri text-xl text-base-brown mb-3">📖 البرامج المتاحة</h3>
              <ul className="space-y-2 text-secondary-text list-disc list-inside">
                <li><b>حفظ القرآن الكريم:</b> حفظ متدرج جزءاً جزءاً مع مراجعة دورية وتثبيت وربط الأجزاء المتجاورة — من جزء عم إلى الختم حسب المستوى.</li>
                <li><b>التجويد النظري والعملي:</b> أحكام التجويد من الأصل مع تطبيق عملي وتصحيح الأخطاء الشائعة — المقدمة الجزرية + تطبيق على التلاوة.</li>
                <li><b>الأحاديث النبوية:</b> تحفيظ الأربعين النووية ومتون الحديث مع شرح مبسط وأثر عملي.</li>
                <li><b>متون وعلوم شرعية:</b> متون التجويد والقراءات وعلوم القرآن — الجزرية، تحفة الأطفال، عمدة السبقين — مسار الإجازة.</li>
              </ul>
            </article>

            <article className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6">
              <h3 className="font-amiri text-xl text-base-brown mb-3">🎯 آلية الحصص</h3>
              <ul className="space-y-2 text-secondary-text list-disc list-inside">
                <li>حصص فردية 1:1 فقط (لا مجموعات) — تركيز كامل على الطالب.</li>
                <li>مدة الحصة: 30–60 دقيقة حسب الباقة.</li>
                <li>منصة: Google Meet أو Zoom — رابط ثابت لكل حصة.</li>
                <li>معلم ثابت للطالب طوال الرحلة (إلا بطلب تغيير).</li>
                <li>خطة أسبوعية مكتوبة يطلع عليها ولي الأمر مسبقاً.</li>
              </ul>
            </article>

            <article className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6">
              <h3 className="font-amiri text-xl text-base-brown mb-3">📊 المتابعة والتقارير</h3>
              <ul className="space-y-2 text-secondary-text list-disc list-insize">
                <li>تقرير بعد كل حصة: ما تُلي، التصحيحات، الواجب.</li>
                <li>تقرير أسبوعي شامل على التليجرام: الأجزاء المحفوظة، مستوى التجويد، نسبة المراجعة.</li>
                <li>اجتماع شهري مع ولي الأمر (اختياري) لمراجعة الخطة وتعديلها.</li>
                <li>شهادة إتمام لكل مستوى (ليست إجازة — الإجازة تصدر من المشايخ المجيزين مباشرة).</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="mb-14" aria-labelledby="values-title">
          <h2 id="values-title" className="font-amiri text-3xl text-base-brown text-center mb-8">قيمنا</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: "🤲", title: "إخلاص", text: "نعمل لوجه الله، ونلتزم بأمانة النقل عن النبي ﷺ" },
              { icon: "🏆", title: "إتقان", text: "لا نرضى بالدون — كل حرف بمخرجه، كل مدّ بقدرته" },
              { icon: "🤝", title: "أمانة", text: "شفافية تامة مع الأهالي، لا وعود كاذبة، لا إجازات غير مستحقة" },
              { icon: "🌍", title: "شمول", text: "نخدم كل الأعمار، كل المستويات، كل الدول العربية بلا استثناء" },
              { icon: "📚", title: "تعلم مستمر", text: "معلمونا في تطوير دائم: تدريبات شهرية، مراجعة أقران، إشراف علمي" },
              { icon: "💚", title: "رحمة", text: "نربي بالحب والصبر — الطالب أمانة في أعناقنا" },
            ].map((v) => (
              <article key={v.title} className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-5 text-center">
                <div className="text-3xl mb-2" aria-hidden="true">{v.icon}</div>
                <h3 className="font-amiri text-lg text-base-brown mb-1">{v.title}</h3>
                <p className="text-secondary-text text-sm">{v.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="text-center" aria-labelledby="cta-title">
          <h2 id="cta-title" className="font-amiri text-2xl text-base-brown mb-4">ابدأ رحلتك معنا اليوم</h2>
          <p className="text-secondary-text mb-6 max-w-xl mx-auto">
            حصة تجريبية مجانية 30 دقيقة — تشخيص المستوى، عينة من المنهج، خطة مقترحة. بلا التزام.
          </p>
          <a
            href="https://t.me/YahiaKaK"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-highlight px-10 py-3.5 text-lg font-bold text-white shadow-lg transition hover:bg-base-brown"
          >
            احجز تجربتك المجانية ←
          </a>
        </section>
      </div>
    </Layout>
  );
}