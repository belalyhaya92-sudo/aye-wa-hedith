import Layout from "../components/Layout";
import { SITE } from "../lib/config";

export default function Privacy() {
  return (
    <Layout title="سياسة الخصوصية">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-center font-amiri text-4xl text-base-brown">سياسة الخصوصية</h1>
        <div className="mt-6 space-y-4 rounded-2xl border border-calm bg-paper p-8 leading-relaxed text-secondary-text">
          <h2 className="font-amiri text-2xl text-base-brown">البيانات التي نجمعها</h2>
          <p>
            الاسم، رقم الهاتف/واتساب، البريد الإلكتروني، الدولة والعملة،
            الفئة العمرية، الهدف والمستوى، التوقيت المفضل والمنطقة الزمنية، واسم ولي الأمر
            عند التسجيل لطفل.
          </p>

          <h2 className="font-amiri text-2xl text-base-brown">لماذا نجمعها</h2>
          <p>للتواصل بشأن التجربة والحصص، تنظيم الجدول، وإصدار التقارير والفواتير.</p>

          <h2 className="font-amiri text-2xl text-base-brown">الأطفال وموافقة ولي الأمر</h2>
          <p>
            عند التسجيل لطفل، نطلب موافقة ولي الأمر واسمه، ولا نتواصل مع الطفل إلا بحضور/موافقة ولي الأمر.
          </p>

          <h2 className="font-amiri text-2xl text-base-brown">الأمان والاحتفاظ</h2>
          <ul className="list-inside list-disc space-y-1">
            <li>بياناتك محمية عبر صلاحيات صارمة (لا يراها إلا من يحتاجها لأداء الخدمة).</li>
            <li>لا نحفظ أرقام بطاقات بنكية، والدفع يتم عبر التحويل/المحافظ أو بوابة دفع موثوقة.</li>
            <li>نحتفظ بالبيانات للمدة اللازمة للخدمة والالتزامات القانونية، ثم تُحذف عند الطلب.</li>
          </ul>

          <h2 className="font-amiri text-2xl text-base-brown">حقوقك</h2>
          <p>
            يمكنك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها عبر تعبئة نموذج الاتصال على الموقع.          </p>

          <p className="pt-4 text-sm text-secondary-text">آخر تحديث: يناير {SITE.year}.</p>
        </div>
      </div>
    </Layout>
  );
}
