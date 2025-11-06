// app/privacy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | The Study Anchor",
  description:
    "Learn how The Study Anchor collects, uses, and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "August 24, 2025";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-4xl px-6 py-12">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Learn how we collect, use and protect your personal information
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        {/* Intro */}
        <p className="mb-8">
          This Privacy Policy describes our policies and procedures on the
          collection, use and disclosure of your information when you use the
          Service and tells you about your privacy rights and how the law
          protects you. By using the Service, you agree to the collection and
          use of information in accordance with this Privacy Policy.
        </p>

        {/* TOC */}
        <nav aria-label="Table of contents" className="mb-10 rounded-xl border p-5">
          <h2 className="mb-3 text-lg font-semibold">Contents</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><a className="hover:underline" href="#interpretation-definitions">Interpretation & Definitions</a></li>
            <li><a className="hover:underline" href="#collecting-using">Collecting & Using Your Personal Data</a></li>
            <li><a className="hover:underline" href="#tracking-cookies">Tracking Technologies & Cookies</a></li>
            <li><a className="hover:underline" href="#use-of-data">Use of Your Personal Data</a></li>
            <li><a className="hover:underline" href="#retention">Retention of Your Personal Data</a></li>
            <li><a className="hover:underline" href="#transfer">Transfer of Your Personal Data</a></li>
            <li><a className="hover:underline" href="#delete">Delete Your Personal Data</a></li>
            <li><a className="hover:underline" href="#disclosure">Disclosure of Your Personal Data</a></li>
            <li><a className="hover:underline" href="#security">Security of Your Personal Data</a></li>
            <li><a className="hover:underline" href="#children">Children’s Privacy</a></li>
            <li><a className="hover:underline" href="#links">Links to Other Websites</a></li>
            <li><a className="hover:underline" href="#changes">Changes to this Privacy Policy</a></li>
            <li><a className="hover:underline" href="#contact">Contact Us</a></li>
            <li><a className="hover:underline" href="#company-info">Company Information</a></li>
          </ul>
        </nav>

        {/* Interpretation & Definitions */}
        <section id="interpretation-definitions" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Interpretation and Definitions</h2>

          <h3 className="mt-4 text-xl font-semibold">Interpretation</h3>
          <p className="mt-2">
            Words whose initial letter is capitalized have meanings defined under
            the following conditions. The following definitions shall have the
            same meaning regardless of whether they appear in singular or plural.
          </p>

          <h3 className="mt-6 text-xl font-semibold">Definitions</h3>
          <ul className="mt-2 list-disc pl-5 space-y-2">
            <li><strong>Account</strong> means a unique account created for you to access our Service or parts of our Service.</li>
            <li><strong>Affiliate</strong> means an entity that controls, is controlled by or is under common control with a party, where “control” means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</li>
            <li><strong>Company</strong> (referred to as either “the Company”, “We”, “Us” or “Our”) refers to <strong>Study Anchor Education Private Limited</strong>, 503, Spice Club, CGOWS Plot No. 36, Ballabgarh, Faridabad, Haryana – 121004.</li>
            <li><strong>Cookies</strong> are small files placed on your device that store details of your browsing history among other uses.</li>
            <li><strong>Country</strong> refers to: <strong>Haryana, India</strong>.</li>
            <li><strong>Device</strong> means any device that can access the Service such as a computer, cellphone, or digital tablet.</li>
            <li><strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.</li>
            <li><strong>Service</strong> refers to the Website.</li>
            <li><strong>Service Provider</strong> means any natural or legal person who processes data on behalf of the Company.</li>
            <li><strong>Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself.</li>
            <li><strong>Website</strong> refers to <strong>The Study Anchor</strong>, accessible from <a className="underline" href="https://thestudyanchor.com/" target="_blank" rel="noopener noreferrer">https://thestudyanchor.com/</a></li>
            <li><strong>You</strong> means the individual accessing or using the Service, or the company or other legal entity on whose behalf the individual is accessing or using the Service, as applicable.</li>
          </ul>
        </section>

        {/* Collecting & Using */}
        <section id="collecting-using" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Collecting and Using Your Personal Data</h2>

          <h3 className="mt-4 text-xl font-semibold">Types of Data Collected</h3>
          <h4 className="mt-3 font-semibold">Personal Data</h4>
          <p className="mt-2">
            While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you, including:
          </p>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Email address</li>
            <li>First name and last name</li>
            <li>Phone number</li>
            <li>Address, State, Province, ZIP/Postal code, City</li>
            <li>Usage Data</li>
          </ul>

          <h4 className="mt-5 font-semibold">Usage Data</h4>
          <p className="mt-2">
            Usage Data is collected automatically when using the Service and may
            include your IP address, browser type and version, pages visited,
            timestamps, time spent on pages, unique identifiers and other
            diagnostic data. When accessing via a mobile device, we may collect
            device type, unique ID, IP, OS, browser type and other diagnostics.
          </p>
        </section>

        {/* Cookies */}
        <section id="tracking-cookies" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Tracking Technologies and Cookies</h2>
          <p>
            We use Cookies and similar technologies (beacons, tags, scripts) to
            track activity and store certain information to improve and analyze
            our Service.
          </p>

          <h3 className="mt-4 text-xl font-semibold">Cookies We Use</h3>
          <ul className="mt-2 list-disc pl-5 space-y-2">
            <li>
              <strong>Necessary / Essential Cookies</strong> (Session, administered by us) — required to provide core services, authenticate users, and prevent fraud.
            </li>
            <li>
              <strong>Cookies Policy / Notice Acceptance Cookies</strong> (Persistent, administered by us) — records a user’s cookie consent state.
            </li>
            <li>
              <strong>Functionality Cookies</strong> (Persistent, administered by us) — remembers choices such as login details or language preferences.
            </li>
          </ul>
          <p className="mt-3">
            You can set your browser to refuse Cookies or alert you when Cookies
            are sent. If you refuse Cookies, some parts of the Service may not
            function properly. For more details, see our Cookies Policy or the
            Cookies section of this Privacy Policy.
          </p>
        </section>

        {/* Use of Data */}
        <section id="use-of-data" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Use of Your Personal Data</h2>
          <p>The Company may use Personal Data to:</p>
          <ul className="mt-2 list-disc pl-5 space-y-2">
            <li>Provide and maintain our Service, including usage monitoring.</li>
            <li>Manage your Account and provide registered-user functionalities.</li>
            <li>Perform contracts, including purchases or other agreements.</li>
            <li>Contact you via email, calls, SMS, or push notifications for updates and security notices.</li>
            <li>Provide news, offers, and general information about related goods/services unless you opt out.</li>
            <li>Manage and respond to your requests.</li>
            <li>Support business transfers (e.g., merger, acquisition) where Personal Data may be transferred.</li>
            <li>Conduct analysis, identify trends, measure campaign effectiveness, and improve our services and experience.</li>
          </ul>

          <h3 className="mt-5 text-xl font-semibold">Sharing Your Personal Information</h3>
          <ul className="mt-2 list-disc pl-5 space-y-2">
            <li><strong>With Service Providers</strong> to monitor and analyze the Service and to contact you.</li>
            <li><strong>For business transfers</strong> in connection with mergers, asset sales, financing, or acquisitions.</li>
            <li><strong>With Affiliates</strong> who will be required to honor this Privacy Policy.</li>
            <li><strong>With business partners</strong> to offer you certain products, services or promotions.</li>
            <li><strong>With other users</strong> when you share information in public areas.</li>
            <li><strong>With your consent</strong> for any other purpose.</li>
          </ul>
        </section>

        {/* Retention */}
        <section id="retention" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Retention of Your Personal Data</h2>
          <p>
            We retain Personal Data only as long as necessary for purposes set
            out in this Policy, to comply with legal obligations, resolve
            disputes, and enforce agreements. Usage Data is generally retained
            for a shorter period unless needed to improve security/functionality
            or where law requires longer retention.
          </p>
        </section>

        {/* Transfer */}
        <section id="transfer" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Transfer of Your Personal Data</h2>
          <p>
            Your information may be processed at our operating offices and other
            locations where processing parties are based, which may be outside
            your jurisdiction. We take reasonable steps to ensure secure
            treatment and will not transfer Personal Data without adequate
            controls in place, including data security.
          </p>
        </section>

        {/* Delete */}
        <section id="delete" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Delete Your Personal Data</h2>
          <p>
            You may request deletion of Personal Data we hold about you. The
            Service may allow deletion from within your account settings. You
            can also contact us to access, correct, or delete your information.
            We may retain certain information where we have a legal obligation
            or lawful basis.
          </p>
        </section>

        {/* Disclosure */}
        <section id="disclosure" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Disclosure of Your Personal Data</h2>
          <h3 className="mt-3 text-xl font-semibold">Business Transactions</h3>
          <p>
            If the Company is involved in a merger, acquisition, or asset sale,
            your Personal Data may be transferred. We will provide notice before
            the transfer and before it becomes subject to a different policy.
          </p>

          <h3 className="mt-5 text-xl font-semibold">Law Enforcement</h3>
          <p>
            Under certain circumstances, we may be required to disclose Personal
            Data if required by law or in response to valid requests by public
            authorities.
          </p>

          <h3 className="mt-5 text-xl font-semibold">Other Legal Requirements</h3>
          <p>We may disclose Personal Data in good faith to:</p>
          <ul className="mt-2 list-disc pl-5 space-y-2">
            <li>Comply with a legal obligation</li>
            <li>Protect and defend Company rights or property</li>
            <li>Prevent or investigate possible wrongdoing</li>
            <li>Protect the personal safety of users or the public</li>
            <li>Protect against legal liability</li>
          </ul>
        </section>

        {/* Security */}
        <section id="security" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Security of Your Personal Data</h2>
          <p>
            We strive to use commercially acceptable means to protect Personal
            Data, but no method of transmission over the Internet or electronic
            storage is 100% secure. Absolute security cannot be guaranteed.
          </p>
        </section>

        {/* Children */}
        <section id="children" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Children’s Privacy</h2>
          <p>
            Our Service does not address anyone under 13. We do not knowingly
            collect personal data from anyone under 13. If you are a parent or
            guardian and become aware that your child has provided Personal Data,
            please contact us so we can remove it. Where consent is required by
            law, we may require parental consent before collection/use.
          </p>
        </section>

        {/* Links */}
        <section id="links" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Links to Other Websites</h2>
          <p>
            Our Service may contain links to websites not operated by us. If you
            click a third-party link, you will be directed to that site. We
            strongly advise reviewing the Privacy Policy of every site you visit.
            We have no control over and assume no responsibility for content,
            policies, or practices of third-party sites or services.
          </p>
        </section>

        {/* Changes */}
        <section id="changes" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Changes to this Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you by posting the new Privacy Policy on this page, updating the
            “Last updated” date, and, where appropriate, via email and/or a
            prominent notice on our Service before changes take effect.
          </p>
          <p className="mt-2">
            You are advised to review this Privacy Policy periodically for any
            changes. Changes are effective when posted on this page.
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Contact Us</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              By email:{" "}
              <a className="underline" href="mailto:contact@thestudyanchor.com">
                contact@thestudyanchor.com
              </a>
            </li>
            <li>
              On the web:{" "}
              <a
                className="underline"
                href="https://thestudyanchor.com/contact"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://thestudyanchor.com/contact
              </a>
            </li>
            <li>By phone: +91 9211613533</li>
          </ul>
        </section>

        {/* Company Info */}
        <section id="company-info" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Company Information</h2>
          <p><strong>Legal Name:</strong> Study Anchor Education Private Limited</p>
          <p className="mt-2"><strong>Address (Registered Office):</strong></p>
          <address className="not-italic">
            503, Spice Club, CGOWS Plot No. 36,<br />
            Ballabgarh, Faridabad, Haryana – 121004, India
          </address>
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
