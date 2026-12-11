import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/config/company";

export default function HomePage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
              <Building2 className="h-3.5 w-3.5 text-slate-900" />
              Florida Registered Software & Digital Products Company
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {COMPANY.legalName}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-slate-600 sm:text-xl">
              We design, build, and operate mobile applications, SaaS tools, and
              digital lead-generation platforms engineered for field
              professionals, contractors, and local businesses.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#products"
                className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800"
              >
                Explore Our Products
              </Link>
              <Link
                href="#contact"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Developer & Business Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Portfolio & Operating Brands
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Products & Digital Platforms
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Applications and web platforms developed, published, and
              maintained under {COMPANY.legalName}.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {COMPANY.products.map((product) => (
              <div
                key={product.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-xs transition hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {product.category}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800">
                      {product.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <a
                    href={product.url}
                    target={product.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      product.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:underline"
                  >
                    {product.url.startsWith("http")
                      ? "Visit Platform"
                      : "Request Product Info"}
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  {product.name.toLowerCase().includes("apexbid") && (
                    <Link
                      href="/privacy/apexbid"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-slate-900 hover:underline"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Privacy Policy
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-y border-slate-200 bg-slate-50 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                About {COMPANY.legalName}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Practical Software Built for Real-World Operations
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {COMPANY.legalName} is an independent software development
                company headquartered in South Florida. We focus on building
                reliable mobile applications for Android and modern cloud-backed
                web platforms that simplify estimating, compliance, and customer
                acquisition for trade businesses.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every application in our ecosystem is developed in-house with a
                strong emphasis on data privacy, transparent billing, and
                responsive user support.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <Code2 className="h-6 w-6 text-slate-900" />
                <h3 className="mt-4 font-bold text-slate-900">
                  Mobile App Publishing
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Native Android applications built with Kotlin and Jetpack
                  Compose for Google Play Store distribution.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <Layers className="h-6 w-6 text-slate-900" />
                <h3 className="mt-4 font-bold text-slate-900">
                  SaaS & Web Platforms
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Scalable cloud platforms connecting verified service
                  providers with qualified local demand.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <ShieldCheck className="h-6 w-6 text-slate-900" />
                <h3 className="mt-4 font-bold text-slate-900">
                  Compliance & Security
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Clear consent verification, strict data protection standards,
                  and transparent user controls.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <CheckCircle2 className="h-6 w-6 text-slate-900" />
                <h3 className="mt-4 font-bold text-slate-900">
                  Direct Developer Support
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Bilingual English and Spanish support for app users,
                  contractors, and business partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-12">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Official Contact & Verification Details
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  Developer & Business Support
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  For application support, account inquiries, legal notices, or
                  partnership requests regarding {COMPANY.legalName} or any of
                  our software products, contact our team directly using the
                  official channels below.
                </p>

                <div className="mt-8 space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Legal Entity Name
                      </p>
                      <p>{COMPANY.legalName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Registered Business Address
                      </p>
                      <p>{COMPANY.address.fullFormatted}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Support & Developer Email
                      </p>
                      <a
                        href={`mailto:${COMPANY.supportEmail}`}
                        className="text-slate-900 underline"
                      >
                        {COMPANY.supportEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Business Telephone
                      </p>
                      <a
                        href={`tel:${COMPANY.phoneHref}`}
                        className="text-slate-900 underline"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Support Hours
                      </p>
                      <p>{COMPANY.supportHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    App User & Google Play Support
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Need assistance with an app published by{" "}
                    <strong>{COMPANY.legalName}</strong> on Google Play, billing
                    inquiries, or data deletion requests? Send us an email with
                    the app name and your request details. We respond within one
                    business day.
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={`mailto:${COMPANY.supportEmail}?subject=Support%20Request%20-%20${encodeURIComponent(
                      COMPANY.legalName
                    )}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <Mail className="h-4 w-4" />
                    Email {COMPANY.supportEmail}
                  </a>
                  <a
                    href={`tel:${COMPANY.phoneHref}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
                  >
                    <Phone className="h-4 w-4" />
                    Call {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
