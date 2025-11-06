// app/refund-policy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | The Study Anchor",
  description:
    "Understand our refund and cancellation policies for courses, mentorship, and educational services.",
  alternates: { canonical: "/refund-policy" },
};

const LAST_UPDATED = "6 October 2025";

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-4xl px-6 py-12">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">
            Refund & Cancellation Policy
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Understanding our refund and cancellation policies for courses,
            mentorship, and services
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        {/* Overview */}
        <section id="overview" className="mb-10 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-3">Policy Overview</h2>
          <p className="mb-3">
            At <strong>The Study Anchor</strong>, we strive to provide the best
            educational experience. This refund and cancellation policy
            outlines the terms and conditions for refunds on our courses,
            mentorship programs, and other services.
          </p>
          <p>
            Please read this policy carefully before making any payment. By
            enrolling in our services, you agree to the terms outlined below.
          </p>
        </section>

        {/* Cancellation Policy */}
        <section id="cancellation" className="mb-10 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-3">Cancellation Policy</h2>
          <p className="mb-3">
            We can cancel your order if a request is made within{" "}
            <strong>24 hours of placing the order.</strong> The request must be
            made via email or phone using your registered contact details.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Email:{" "}
              <a
                href="mailto:contact@thestudyanchor.com"
                className="underline"
              >
                contact@thestudyanchor.com
              </a>
            </li>
            <li>Phone: +91-92116 13533</li>
            <li>
              Please include your registered email ID and phone number used
              during registration when making your cancellation request.
            </li>
          </ul>
        </section>

        {/* Refund Policy */}
        <section id="refund" className="mb-10 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-3">Refund Policy</h2>
          <h3 className="text-xl font-semibold mt-4">Test Preparation Courses</h3>
          <p className="mt-2">
            All Test Preparation course products (CAT, CLAT, CUET, IPM, BBA,
            Mass Communication, Hotel Management, etc.) can be refunded within{" "}
            <strong>15 days of delivery</strong> if you are unsatisfied with the
            product.
          </p>

          <h3 className="text-xl font-semibold mt-6">Refund Conditions</h3>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>
              Refund requests must be submitted via email to{" "}
              <a
                href="mailto:contact@thestudyanchor.com"
                className="underline"
              >
                contact@thestudyanchor.com
              </a>{" "}
              or by calling <strong>+91-92116 13533</strong> within 15 days from
              delivery.
            </li>
            <li>
              For products damaged during delivery, shipping charges will be
              borne by the Company.
            </li>
            <li>
              For other reasons, users must arrange product return at their own
              cost.
            </li>
            <li>
              Do not accept any package that appears tampered, opened or damaged
              upon delivery.
            </li>
            <li>
              Products must be returned in original condition and packaging,
              along with original invoices.
            </li>
            <li>
              Products showing any signs of usage or damage will not be accepted
              for return.
            </li>
          </ul>

          <div className="mt-4 p-4 border-l-4 border-red-500 bg-red-50 text-sm text-red-700">
            <strong>Important Notice:</strong> No refund will be provided after
            15 days from delivery.
          </div>
        </section>

        {/* Refund Processing */}
        <section id="processing" className="mb-10 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-3">Refund Processing</h2>
          <p>
            Refunds will be processed to your bank account within{" "}
            <strong>10 working days</strong> of receiving the returned product.
          </p>
        </section>

        {/* How to Request */}
        <section id="how-to-request" className="mb-10 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-3">
            How to Request a Refund
          </h2>

          <h3 className="text-xl font-semibold mt-4">Contact Methods</h3>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>
              <strong>Email Request:</strong>{" "}
              <a
                href="mailto:contact@thestudyanchor.com"
                className="underline"
              >
                contact@thestudyanchor.com
              </a>
            </li>
            <li>
              <strong>Call Us:</strong> +91-92116 13533
            </li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Important Notes</h3>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Include your registered email ID and phone number.</li>
            <li>Provide your order details and payment reference number.</li>
            <li>Refunds will be issued to the original payment method.</li>
            <li>Bank charges or processing fees may apply.</li>
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="mb-10 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-3">Contact Us</h2>
          <p className="mb-3">
            For any questions regarding our refund and cancellation policy,
            reach out to us using the details below:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Email:{" "}
              <a
                href="mailto:contact@thestudyanchor.com"
                className="underline"
              >
                contact@thestudyanchor.com
              </a>
            </li>
            <li>Phone: +91-92116 13533</li>
            <li>Office Hours: Monday – Saturday, 9:00 AM to 6:00 PM</li>
          </ul>
        </section>

        {/* Back link */}
        <div className="mt-12">
          <Link href="/" className="underline">
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
