import React from "react";
import { Link } from "react-router-dom";
import { InfoPage } from "@/pages/Info";
import {
  LEGAL_ADDRESS,
  LEGAL_BRAND_NAME,
  LEGAL_EMAIL,
  LEGAL_ENTITY_NAME,
  LEGAL_JURISDICTION,
  LEGAL_SITE_URL,
  LEGAL_SUPPORT_HOURS,
  LEGAL_UPDATED,
} from "@/content/legal";

const LegalBody: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mx-auto max-w-3xl space-y-6">
    <p className="rounded-xl border-2 border-foreground bg-secondary/60 p-4 font-mono text-xs">
      <strong>Legal Entity:</strong> {LEGAL_ENTITY_NAME} · <strong>Platform:</strong> {LEGAL_BRAND_NAME} (
      {LEGAL_SITE_URL}) · <strong>Address:</strong> {LEGAL_ADDRESS} · <strong>Last updated:</strong> {LEGAL_UPDATED}
    </p>
    <div className="deep-prose">{children}</div>
  </div>
);

const ContactEmail: React.FC = () => (
  <a className="font-semibold underline" href={`mailto:${LEGAL_EMAIL}`}>
    {LEGAL_EMAIL}
  </a>
);

/* ---------------- Terms & Conditions ---------------- */
export const TermsPage: React.FC = () => (
  <InfoPage
    eyebrow="Legal · Terms & Conditions"
    title={
      <>
        Terms and <span className="mark-lime">Conditions</span>
      </>
    }
    intro={`These Terms and Conditions govern your access to and use of ${LEGAL_BRAND_NAME} (${LEGAL_SITE_URL}), including programs, workshops, portals, and payment transactions operated by ${LEGAL_ENTITY_NAME}.`}
  >
    <LegalBody>
      <h2>1. Operator &amp; Legal Entity</h2>
      <p>
        {LEGAL_BRAND_NAME} ({LEGAL_SITE_URL}) is owned and operated from India by{" "}
        <strong>{LEGAL_ENTITY_NAME}</strong>, with its registered place of business at{" "}
        <strong>{LEGAL_ADDRESS}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By accessing
        the website, registering an account, enrolling in any workshop or cohort, or making a payment, you agree to
        these Terms, our <Link to="/privacy">Privacy Policy</Link>, our{" "}
        <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link>, and our{" "}
        <Link to="/delivery-policy">Service Delivery Policy</Link>.
      </p>

      <h2>2. Scope of Services</h2>
      <p>
        {LEGAL_BRAND_NAME} provides AI-readiness educational resources, open-source project challenges, self-paced
        quests, and—when scheduled—packaged live workshops, bootcamps, cohort programs, and institutional Nodal Hub
        learning tracks. Free community pathways remain free; any paid workshop or cohort clearly displays its exact fee
        (in Indian Rupees, INR), deliverables, and schedule prior to checkout.
      </p>

      <h2>3. Eligibility &amp; Accounts</h2>
      <ul>
        <li>
          Self-service registration on {LEGAL_SITE_URL} is intended for individuals aged <strong>18 years or older</strong>.
          Minors may participate only through verified parental consent or authorized institutional school programmes
          approved under our child-safeguarding review.
        </li>
        <li>You agree to provide accurate registration details and keep your account credentials secure.</li>
        <li>
          We may suspend or terminate access if an account is misused, shared unlawfully, or violates these Terms.
        </li>
      </ul>

      <h2>4. Payments, Pricing &amp; Payment Gateways</h2>
      <ul>
        <li>
          All fees for paid workshops, cohorts, or programs are stated in <strong>INR (₹)</strong>. Where statutory
          taxes (such as GST, if applicable) apply, they are shown transparently before payment confirmation.
        </li>
        <li>
          Online payments are processed securely through RBI-authorized third-party payment gateways (such as{" "}
          <strong>PhonePe</strong> or comparable licensed payment aggregators) supporting UPI, cards, and net banking.
          Transactions are also subject to the payment gateway&apos;s terms.
        </li>
        <li>
          {LEGAL_BRAND_NAME} does <strong>not</strong> store your full card number, CVV, UPI PIN, or net-banking
          credentials.
        </li>
      </ul>

      <h2>5. Refunds &amp; Cancellations</h2>
      <p>
        All cancellations, cohort transfers, failed/duplicate payment reversals, and refund timelines are governed by our{" "}
        <Link to="/refund-policy">Refund, Cancellation &amp; Delivery Policy</Link>.
      </p>

      <h2>6. Intellectual Property &amp; Acceptable Use</h2>
      <ul>
        <li>
          Open-source repositories published under explicit open-source licences (such as MIT) may be used in accordance
          with those licences.
        </li>
        <li>
          Website content, brand marks, paid workshop decks, proprietary assessments, and curated cohort materials remain
          the intellectual property of {LEGAL_ENTITY_NAME} or respective licensors. You may not resell, scrape in bulk,
          or commercially redistribute paid materials without prior written permission.
        </li>
        <li>
          You must not attempt unauthorized access, probe infrastructure, upload malware, or submit unlawful,
          defamatory, or infringing content.
        </li>
      </ul>

      <h2>7. Educational &amp; AI Output Disclaimer</h2>
      <p>
        Materials, quests, and AI-assisted workflows on {LEGAL_SITE_URL} are for educational and capability-building
        purposes only. They do not constitute legal, medical, financial, or employment guarantees, nor do they promise
        specific placement or business outcomes. Under our Human-in-the-Loop (HEITL) principles, you remain responsible
        for reviewing and verifying any AI-assisted work you use or publish.
      </p>

      <h2>8. Limitation of Liability</h2>
      <p>
        Services are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. To the maximum extent
        permitted by Indian law, {LEGAL_ENTITY_NAME} shall not be liable for indirect, incidental, or consequential
        damages. Our aggregate liability for any claim arising out of a paid service shall not exceed the fee actually
        paid by you for that specific service in the preceding 12 months (or ₹1,000 for free services). Nothing in
        these Terms limits non-waivable statutory rights under the Consumer Protection Act, 2019.
      </p>

      <h2>9. Governing Law &amp; Dispute Resolution</h2>
      <p>
        These Terms are governed by the laws of India. Before initiating formal proceedings, please write to{" "}
        <ContactEmail /> so we can seek an amicable resolution within 30 days. Subject to applicable law, courts in{" "}
        <strong>{LEGAL_JURISDICTION}</strong> have exclusive jurisdiction.
      </p>

      <h2>10. Contact &amp; Grievance Redressal</h2>
      <p>
        <strong>Grievance Officer:</strong> {LEGAL_ENTITY_NAME}
        <br />
        <strong>Address:</strong> {LEGAL_ADDRESS}
        <br />
        <strong>Email:</strong> <ContactEmail />
        <br />
        We acknowledge complaints within 48 hours and aim to resolve them within 30 days.
      </p>
    </LegalBody>
  </InfoPage>
);

