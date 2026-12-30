import Link from "next/link";
import Image from "next/image";
import { SITE, TELEGRAM } from "../lib/config";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-highlight/40 bg-base-brown text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/brand/logo.jpeg" alt="الشعار" width={32} height={32} className="rounded-md" />
            <span className="font-amiri text-2xl font-bold text-cream">{SITE.name}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-calm/90">{SITE.tagline}</p>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-highlight">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-calm/90">
            <li><Link href="/packages" className="hover:text-highlight">الباقات والأسعار</Link></li>
            <li><Link href="/about" className="hover:text-highlight">من نحن</Link></li>
            <li><Link href="/faq" className="hover:text-highlight">الأسئلة الشائعة</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-highlight">تواصل معنا</h4>
          <ul className="space-y-2 text-sm text-calm/90">
            <li><a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-highlight">احجز تجربتك المجانية</a></li>
          </ul>
          <p className="mt-4 text-xs text-calm/70">الرد خلال أوقات العمل، وخارجها نعود إليك في أول وقت.</p>
        </div>
      </div>
      <div className="border-t border-cream/10 px-4 py-4 text-center text-xs text-calm/70">
        © {SITE.year} {SITE.name}. جميع الحقوق محفوظة. ·{" "}
        <Link href="/terms" className="hover:text-highlight">الشروط والأحكام</Link> ·{" "}
        <Link href="/privacy" className="hover:text-highlight">سياسة الخصوصية</Link>
      </div>
    </footer>
  );
}
