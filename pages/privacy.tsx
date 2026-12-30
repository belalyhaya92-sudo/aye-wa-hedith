import Head from "next/head";
import Layout from "../components/Layout";
import { SITE } from "../lib/config";

export default function Privacy() {
  return (
    <Layout title="سياسة الخصوصية | أكاديمية آية وحديث">
      <Head>
        <title>سياسة الخصوصية | أكاديمية آية وحديث - حماية بياناتك</title>
        <meta name="description" content="سياسة خصوصية أكاديمية آية وحديث: البيانات التي نجمعها، كيفية استخدامها، حقوقك، وحماية بيانات الأطفال. نلتزم بالشفافية والأمان." />
        <meta name="keywords" content="سياسة خصوصية أكاديمية قرآن, حماية البيانات قرآن أونلاين, حقوق المستخدم, موافقة ولي الأمر" />
        <link rel="canonical" href="https://aye-wa-hedith.vercel.app/privacy" />
        <meta property="og:title" content="سياسة الخصوصية | أكاديمية آية وحديث" />
        <meta property="og:description" content="نحمي بياناتك ونلتزم بالشفافية. تعرف على البيانات التي نجمعها، كيف نستخدمها، وحقوقك." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aye-wa-hedith.vercel.app/privacy" />
        <meta property="og:image" content="https://aye-wa-hedith.vercel.app/brand/logo.jpeg" />
      </Head>

      <div className="mx-auto max-w-3xl px-4 py-14">
        <header className="mb-12 text-center">
          <h1 className="font-amiri text-4xl text-base-brown md:text-5xl">سياسة الخصوصية</h1>
          <div className="arabesque-divider mx-auto my-6 max-w-xs" />
          <p className="mx-auto max-w-2xl text-secondary-text">
            آخر تحديث: يناير {SITE.year}. نلتزم بحماية خصوصيتك وشفافية التعامل مع بياناتك.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="data-collected">
          <h2 id="data-collected" className="font-amiri text-2xl text-base-brown mb-4 flex items-center gap-2">
            <span className="text-highlight">📋</span> البيانات التي نجمعها
          </h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <p>عند حجز حصة تجريبية أو التسجيل في الباقة، نجمع فقط ما يلزم لتقديم الخدمة:</p>
            <ul className="list-disc list-inside space-y-2">
              <li><b>البيانات الأساسية:</b> الاسم الكامل، رقم الهاتف/واتساب، البريد الإلكتروني</li>
              <li><b>بيانات الموقع:</b> الدولة، العملة المفضلة، المنطقة الزمنية</li>
              <li><b>بيانات الطالب:</b> العمر، الفئة العمرية (طفل/شاب/بالغ)، الجنس، المستوى الحالي</li>
              <li><b>الهدف التعليمي:</b> البرنامج المطلوب (حفظ/تجويد/مدمج/متون)، الباقة المختارة</li>
              <li><b>التوقيت:</b> المواعيد المفضلة، أيام الأسبوع المناسبة</li>
              <li><b>بيانات ولي الأمر (للأطفال):</b> الاسم، رقم التواصل، موافقة صريحة مكتوبة</li>
              <li><b>بيانات الدفع:</b> طريقة الدفع، رقم العملية/الإيصال (لا نجمع أرقام بطاقات بنكية)</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="purpose">
          <h2 id="purpose" className="font-amiri text-2xl text-base-brown mb-4 flex items-center gap-2">
            <span className="text-highlight">🎯</span> لماذا نجمعها وكيف نستخدمها
          </h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>التواصل معك لحجز وتأكيد مواعيد الحصص والتجربة المجانية</li>
              <li>تنظيم جدول الحصص الأسبوعي بما يناسب منطقتك الزمنية</li>
              <li>إصدار تقارير التقدم الأسبوعية وإرسالها على التليجرام</li>
              <li>إعداد الفواتير وسجلات الدفع والمتابعة المالية</li>
              <li>مطابقة الطالب مع المعلم المناسب (برنامج، مستوى، توقيت، لغة)</li>
              <li>تحسين الخدمة وتطوير المناهج بناءً على ملاحظات الأهالي والطلاب</li>
              <li>الامتثال للالتزامات القانونية والتنظيمية</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="children">
          <h2 id="children" className="font-amiri text-2xl text-base-brown mb-4 flex items-center gap-2">
            <span className="text-highlight">👨‍👩‍👧</span> الأطفال وموافقة ولي الأمر
          </h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <p>نولي حماية الأطفال اهتماماً خاصاً:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>لا نسجل أي طفل دون موافقة صريحة ومكتوبة من ولي الأمر</li>
              <li>نجمع اسم ولي الأمر ورقم تواصله للتحقق من الموافقة</li>
              <li>لا نتواصل مع الطفل مباشرة أبداً — كل التواصل عبر ولي الأمر</li>
              <li>يمكن للأم/الأب حضور أي حصة أو مراجعة التسجيلات النصية للتقارير</li>
              <li>بيانات الأطفال تُعامل بأعلى درجات الخصوصية ولا تُشارك مع أي طرف ثالث</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="security">
          <h2 id="security" className="font-amiri text-2xl text-base-brown mb-4 flex items-center gap-2">
            <span className="text-highlight">🔒</span> الأمان والاحتفاظ بالبيانات
          </h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>بياناتك محمية بصلاحيات صارمة: لا يراها إلا من يحتاجها لأداء الخدمة (إدارة، معلمك المباشر)</li>
              <li>لا نحفظ أرقام بطاقات بنكية أبداً — الدفع يتم عبر تحويل/محافظ إلكترونية أو بوابة دفع موثوقة مشفرة</li>
              <li>نستخدم Supabase (PostgreSQL) مع Row Level Security لتشفير البيانات وعزلها</li>
              <li>نحتفظ بالبيانات للمدة اللازمة لتقديم الخدمة والالتزامات القانونية، ثم تُحذف عند طلبك</li>
              <li>الاتصالات عبر التليجرام مشفرة من طرف لطرف</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="rights">
          <h2 id="rights" className="font-amiri text-2xl text-base-brown mb-4 flex items-center gap-2">
            <span className="text-highlight">⚖️</span> حقوقك
          </h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <p>لك الحق في:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>طلب نسخة من بياناتك الشخصية التي نحتفظ بها</li>
              <li>تصحيح أي بيانات غير دقيقة أو ناقصة</li>
              <li>طلب حذف بياناتك (مع مراعاة الالتزامات القانونية والسجلات المالية)</li>
              <li>اعتراض على معالجة بياناتك لأغراض تسويقية</li>
              <li>سحب الموافقة في أي وقت (قد يؤثر على استمرار الخدمة)</li>
            </ul>
            <p className="mt-4">لتمارس حقوقك، تواصل معنا على <a href="https://t.me/YahiaKaK" target="_blank" rel="noopener noreferrer" className="text-highlight font-bold hover:underline">@YahiaKaK</a> أو عبر نموذج التواصل في الموقع.</p>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="cookies">
          <h2 id="cookies" className="font-amiri text-2xl text-base-brown mb-4 flex items-center gap-2">
            <span className="text-highlight">🍪</span> ملفات تعريف الارتباط (Cookies)
          </h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 text-secondary-text">
            <p>نستخدم ملفات تعريف ارتباط ضرورية فقط:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>حفظ الدولة المختارة لعرض الأسعار بالعملة المحلية (localStorage)</li>
              <li>جلسة التصفح لتحسين تجربة المستخدم</li>
              <li>لا نستخدم ملفات تتبع إعلانية أو تحليلية خارجية</li>
            </ul>
          </div>
        </section>

        <section className="text-center" aria-labelledby="contact-title">
          <h2 id="contact-title" className="font-amiri text-2xl text-base-brown mb-4">تواصل معنا</h2>
          <p className="text-secondary-text mb-6 max-w-xl mx-auto">
            لأي استفسار عن سياسة الخصوصية أو لممارسة حقوقك، نحن هنا للمساعدة.
          </p>
          <a
            href="https://t.me/YahiaKaK"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-highlight px-8 py-3 font-bold text-white shadow transition hover:bg-base-brown"
          >
            راسلنا على التليجرام ←
          </a>
        </section>
      </div>
    </Layout>
  );
}