/* ---------------- Privacy Policy ---------------- */
export const PrivacyPage: React.FC = () => (
  <InfoPage
    eyebrow="Legal · Privacy Policy"
    title={
      <>
        Privacy <span className="mark-lime">Policy</span>
      </>
    }
    intro={`How ${LEGAL_ENTITY_NAME} (operating ${LEGAL_BRAND_NAME} at ${LEGAL_SITE_URL}) collects, uses, stores, and protects your personal data under India's Digital Personal Data Protection Act, 2023.`}
  >
    <LegalBody>
      <h2>1. Data Fiduciary &amp; Scope</h2>
      <p>
        This Privacy Policy applies to personal data processed through {LEGAL_SITE_URL} by{" "}
        <strong>{LEGAL_ENTITY_NAME}</strong>, located at <strong>{LEGAL_ADDRESS}</strong>. It is structured to align
        with the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and the Information Technology
        Act, 2000 and applicable rules.
      </p>

      <h2>2. Personal Data We Collect</h2>
      <ul>
        <li>
          <strong>Registration &amp; Inquiry Data:</strong> Name, email address, selected role (Student, Faculty,
          Institution, Practitioner, Teacher, or AI Agent operator), optional organization name, and project message
          submitted via <code>/join</code>.
        </li>
        <li>
          <strong>Account &amp; OAuth Data:</strong> If you sign in with Google or GitHub, we receive basic identity
          fields (name, email, avatar URL) solely to authenticate your session. We do not access your Gmail, Drive,
          contacts, or private repositories.
        </li>
        <li>
          <strong>Payment &amp; Billing References:</strong> When you pay for a workshop, cohort, or service through a
          licensed payment gateway (such as PhonePe), we receive transaction identifiers, payment status, amount, and
          billing contact details for receipts and tax compliance. We never receive or store card numbers, CVV, or UPI
          PINs.
        </li>
        <li>
          <strong>Technical &amp; Local Storage Data:</strong> Standard hosting logs (IP address, browser user agent) for
          security and uptime, plus browser-local storage for reading depth and self-paced quest progress.
        </li>
      </ul>

      <h2>3. Purpose &amp; Lawful Basis</h2>
      <ul>
        <li>To respond to registration requests, match learners/mentors, and run cohorts or workshops.</li>
        <li>To authenticate your account and secure the platform against abuse.</li>
        <li>To process payments, issue invoices/receipts, handle refunds, and satisfy Indian tax and audit laws.</li>
        <li>To send service updates, and optional program announcements only where you have consented.</li>
      </ul>

      <h2>4. Sharing &amp; Service Providers</h2>
      <p>
        We do <strong>not</strong> sell your personal data and do not run third-party advertising trackers. We share
        necessary data only with contracted infrastructure and service providers:
      </p>
      <ul>
        <li>
          <strong>Supabase</strong> (database &amp; authentication)
        </li>
        <li>
          <strong>Vercel</strong> (web hosting &amp; delivery)
        </li>
        <li>
          <strong>Google / GitHub</strong> (only when you choose OAuth sign-in)
        </li>
        <li>
          <strong>Licensed Payment Gateway (e.g., PhonePe)</strong> (only when you initiate a paid transaction)
        </li>
      </ul>
      <p>
        We may disclose data if required by applicable law, court order, or statutory authority. Google user data
        received via OAuth is used strictly in accordance with the Google API Services User Data Policy (Limited Use).
      </p>

      <h2>5. Retention &amp; Deletion</h2>
      <ul>
        <li>
          Inquiry and account records are retained while your account/engagement is active and deleted within{" "}
          <strong>30 days</strong> of a verified erasure request at <ContactEmail />, unless legal retention applies.
        </li>
        <li>
          Payment and invoicing records are retained as required under Indian tax and accounting laws (typically up to 8
          years).
        </li>
      </ul>

      <h2>6. Your Rights Under the DPDP Act, 2023</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Obtain a summary of the personal data we process about you and how it is used;</li>
        <li>Request correction, completion, or updating of inaccurate personal data;</li>
        <li>Request erasure of your personal data and withdraw consent at any time;</li>
        <li>Nominate another individual to exercise your rights in the event of death or incapacity; and</li>
        <li>
          Lodge a grievance with our Grievance Officer first, and escalate unresolved issues to the Data Protection
          Board of India.
        </li>
      </ul>

      <h2>7. Children&apos;s Privacy</h2>
      <p>
        Self-registration on {LEGAL_SITE_URL} is strictly for individuals aged 18+. We do not knowingly collect personal
        data from minors without verifiable parental or school-authorized consent. If you believe a minor&apos;s data
        was submitted without authorization, write to <ContactEmail /> for immediate deletion.
      </p>

      <h2>8. Security &amp; Breach Reporting</h2>
      <p>
        We use HTTPS encryption, role-based access controls, and Row-Level Security (RLS) policies. In the event of a
        personal data breach affecting your rights, we will notify affected users and the Data Protection Board as
        required by law.
      </p>

      <h2>9. Grievance Officer</h2>
      <p>
        <strong>Name:</strong> {LEGAL_ENTITY_NAME}
        <br />
        <strong>Address:</strong> {LEGAL_ADDRESS}
        <br />
        <strong>Email:</strong> <ContactEmail />
        <br />
        <strong>Response SLA:</strong> Acknowledgement within 48 hours; resolution within 30 days.
      </p>
    </LegalBody>
  </InfoPage>
);

