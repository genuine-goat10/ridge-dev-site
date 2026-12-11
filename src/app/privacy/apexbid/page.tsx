import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: `Privacy Policy — ApexBid | ${COMPANY.legalName}`,
  description: `Official privacy policy for ApexBid, developed and published by ${COMPANY.legalName}.`,
};

export default function ApexBidPrivacyPage() {
  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {COMPANY.legalName}
        </Link>

        <div className="mt-6 border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            Application Privacy Policy
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy — ApexBid
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Effective Date: January 2027 · Developer:{" "}
            <strong className="text-slate-700">{COMPANY.legalName}</strong> ·
            Contact:{" "}
            <a
              href={`mailto:${COMPANY.supportEmail}`}
              className="text-slate-800 underline"
            >
              {COMPANY.supportEmail}
            </a>
          </p>
        </div>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              1. Local-First Data Storage
            </h2>
            <p className="mt-2">
              ApexBid is designed with a local-first architecture. All business
              records—including clients, estimates, invoices, work orders,
              appointments, internal labor rates, signatures, and job photos—are
              stored locally on your device. {COMPANY.legalName} does not
              operate a cloud database that collects, sells, or shares your
              client lists or financial records.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              2. Device Permissions
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5">
              <li>
                <strong className="text-slate-900">
                  Camera & Photos/Media:
                </strong>{" "}
                Used to capture job-site photos, attach images to PDFs, upload
                your company logo, or photograph blueprints for AI estimation.
              </li>
              <li>
                <strong className="text-slate-900">Location (GPS):</strong> Used
                only when you tap to optimize daily routes or calculate an
                estimated arrival time (ETA) for an SMS. Location data is not
                tracked in the background or stored on our servers.
              </li>
              <li>
                <strong className="text-slate-900">Contacts:</strong> Used
                optionally to auto-fill customer name and phone number when
                scheduling appointments.
              </li>
              <li>
                <strong className="text-slate-900">Notifications:</strong> Used
                for local appointment reminders and smart business alerts.
              </li>
              <li>
                <strong className="text-slate-900">
                  Biometrics / Device Credentials:
                </strong>{" "}
                Used exclusively on-device via Android&apos;s native security
                prompt if you enable the optional App Lock feature.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              3. AI Blueprint Estimator (Pro Feature)
            </h2>
            <p className="mt-2">
              When you explicitly choose to scan a blueprint or floor plan using
              the AI Plan Estimator, the selected image is transmitted securely
              via HTTPS to our AI processing service solely to detect electrical
              symbols and return estimated quantities. Blueprint images are not
              used to train models and are not permanently stored.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              4. Subscriptions & Payments
            </h2>
            <p className="mt-2">
              Paid subscriptions (ApexBid Pro) are processed exclusively by{" "}
              <strong className="text-slate-900">Google Play Billing</strong>. We
              do not access, process, or store your credit card or payment
              information. You can manage or cancel your subscription anytime in
              your Google Play account settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              5. Data Backup & Deletion
            </h2>
            <p className="mt-2">
              Because your data is stored locally, you have full control. You
              can export your data anytime via JSON backup in Settings, or
              permanently delete all app data by uninstalling ApexBid or
              clearing app storage in Android Settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">6. Contact Us</h2>
            <p className="mt-2">
              If you have any questions regarding this Privacy Policy or your
              data in ApexBid, contact{" "}
              <strong className="text-slate-900">{COMPANY.legalName}</strong> at{" "}
              <a
                href={`mailto:${COMPANY.supportEmail}`}
                className="font-medium text-slate-900 underline"
              >
                {COMPANY.supportEmail}
              </a>{" "}
              or by mail at {COMPANY.address.fullFormatted}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
