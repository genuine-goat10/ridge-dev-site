import Link from "next/link";
import { COMPANY } from "@/config/company";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-base font-bold text-white">{COMPANY.legalName}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Florida software development company building mobile applications,
              SaaS tools, and digital service platforms.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              Registered Business Information
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
              <li>Legal Entity: {COMPANY.legalName}</li>
              <li>Address: {COMPANY.address.fullFormatted}</li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${COMPANY.supportEmail}`}
                  className="text-slate-200 underline hover:text-white"
                >
                  {COMPANY.supportEmail}
                </a>
              </li>
              <li>
                Phone:{" "}
                <a
                  href={`tel:${COMPANY.phoneHref}`}
                  className="text-slate-200 underline hover:text-white"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              Legal & Compliance
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white">
                  Developer & User Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
          <p>
            © {COMPANY.copyrightYear} {COMPANY.legalName}. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0">
            {COMPANY.legalName} · {COMPANY.address.fullFormatted}
          </p>
        </div>
      </div>
    </footer>
  );
}