/* ---------------- Refund, Cancellation & Delivery Policy ---------------- */
export const RefundPolicyPage: React.FC = () => (
  <InfoPage
    eyebrow="Legal · Refunds & Delivery"
    title={
      <>
        Refund, Cancellation &amp; <span className="mark-lime">Delivery Policy</span>
      </>
    }
    intro={`Transparent rules for online payments, cancellations, refunds, and digital service delivery on ${LEGAL_BRAND_NAME} (${LEGAL_SITE_URL}), operated by ${LEGAL_ENTITY_NAME}.`}
  >
    <LegalBody>
      <h2>1. Free Resources vs. Paid Offerings</h2>
      <p>
        Core study guides, open-source repositories, and self-paced quests on {LEGAL_SITE_URL} are free (₹0). This
        policy applies whenever you purchase a paid workshop, cohort seat, bootcamp, digital toolkit, or institutional
        advisory engagement through our payment gateway (such as PhonePe).
      </p>

      <h2>2. Service Delivery &amp; Shipping Policy (Digital-First)</h2>
      <ul>
        <li>
          <strong>No Physical Shipping:</strong> {LEGAL_BRAND_NAME} delivers workshops, cohorts, portals, and digital
          materials electronically via {LEGAL_SITE_URL}, email, and live online session links. There are{" "}
          <strong>no physical shipping charges or courier timelines</strong> unless expressly specified on an event page.
        </li>
        <li>
          <strong>Delivery Timeline:</strong> Self-paced digital access is provisioned immediately upon successful
          payment confirmation (and in any case within 24 hours). Live workshops and cohorts are delivered on the
          published schedule shared at registration.
        </li>
      </ul>

      <h2>3. Cancellation &amp; Refund Rules (Workshops &amp; Cohorts)</h2>
      <ul>
        <li>
          <strong>7 or more days before program start:</strong> Eligible for a <strong>100% refund</strong> or a free
          transfer to a future batch.
        </li>
        <li>
          <strong>3 to 6 days before program start:</strong> Eligible for a <strong>50% refund</strong> or a{" "}
          <strong>100% credit</strong> toward another scheduled workshop/cohort within 6 months.
        </li>
        <li>
          <strong>Less than 48 hours before start or after commencement:</strong> Non-refundable, as cohort seats and
          mentor allocations are locked.
        </li>
        <li>
          <strong>Cancellation or Rescheduling by Us:</strong> If {LEGAL_BRAND_NAME} cancels or reschedules a paid
          session and the new schedule does not work for you, you receive a <strong>100% full refund</strong>.
        </li>
      </ul>

      <h2>4. Institutional &amp; Advisory Engagements</h2>
      <p>
        Institutional Nodal Hub pilots, enterprise AI transformation assessments, and consulting retainers are governed by
        the mutually signed Statement of Work (SoW) or Memorandum of Understanding (MoU). Milestone fees already
        delivered are non-refundable; unutilized advance balances are refunded per the agreed contract terms.
      </p>

      <h2>5. Failed, Pending, or Duplicate Transactions</h2>
      <p>
        If your bank account or UPI/card is debited for a failed or duplicate transaction without booking confirmation,
        the amount is automatically reversed by your bank/payment gateway or refunded by us within{" "}
        <strong>5 to 7 business days</strong> upon verification.
      </p>

      <h2>6. Refund Processing Method &amp; Timeline</h2>
      <ul>
        <li>
          Approved refunds are credited strictly to the <strong>original payment method</strong> (UPI, card, or bank
          account) used at checkout. Cash refunds are not issued.
        </li>
        <li>
          Once approved, refunds are initiated within <strong>2 business days</strong> and typically reflect in{" "}
          <strong>5 to 7 business days</strong> depending on your bank/UPI provider.
        </li>
      </ul>

      <h2>7. How to Request a Cancellation or Refund</h2>
      <p>
        Email <ContactEmail /> with your <strong>Full Name</strong>, <strong>Registered Email</strong>,{" "}
        <strong>Order / Transaction ID</strong>, <strong>Program Name</strong>, and <strong>Reason</strong>.
        <br />
        <strong>Operator:</strong> {LEGAL_ENTITY_NAME}, {LEGAL_ADDRESS}.
      </p>
    </LegalBody>
  </InfoPage>
);

