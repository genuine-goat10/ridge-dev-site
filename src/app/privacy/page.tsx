import { COMPANY } from "@/config/company";

export const metadata = {
  title: `Privacy Policy | ${COMPANY.legalName}`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Effective Date: January 1, {COMPANY.copyrightYear} ·{" "}
        {COMPANY.legalName}
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-900">1. Overview</h2>
          <p className="mt-2">
            {COMPANY.legalName} (&quot;we,&quot; &quot;our,&quot; or
            &quot;us&quot;) operates websites, web platforms, and mobile
            applications including ApexBid™ and LeadRadar Miami™. This Privacy
            Policy explains how we collect, use, store, and protect information
            when you use our websites and mobile applications.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            2. Information We Collect
          </h2>
          <p className="mt-2">
            Depending on the specific application or service you use, we may
            collect:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Contact details you voluntarily provide (such as name, business
              name, email address, phone number, or project ZIP code).
            </li>
            <li>
              Account, estimate, or work order data created inside our mobile
              and web tools.
            </li>
            <li>
              Basic device, diagnostics, and crash logs needed to maintain
              application stability and security.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            3. How We Use Information
          </h2>
          <p className="mt-2">
            We use collected information solely to operate and improve our
            software products, deliver requested service quotes, provide
            customer support, process authorized transactions, and comply with
            applicable legal obligations. We do not sell personal data to
            unrelated third-party data brokers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            4. Data Retention & Deletion Requests
          </h2>
          <p className="mt-2">
            You may request access to, correction of, or deletion of your
            account and personal information at any time by contacting{" "}
            <a
              href={`mailto:${COMPANY.supportEmail}`}
              className="font-semibold text-slate-900 underline"
            >
              {COMPANY.supportEmail}
            </a>
            . We process verified deletion requests promptly in accordance with
            applicable laws and Google Play policies.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">5. Contact Us</h2>
          <p className="mt-2">
            {COMPANY.legalName}
            <br />
            {COMPANY.address.fullFormatted}
            <br />
            Email: {COMPANY.supportEmail}
            <br />
            Phone: {COMPANY.phoneDisplay}
          </p>
        </section>
      </div>
    </div>
  );
}
