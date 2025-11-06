// app/terms/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | The Study Anchor",
  description:
    "Read the Terms & Conditions governing your use of The Study Anchor website, services, and content.",
  alternates: { canonical: "/terms" },
};

const LAST_UPDATED = "November 5, 2025";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-4xl px-6 py-12">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Terms & Conditions</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        {/* Intro */}
        <p className="mb-8">
          The following terms and conditions govern your use of{" "}
          <strong>The Study Anchor</strong> and its content as published on the
          Study Anchor website (the “Site”). By using the Site and/or any
          information, content or materials made available on the Site, you
          irrevocably agree that such use is subject to these Terms & Conditions
          (“Terms of Use”). If you do not agree to these Terms of Use, you may
          not use the Site.
        </p>

        {/* TOC */}
        <nav
          aria-label="Table of contents"
          className="mb-10 rounded-xl border p-5"
        >
          <h2 className="mb-3 text-lg font-semibold">Contents</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li><a className="hover:underline" href="#changes">Changes to These Terms</a></li>
            <li><a className="hover:underline" href="#services-sales">Our Services & Sales</a></li>
            <li><a className="hover:underline" href="#site-content">Site Content</a></li>
            <li><a className="hover:underline" href="#third-party-content">Third-Party Content</a></li>
            <li><a className="hover:underline" href="#limited-license">Limited Usage of Site Content</a></li>
            <li><a className="hover:underline" href="#user-content">User Content</a></li>
            <li><a className="hover:underline" href="#trademarks">Trademarks</a></li>
            <li><a className="hover:underline" href="#site-usage">Site Usage & Prohibited Conduct</a></li>
            <li><a className="hover:underline" href="#registered-users">Registered Users</a></li>
            <li><a className="hover:underline" href="#indemnification">Indemnification</a></li>
            <li><a className="hover:underline" href="#contact">Contact & Legal Information</a></li>
          </ul>
        </nav>

        {/* Sections */}
        <section id="changes" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Changes to These Terms</h2>
          <p>
            The Study Anchor expressly reserves the right to modify the Terms of
            Use at any time in its sole discretion, and without giving notice to
            you, by including such alterations and/or modifications in these
            Terms of Use. Any continued usage of the Site after the posting of
            such modified Terms of Use shall be deemed to indicate your
            irrevocable agreement to such modified Terms of Use. If at any point
            you do not agree to any modified Terms of Use, you may no longer use
            the Site.
          </p>
        </section>

        <section id="services-sales" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Our Services & Sales</h2>
          <p className="mb-4">
            We offer specialized coaching to aspirants to help them in their
            preparations for various competitive exams and provide them an edge
            over their competitors.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              All sales through this website are strictly{" "}
              <strong>non-refundable</strong> and <strong>non-transferable</strong>.
            </li>
            <li>
              In case of any dispute, the decision of the company’s management
              will be treated as final and binding.
            </li>
            <li>
              All legal issues will be settled in the courts of{" "}
              <strong>New Delhi, India</strong> only.
            </li>
          </ul>
        </section>

        <section id="site-content" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Site Content</h2>

          <h3 className="mt-4 text-xl font-semibold">The Study Anchor Content</h3>
          <p className="mt-2">
            Except as may be otherwise noted, the information and materials
            (including, without limitation, HTML, text, audio, video, white
            papers, press releases, datasheets, product descriptions, software
            and FAQs, and other content) available on or from the Site
            (collectively, “The Study Anchor Content”) are the copyrighted works
            of The Study Anchor and its licensors/associated authors. The Study
            Anchor expressly retains all right, title, and interest in and to The
            Study Anchor Content, including, without limitation, all intellectual
            property rights therein.
          </p>
          <p className="mt-2">
            Except as expressly permitted in these Terms of Use, any unauthorized
            usage of The Study Anchor Content by anybody who is outside The Study
            Anchor management or anywhere outside The Study Anchor website or
            event supported by The Study Anchor will be treated as a violation of
            copyrights and/or other applicable laws.
          </p>
          <p className="mt-2">
            The downloading or screen-recording of the content—videos, audio,
            text, HTML pages, mock tests, datasheets, and other content—available
            on the website is strictly prohibited. Anyone found downloading or
            screen-recording the content will be liable for strict legal action.
          </p>
        </section>

        <section id="third-party-content" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Third-Party Content</h2>
          <p>
            In addition to The Study Anchor Content, the Site may contain
            information and materials provided to The Study Anchor by third
            parties (“Third-Party Content”). Third-Party Content is the
            copyrighted work of its owner, which expressly retains all right,
            title and interest in and to the Third-Party Content, including, without
            limitation, all intellectual property rights therein.
          </p>
          <p className="mt-2">
            In addition to being subject to these Terms of Use, Third-Party
            Content may also be subject to different and/or additional terms of
            use and/or privacy policies of such third parties. Please contact The
            Study Anchor management or the applicable third party for further
            information regarding any such terms.
          </p>
        </section>

        <section id="limited-license" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Limited Usage of Site Content License</h2>
          <p>
            The Study Anchor grants you a limited, revocable, non-transferable,
            non-exclusive right to use the Site and the associated The Study
            Anchor Content and Third-Party Content (collectively, “Site Content”)
            by displaying the Site Content on your computer, and downloading and
            printing pages from the Site provided that:
          </p>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>such activity is solely for your personal, educational or other non-commercial use;</li>
            <li>you do not modify or prepare derivative works from the Site Content;</li>
            <li>you do not obscure, alter or remove any copyright notices on any Site pages or Site Content;</li>
            <li>you do not otherwise reproduce, redistribute or publicly display any of the Site Content; and</li>
            <li>you do not copy any Site Content to any other media or another storage format.</li>
          </ul>
        </section>

        <section id="user-content" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">User Content</h2>
          <p>
            If you elect to display, post, submit or otherwise make available to
            others on the Site any content or works of authorship, including,
            without limitation, images, software, audio files, text, or any other
            materials (collectively, “User Content”), you hereby grant to The
            Study Anchor a perpetual, irrevocable, royalty-free, worldwide,
            non-exclusive right and license, including the right to grant
            sublicenses to third parties, to use, reproduce, publicly display,
            publicly perform, prepare derivative works from, and distribute such
            User Content, for any purpose.
          </p>
          <p className="mt-2">
            You irrevocably represent and warrant that (i) you have all necessary
            power, authority, rights, title and/or licenses to grant the
            foregoing license; and (ii) the posting, submission, or display of
            User Content by you on the Site, and The Study Anchor’s exercise of
            the foregoing license, does not and will not (1) violate any law or
            (2) infringe any intellectual property right of any third party.
          </p>
          <p className="mt-2">
            You agree to indemnify, defend and hold The Study Anchor, its
            affiliates, directors, officers, employees and agents harmless from
            and against any and all losses, costs, damages, liabilities and
            expenses arising out of or related to any third-party claim resulting
            from a breach of the foregoing representations and warranties.
          </p>
        </section>

        <section id="trademarks" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Trademarks</h2>
          <p>
            All trademarks, service marks and logos included on the Site
            (“Marks”) are the property of The Study Anchor or third parties, and
            you may not use such Marks without the express, prior written consent
            of The Study Anchor or the applicable third party.
          </p>
        </section>

        <section id="site-usage" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Site Usage & Prohibited Conduct</h2>
          <p className="mb-2">
            You may not use the Site to post, transmit or link to:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              any advertisement, promotional materials or solicitation related to
              any product or service that is competitive with The Study Anchor
              products or services; or
            </li>
            <li>
              software or programs which contain any harmful code, including, but
              not limited to, viruses, worms, time bombs or Trojan horses.
            </li>
          </ul>
          <p className="mt-2">
            You may not deploy to the Site any robot, spider, site
            search/retrieval application, or other application designed to
            retrieve or index information from the Site (“data mining”).
          </p>
        </section>

        <section id="registered-users" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Registered Users</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              You agree that the information you provide in connection with your
              registration will be current, complete and accurate.
            </li>
            <li>
              You agree not to choose a username that violates any law or the
              intellectual property rights of others, or is offensive; The Study
              Anchor reserves the right to reject any username for any reason or
              no reason.
            </li>
            <li>
              You agree not to transfer, sell, convey or assign the right to use
              the Site to any third party without The Study Anchor’s prior
              written consent, and not to permit any third party to use your
              username and password to access the Site.
            </li>
            <li>
              You are responsible for the conduct of any party that uses your
              account, whether or not authorized by you, and for any breach of
              Site security related to your username and/or password.
            </li>
          </ul>
        </section>

        <section id="indemnification" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Indemnification</h2>
          <p>
            You irrevocably agree to indemnify, defend and hold The Study Anchor,
            its affiliates, directors, officers, employees and agents harmless
            from and against any and all losses, costs, damages, liabilities and
            expenses (including attorneys’ fees) arising out of or related to
            your use of the Site.
          </p>
        </section>

        <section id="contact" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-semibold">Contact & Legal Information</h2>
          <p className="mb-2">
            You can contact us if you notice that the information we are holding
            is incorrect or incomplete. Please email us at{" "}
            <a className="underline" href="mailto:contact@thestudyanchor.com">
              contact@thestudyanchor.com
            </a>.
          </p>
          <div className="mt-4">
            <p><strong>Legal Name:</strong> Study Anchor Education Private Limited</p>
            <p className="mt-2"><strong>Registered Office:</strong></p>
            <address className="not-italic">
              503, Spice Club, CGOWS Plot No. 36,<br />
              Ballabgarh, Faridabad, Haryana – 121004, India
            </address>
          </div>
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