/* ---------------- Service Delivery (Shipping & Delivery) Policy ---------------- */
export const ServiceDeliveryPage: React.FC = () => (
  <InfoPage
    eyebrow="Legal · Service Delivery"
    title={
      <>
        Service Delivery &amp; <span className="mark-lime">Shipping Policy</span>
      </>
    }
    intro={`How digital resources, portal access, and live cohort/workshop sessions are delivered on ${LEGAL_BRAND_NAME} (${LEGAL_SITE_URL}), operated by ${LEGAL_ENTITY_NAME}.`}
  >
    <LegalBody>
      <h2>1. Electronic Delivery Only (No Physical Shipping)</h2>
      <p>
        {LEGAL_BRAND_NAME} provides online educational programs, digital study guides, open-source repositories, and live
        online workshops or cohorts. <strong>No physical goods are shipped</strong> unless explicitly stated on a specific
        event registration page, and no physical courier or shipping fees apply.
      </p>

      <h2>2. Delivery Timelines</h2>
      <ul>
        <li>
          <strong>Free Community &amp; Self-Paced Resources:</strong> Accessible immediately on {LEGAL_SITE_URL} without
          waiting periods.
        </li>
        <li>
          <strong>Paid Digital Access &amp; Toolkits:</strong> Provisioned automatically upon payment confirmation from
          PhonePe / our payment gateway, and no later than <strong>24 hours</strong> via confirmation email to your
          registered email address.
        </li>
        <li>
          <strong>Live Workshops &amp; Cohorts:</strong> Session links, calendar invites, and onboarding instructions are
          emailed immediately upon enrollment or at least <strong>24 hours before the scheduled start time</strong>.
        </li>
      </ul>

      <h2>3. Non-Delivery or Access Issues</h2>
      <p>
        If you have completed a payment and do not receive confirmation or portal access within 24 hours, please email{" "}
        <ContactEmail /> with your <strong>Order / Transaction ID</strong> and registered email. We acknowledge access
        tickets within 48 hours and resolve or refund per our <Link to="/refund-policy">Refund Policy</Link>.
      </p>
    </LegalBody>
  </InfoPage>
);

