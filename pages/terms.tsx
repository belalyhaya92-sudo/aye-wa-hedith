import Layout from "../components/Layout";

export default function Terms() {
  return (
    <Layout title="الشروط والأحكام">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-center font-amiri text-4xl text-base-brown">الشروط والأحكام</h1>
        <div className="mt-6 space-y-4 rounded-2xl border border-calm bg-paper p-8 leading-relaxed text-secondary-text">
          <h2 className="font-amiri text-2xl text-base-brown">1) الحصص والباقات</h2>
          <p>
            كل باقة ومسار مرن حسب الاتفاق مع الإدارة؛ لا تُناقش تفاصيل الأطوال أو العدّات هنا إلا في صفحة الباقات.
          </p>

          <h2 className="font-amiri text-2xl text-base-brown">2) الدفع</h2>
          <p>
            الدفع مسبق بالكامل عبر التحويل البنكي أو المحافظ الإلكترونية، مع إيصال/فاتورة.
            لا نحفظ أرقام البطاقات البنكية.
          </p>

          <h2 className="font-amiri text-2xl text-base-brown">3) الغياب</h2>
          <p>
            الحصة لا تُحسب في حالة الغياب.
          </p>

          <h2 className="font-amiri text-2xl text-base-brown">4) الاسترجاع</h2>
          <p>
            لا يوجد أي استرجاع للباقات في حالة الدفع.
          </p>

          <h2 className="font-amiri text-2xl text-base-brown">5) المعلمون</h2>
          <p>
            يمكن استبدال المعلم بطلب من الطالب، دون ضمان نفس الوقت/المعلم. الأكاديمية تتحقّف من
            إجازات/أسانيد المعلمين، ولا تصدر إجازة؛ ما يُصدر هو شهادة إتمام واضحة أنها ليست إجازة.
          </p>

          <h2 className="font-amiri text-2xl text-base-brown">6) الحجز المجاني</h2>
          <p>
            تجربة مجانية 30 دقيقة، مرة واحدة فقط لكل معلم في أي وقت.
          </p>
        </div>
      </div>
    </Layout>
  );
}
