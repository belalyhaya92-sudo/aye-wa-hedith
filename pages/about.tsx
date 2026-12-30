import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout title="من نحن">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-center font-amiri text-4xl text-base-brown md:text-5xl">من نحن</h1>
        <div className="arabesque-divider mx-auto my-5 max-w-xs" />

        <div className="space-y-4 rounded-2xl border border-calm bg-paper p-8 leading-relaxed text-secondary-text">
          <p>
            <b className="text-base-brown">أكاديمية آية وحديث</b> منصة تعليمية أونلاين متخصصة في
            الحصص الفردية لحفظ القرآن الكريم وتجويده. نؤمن أن الإتقان يحتاج معلمًا مجازيًا بالسند،
            مسارًا واضحًا، ومتابعة دقيقة — وهذا ما نقدمه في كل حصة.
          </p>
          <p>
            نبدأ بحصة تجريبية مجانية 30 دقيقة: تشخيص مستواك وعينة وخطط مقترحة.
            لا نَعِد بنتيجة مضمونة، ولا نبيع إجازة — الأكاديمية تنسّق وتتحقق، وما يُصدر منا
            هو <b className="text-base-brown">شهادة إتمام</b> واضحة أنها ليست إجازة.
          </p>
          <p>
            الدفع مسبق بالكامل، ولا يوجد استرجاع للباقات بعد الدفع. تواصل معنا لحجز تجربتك.
          </p>
        </div>
      </div>
    </Layout>
  );
}