/* ---------------- Contact & Offerings ---------------- */
export const ContactPage: React.FC = () => (
  <InfoPage
    eyebrow="Contact & Legal Entity"
    title={
      <>
        Get in touch. <span className="mark-lime">Verify who we are.</span>
      </>
    }
    intro={`Official business identity, registered address, grievance contact, and transparent program pricing overview for ${LEGAL_BRAND_NAME} (${LEGAL_SITE_URL}).`}
  >
    <div className="grid gap-6 md:grid-cols-2">
      <div className="brut rounded-2xl p-6">
        <p className="label-mono text-muted-foreground">Registered Operator</p>
        <h2 className="mt-2 font-heading text-2xl font-extrabold">{LEGAL_ENTITY_NAME}</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Brand / Website</dt>
            <dd className="font-semibold">
              {LEGAL_BRAND_NAME} ({LEGAL_SITE_URL})
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Registered Address</dt>
            <dd className="font-semibold">{LEGAL_ADDRESS}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Support &amp; Grievance Email
            </dt>
            <dd>
              <ContactEmail />
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Support Hours &amp; SLA</dt>
            <dd>
              {LEGAL_SUPPORT_HOURS}. Written queries acknowledged within 48 hours.
            </dd>
          </div>
        </dl>
      </div>

      <div className="brut rounded-2xl p-6">
        <p className="label-mono text-muted-foreground">Offerings &amp; Pricing Transparency (INR)</p>
        <h2 className="mt-2 font-heading text-2xl font-extrabold">Free to start. Clear paid options.</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <strong>Open Pathways, Quests &amp; Community: ₹0 (Free).</strong> Free registration via{" "}
            <Link to="/join" className="font-semibold underline">
              /join
            </Link>{" "}
            and open repositories on GitHub.
          </li>
          <li>
            <strong>Paid Workshops, Bootcamps &amp; Mentored Cohorts (Upcoming):</strong> Packaged educational programs
            with exact INR (₹) fees, curriculum scope, and schedule published on the enrollment page prior to checkout via
            PhonePe / authorized payment gateway.
          </li>
          <li>
            <strong>Institutional Nodal Hubs &amp; Organizational Programs:</strong> Structured institutional packages and
            faculty/student training cohorts quoted in INR per program scope. Write to <ContactEmail />.
          </li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold">
          <Link to="/terms" className="underline">
            Terms &amp; Conditions
          </Link>
          <Link to="/privacy" className="underline">
            Privacy Policy
          </Link>
          <Link to="/refund-policy" className="underline">
            Refund Policy
          </Link>
          <Link to="/delivery-policy" className="underline">
            Service Delivery Policy
          </Link>
        </div>
      </div>
    </div>
  </InfoPage>
);
