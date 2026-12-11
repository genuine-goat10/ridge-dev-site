import Link from "next/link";
import { COMPANY } from "@/config/company";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 font-bold text-white">
            RD
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            {COMPANY.legalName}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link href="/#products" className="transition hover:text-slate-900">
            Products & Platforms
          </Link>
          <Link href="/#about" className="transition hover:text-slate-900">
            About
          </Link>
          <Link href="/#contact" className="transition hover:text-slate-900">
            Developer Support
          </Link>
          <Link href="/privacy" className="transition hover:text-slate-900">
            Privacy Policy
          </Link>
        </nav>

        <Link
          href="/#contact"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Contact Us
        </Link>
      </div>
    </header>
  );
}
