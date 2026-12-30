import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { SITE, TELEGRAM } from "../lib/config";

const LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/packages", label: "الباقات" },
  { href: "/about", label: "من نحن" },
  { href: "/faq", label: "الأسئلة الشائعة" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [router.pathname]);

  const active = (href: string) =>
    href === "/" ? router.pathname === "/" : router.pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "bg-cream/95 backdrop-blur shadow-md"
          : "bg-cream/80 backdrop-blur"
      } border-b border-highlight/30`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/brand/logo.jpeg" alt="الشعار" width={48} height={48} className="rounded-md" />
          <span className="font-amiri text-2xl font-bold text-base-brown leading-none">
            {SITE.name}
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-base transition-colors hover:text-highlight ${
                active(l.href)
                  ? "font-bold text-base-brown border-b-2 border-highlight"
                  : "text-secondary-text"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-highlight px-5 py-2 text-base font-bold text-white shadow transition hover:bg-base-brown"
          >
            احجز
          </a>
        </div>

        <button
          aria-label="القائمة"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-base-brown md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-highlight/20 bg-cream px-4 pb-4 md:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block border-b border-highlight/10 py-3 text-base text-base-brown last:border-0"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-full bg-highlight px-5 py-3 text-center font-bold text-white"
          >
            احجز
          </a>
        </div>
      )}
    </header>
  );
}
