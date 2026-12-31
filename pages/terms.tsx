import Head from "next/head";
import Layout from "../components/Layout";
import { SITE } from "../lib/config";

export default function Terms() {
  return (
    <Layout title="الشروط والأحكام | أكاديمية آية وحديث">
      <Head>
        <title>الشروط والأحكام | أكاديمية آية وحديث - شروط الخدمة والباقات</title>
        <meta name="description" content="الشروط والأحكام في أكاديمية آية وحديث: سياسات الباقات، الدفع، الغياب، الاسترجاع، المعلمين، الحصص التجريبية، وحقوق الطرفين. اقرأ قبل الحجز." />
        <meta name="keywords" content="شروط أكاديمية قرآن, أحكام باقات قرآن, سياسة استرجاع قرآن, شروط حجز قرآن أونلاين" />
        <link rel="canonical" href="https://aye-wa-hedith.vercel.app/terms" />
        <meta property="og:title" content="الشروط والأحكام | أكاديمية آية وحديث" />
        <meta property="og:description" content="شروط خدمة أكاديمية آية وحديث: الباقات، الدفع، الغياب، الاسترجاع، المعلمين، والتجربة المجانية." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aye-wa-hedith.vercel.app/terms" />
        <meta property="og:image" content="https://aye-wa-hedith.vercel.app/brand/logo.jpeg" />
      </Head>

      <div className="mx-auto max-w-3xl px-4 py-14">
        <header className="mb-12 text-center">
          <h1 className="font-amiri text-4xl text-base-brown md:text-5xl">الشروط والأحكام</h1>
          <div className="arabesque-divider mx-auto my-6 max-w-xs" />
          <p className="mx-auto max-w-2xl text-secondary-text">
            آخر تحديث: يناير {SITE.year}. باستخدامك لموقع أكاديمية آية وحديث وخدماتها، فإنك توافق على هذه الشروط.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="term-1">
          <h2 id="term-1" className="font-amiri text-2xl text-base-brown mb-4">١) التعريفات</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <dl className="space-y-3">
              <dt className="font-bold text-base-brown">"الأكاديمية":</dt>
              <dd>منصة "أكاديمية آية وحديث" التعليمية الإلكترونية وخدماتها المرتبطة.</dd>
              <dt className="font-bold text-base-brown">"الطالب":</dt>
              <dd>الشخص المسجل لتلقي الحصص (أو ولي أمره إن كان قاصراً).</dd>
              <dt className="font-bold text-base-brown">"المعلم":</dt>
              <dd>الشخص المجاز بالسند المتصل الذي تقدم الأكاديمية خدماته عبر المنصة.</dd>
              <dt className="font-bold text-base-brown">"الباقة":</dt>
              <dd>مجموعة حصص شهرية أو سنوية محددة بعدد، مدة، مسار، وسعر.</dd>
              <dt className="font-bold text-base-brown">"الحصة التجريبية":</dt>
              <dd>جلسة مجانية 30 دقيقة لمرة واحدة للتشخيص والتعارف.</dd>
            </dl>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-2">
          <h2 id="term-2" className="font-amiri text-2xl text-base-brown mb-4">٢) الباقات والحصص</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>الباقات شهرية (تُجدد شهرياً) أو سنوية (خصم 17–20%)، والأسعار بالعملة المحلية لـ 10 دول عربية.</li>
              <li>كل باقة تحدد: عدد الحصص أسبوعياً، مدة الحصة (30/45/60 دقيقة)، المسار (حفظ/تجويد/مدمج).</li>
              <li>الحصص فردية 1:1 فقط، مباشرة عبر Google Meet/Zoom، وغير مسجلة.</li>
              <li>المعلم ثابت للطالب ما لم يطلب الطالب تغييره أو لظروف قاهرة.</li>
              <li>المنهج: رواية حفص عن عاصم، مع مراجعة دورية وتثبيت للأجزاء المحفوظة.</li>
              <li>الحد الأدنى للعمر: 5 سنوات. لا حد أقصى للعمر.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-3">
          <h2 id="term-3" className="font-amiri text-2xl text-base-brown mb-4">٣) الدفع والرسوم</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>الدفع <b>مسبق بالكامل</b> قبل بداية كل دورة فوترة (شهرية/سنوية).</li>
              <li>وسائل الدفع: تحويل بنكي، فودافون كاش، أورانج كاش، إنستاباي، المحافظ البنكية، باي بال (للخارج).</li>
              <li>يجب إرسال إيصال/رقم العملية لتفعيل الباقة. لا نحفظ أرقام بطاقات بنكية.</li>
              <li>الأسعار شاملة أي رسوم تحويل يتحملها المرسل. الرسوم البنكية على المرسل.</li>
              <li>خصم 10% للأخ الثاني والثالث من نفس الأسرة (على الباقة الأقل سعراً).</li>
              <li>تجديد الباقة الشهري يتم تلقائياً ما لم يُطلب الإيقاف قبل 3 أيام من نهاية الشهر.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-4">
          <h2 id="term-4" className="font-amiri text-2xl text-base-brown mb-4">٤) الغياب والتعويض</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>الحصة لا تُحسب من الباقة في حال الغياب <b>مع إشعار قبل 24 ساعة على الأقل</b>.</li>
              <li>تُعوض الحصة في نفس الأسبوع حسب توافر مواعيد المعلم.</li>
              <li>في حال عدم الإبلاغ، تُحسب الحصة من الباقة ولا تعوض.</li>
              <li>غياب المعلم: تُعوض الحصة في نفس الأسبوع أو يُمدد الاشتراك يوماً إضافياً.</li>
              <li>حالات الطوارئ (مرض، وفاة، قوة قاهرة): تُدرس فردياً بمرونة.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-5">
          <h2 id="term-5" className="font-amiri text-2xl text-base-brown mb-4">٥) الاسترجاع والإلغاء</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li><b>لا يوجد استرجاع نقدي</b> للباقات بعد الدفع وتفعيل الخدمة.</li>
              <li>يمكن نقل المتبقي من الباقة لطالب آخر من نفس الأسرة (أخ/أخت/والد/والدة) دون رسوم.</li>
              <li>إلغاء الباقة السنوية: يُسترد المبلغ المتبقي <b>ناقصاً</b> الفرق بين السعر السنوي والسعر الشهري للأشهر المستهلكة + 10% رسوم إدارية.</li>
              <li>إيقاف الباقة الشهرية: يتم قبل 3 أيام من نهاية الشهر الجاري، ولا يُسترد المبلغ المدفوع عن الشهر الحالي.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-6">
          <h2 id="term-6" className="font-amiri text-2xl text-base-brown mb-4">٦) المعلمون والإجازات</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>جميع معلمي الأكاديمية مجازون بالسند المتصل إلى النبي ﷺ في رواية حفص عن عاصم.</li>
              <li>الأكاديمية تتحقق من الإجازات/الأسانيد عند التعاقد، وتجري مراجعة دورية.</li>
              <li><b>الأكاديمية لا تصدر إجازة قرآنية (إجازة بالسند)</b> — الإجازة تصدر حصرياً من المشايخ المجيزين مباشرة بعد اختبار الطالب.</li>
              <li>ما تصدره الأكاديمية هو <b>شهادة إتمام مستوى</b> موضح بها: الأجزاء المحفوظة، مستوى التجويد، مدة الدراسة، اسم المعلم — وهي ليست إجازة.</li>
              <li>يمكن للطالب طلب تغيير المعلم، وتضمن الأكاديمية انتقالاً سلساً بملف التقدم كاملاً.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-7">
          <h2 id="term-7" className="font-amiri text-2xl text-base-brown mb-4">٧) الحصة التجريبية المجانية</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>مجانية بالكامل، مدة 30 دقيقة، مرة واحدة فقط لكل طالب جديد.</li>
              <li>تشمل: ترحيب، تشخيص المستوى، عينة من المنهج، خطة مقترحة.</li>
              <li>ليست درساً كاملاً، ولا يترتب عليها أي التزام بالتسجيل.</li>
              <li>يتم حجزها عبر التليجرام (@YahiaKaK) وتأكيد الموعد من الإدارة.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-8">
          <h2 id="term-8" className="font-amiri text-2xl text-base-brown mb-4">٨) خصوصية البيانات والأطفال</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>نطبق سياسة الخصوصية (<a href="/privacy" className="text-highlight hover:underline">رابط</a>).</li>
              <li>للأطفال (تحت 18 سنة): مطلوب موافقة ولي أمر صريحة، وكل التواصل عبر ولي الأمر.</li>
              <li>لا نتواصل مع الطفل مباشرة، ولا نشارك بيانات الأطفال مع أي طرف ثالث.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-9">
          <h2 id="term-9" className="font-amiri text-2xl text-base-brown mb-4">٩) إخلاء مسؤولية وحدود الخدمة</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>الأكاديمية منصة تعليمية وسيطة — لا تضمن نتيجة محددة (الحفظ، الإجازة، سرعة التقدم) لأن ذلك يعتمد على جهد الطالب واستمراريته.</li>
              <li>الخدمة مقدمة "كما هي" دون ضمانات ضمنية للصلاحية لغرض معين.</li>
              <li>مسؤولية الأكاديمية تقتصر على: توفير معلم مجاز، تنظيم الجدول، إرسال التقارير، وحل المشاكل التقنية.</li>
              <li>الأكاديمية غير مسؤولة عن: انقطاع الإنترنت، أعطال المنصات (Google Meet/Zoom)، ظروف القوة القاهرة.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-10">
          <h2 id="term-10" className="font-amiri text-2xl text-base-brown mb-4">١٠) القانون الحاكم وحل النزاعات</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <ul className="list-disc list-inside space-y-2">
              <li>تخضع هذه الشروط لقوانين جمهورية مصر العربية.</li>
              <li>أي نزاع يُحل ودياً أولاً عبر التواصل المباشر مع الإدارة (@YahiaKaK).</li>
              <li>في حال عدم التوصل لحل، تُحال للمحاكم المختصة في القاهرة، مصر.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="term-11">
          <h2 id="term-11" className="font-amiri text-2xl text-base-brown mb-4">١١) تعديل الشروط</h2>
          <div className="rounded-2xl border border-calm bg-white/70 backdrop-blur p-6 space-y-3 text-secondary-text">
            <p>يحق للأكاديمية تعديل هذه الشروط في أي وقت. سيتم إشعار المسجلين بالتغييرات الجوهرية عبر التليجرام أو البريد الإلكتروني قبل 14 يوماً من سريانها. استمرار استخدام الخدمة بعد التعديل يُعد قبولاً للشروط الجديدة.</p>
          </div>
        </section>

        <section className="text-center" aria-labelledby="cta-title">
          <h2 id="cta-title" className="font-amiri text-2xl text-base-brown mb-4">أي استفسار عن الشروط؟</h2>
          <p className="text-secondary-text mb-6 max-w-xl mx-auto">فريقنا متاح للرد على أي تساؤل قبل الحجز.</p>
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