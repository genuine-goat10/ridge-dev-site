import { COMPANY } from "@/config/company";

export const metadata = {
  title: `Terms of Service | ${COMPANY.legalName}`,
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Effective Date: January 1, {COMPANY.copyrightYear} ·{" "}
        {COMPANY.legalName}
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-900">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing or using websites, platforms, or mobile applications
            operated by {COMPANY.legalName}, you agree to be bound by these
            Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            2. Software & Platform Scope
          </h2>
          <p className="mt-2">
            {COMPANY.legalName} provides software tools, mobile estimating
            applications, and digital marketplace technology. Unless expressly
            stated in a separate signed agreement, {COMPANY.legalName} acts
            strictly as a technology provider and does not perform physical
            construction, electrical, or contracting work.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            3. Intellectual Property
          </h2>
          <p className="mt-2">
            All software, user interfaces, trademarks, logos, and documentation
            published by {COMPANY.legalName} are the property of{" "}
            {COMPANY.legalName} and are protected by applicable intellectual
            property laws.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">4. Contact</h2>
          <p className="mt-2">
            Questions regarding these Terms of Service may be directed to{" "}
            {COMPANY.legalName} at{" "}
            <a
              href={`mailto:${COMPANY.supportEmail}`}
              className="font-semibold text-slate-900 underline"
            >
              {COMPANY.supportEmail}
            </a>{" "}
            or by mail at {COMPANY.address.fullFormatted}.
          </p>
        </section>
      </div>
    </div>
  );
}
