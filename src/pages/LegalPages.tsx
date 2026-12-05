import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSite } from '../context/SiteContext.tsx';

interface LegalLayoutProps {
  title: string;
  seoTitle: string;
  description: string;
  lastUpdated: string;
  children: React.ReactNode;
}

function LegalLayout({ title, seoTitle, description, lastUpdated, children }: LegalLayoutProps) {
  const { settings } = useSite();

  return (
    <div className="bg-white">
      <SeoHead title={seoTitle} description={description} />
      <section className="bg-navy-950 text-white py-14 border-b border-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-blue-400">
            {settings.businessName} · Legal Information
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
          <p className="text-xs text-slate-300">
            Last updated: {lastUpdated} · Template document prepared for legal counsel review prior to formal publication.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          {children}
          <div className="pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm">
            <span className="text-slate-600">
              Questions? Contact{' '}
              <a
                href={`mailto:${settings.businessEmail}`}
                className="font-semibold text-blue-700 hover:underline"
              >
                {settings.businessEmail}
              </a>
            </span>
            <Link to="/contact" className="font-semibold text-navy-950 hover:text-blue-700">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  const { settings } = useSite();
  return (
    <LegalLayout
      title="Privacy Policy"
      seoTitle="Privacy Policy | Khurram Mirza E-Commerce & Digital Solutions"
      description="Privacy Policy detailing how personal data, student registration details, and client inquiry records are handled."
      lastUpdated="December 2026"
    >
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">1. Overview &amp; Scope</h2>
        <p>
          {settings.businessName} respects the privacy of website visitors, consultancy clients, and
          E-Commerce training applicants. This policy explains how we collect, store, use, and
          safeguard personal information submitted through this website.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">2. Personal Data Collection</h2>
        <p>We collect personal information voluntarily provided by you when you submit forms:</p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Student Training Registration Data:</strong> Full name, father name, phone and
            WhatsApp numbers, email address, residential address, city, country, optional gender,
            educational qualifications, current occupation, course preferences, and training goals.
          </li>
          <li>
            <strong>Contact &amp; Consultancy Inquiry Data:</strong> Full name, email address,
            WhatsApp number, country, company or business name, required service, optional budget
            estimate, and project description.
          </li>
          <li>
            <strong>Newsletter Subscriptions:</strong> Email address submitted for training cohort
            and E-Commerce updates.
          </li>
        </ul>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">3. How We Use Information</h2>
        <p>
          Submitted data is used strictly to evaluate training eligibility, contact applicants
          regarding class schedules, respond to business consultancy inquiries, manage ongoing
          service engagements, and prevent duplicate or automated spam submissions.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">4. Data Security &amp; Retention</h2>
        <p>
          Administrative access to student registrations and client inquiries is restricted behind
          server-verified authentication. While we apply reasonable technical safeguards to protect
          stored records, no internet transmission can be guaranteed 100% secure.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">5. Information Sharing</h2>
        <p>
          We do not sell or rent student or client contact lists to third-party brokers. Information
          may be processed by essential infrastructure providers (hosting, email delivery, or
          messaging platforms you choose to initiate, such as WhatsApp) strictly to fulfill your
          request or comply with applicable legal obligations.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">6. Your Rights &amp; Updates</h2>
        <p>
          You may request access to, correction of, or deletion of your registration or inquiry
          records by emailing {settings.businessEmail}.
        </p>
      </div>
    </LegalLayout>
  );
}

export function TermsPage() {
  const { settings } = useSite();
  return (
    <LegalLayout
      title="Terms & Conditions"
      seoTitle="Terms & Conditions | Khurram Mirza E-Commerce & Digital Solutions"
      description="Terms governing consultancy services, project timelines, payments, and E-Commerce training enrollment."
      lastUpdated="December 2026"
    >
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">1. Acceptance of Terms</h2>
        <p>
          By accessing this website, submitting an inquiry, or registering for training with{' '}
          {settings.businessName}, you agree to these Terms &amp; Conditions.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">2. Service Agreements &amp; Scope</h2>
        <p>
          Consultancy and agency services (including Amazon, Shopify, Alibaba B2B, Etsy, eBay,
          Digital Marketing, and Brand Development) are governed by an explicit written scope of
          work or service agreement finalized after initial consultation. Website descriptions do
          not constitute a binding service contract until confirmed in writing.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">3. Project Timelines &amp; Client Responsibilities</h2>
        <p>
          Delivery schedules depend on timely provision of accurate business documentation,
          marketplace KYC verifications, supplier approvals, and creative assets by the client.
          Delays in third-party marketplace reviews or client feedback extend project timelines
          accordingly.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">4. Payments &amp; Invoicing</h2>
        <p>
          Service retainers, milestone fees, and training tuition are communicated transparently in
          writing prior to commencement. Third-party marketplace fees, inventory costs, ad spend,
          software subscriptions, and shipping charges remain separate from consultancy fees unless
          explicitly stated.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">5. Training Registration &amp; Conduct</h2>
        <p>
          Submitting the Student Registration form reserves an inquiry review slot and does not
          automatically guarantee seat confirmation until verified by admissions. Course materials
          provided during classes are strictly for personal educational use and may not be
          redistributed commercially.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">6. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, {settings.businessName} shall not be
          liable for indirect, incidental, or consequential damages, including marketplace account
          suspensions resulting from client-supplied inventory, policy violations, or market
          fluctuations.
        </p>
      </div>
    </LegalLayout>
  );
}

export function CookiePolicyPage() {
  return (
    <LegalLayout
      title="Cookie Policy"
      seoTitle="Cookie Policy | Khurram Mirza E-Commerce & Digital Solutions"
      description="Information about essential browser storage, analytics placeholders, and third-party services."
      lastUpdated="December 2026"
    >
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">1. What Are Cookies?</h2>
        <p>
          Cookies are small text files stored on your browser by websites to maintain essential
          functionality, remember preferences, and measure aggregated traffic patterns.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">2. Types of Cookies We May Use</h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Essential Functional Storage:</strong> Strictly necessary mechanisms supporting
            form state, routing, and security protections.
          </li>
          <li>
            <strong>Analytics Cookies (When Configured):</strong> If Google Analytics or similar
            measurement tools are enabled by the site administrator, aggregated page visit metrics
            help improve educational and service content.
          </li>
        </ul>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">3. Third-Party Links</h2>
        <p>
          Clicking outbound links such as WhatsApp, LinkedIn, Facebook, Instagram, or YouTube
          transfers you to third-party platforms governed by their own cookie and privacy policies.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">4. Managing Browser Cookies</h2>
        <p>
          You can inspect, block, or delete cookies anytime through your browser privacy settings.
        </p>
      </div>
    </LegalLayout>
  );
}

export function DisclaimerPage() {
  return (
    <LegalLayout
      title="Disclaimer"
      seoTitle="Disclaimer | Khurram Mirza E-Commerce & Digital Solutions"
      description="Marketplace policy disclaimers, educational clarity, and sample portfolio disclosures."
      lastUpdated="December 2026"
    >
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">1. Marketplace Independence</h2>
        <p>
          Khurram Mirza E-Commerce &amp; Digital Solutions is an independent consultancy and training
          organization. We are not affiliated with, endorsed by, or officially partnered with Amazon,
          Shopify, Alibaba Group, Etsy, eBay, Meta, or Google. All trademarks belong to their
          respective owners.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">2. Marketplace Policy Compliance</h2>
        <p>
          Amazon, Shopify, Alibaba, Etsy, eBay, and advertising platforms regularly update their
          terms of service, verification rules, and fee structures. Clients and students remain
          responsible for complying with current marketplace rules and local business/tax laws.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">3. No Guaranteed Earnings</h2>
        <p>
          E-Commerce and digital marketing outcomes depend on product selection, capital, supply
          chain reliability, execution discipline, and market demand. Neither consultancy services
          nor training programs guarantee specific sales figures or financial profits.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">4. Sample Portfolio &amp; Showcase Notice</h2>
        <p>
          Sample project cards and placeholder student stories displayed on this website illustrate
          service capabilities and layout structure until updated with verified client or graduate
          materials by the site administrator.
        </p>
      </div>
    </LegalLayout>
  );
}

export function RefundPolicyPage() {
  return (
    <LegalLayout
      title="Refund & Cancellation Policy"
      seoTitle="Refund & Cancellation Policy | Khurram Mirza E-Commerce & Digital Solutions"
      description="Guidelines covering consultancy retainer cancellations, milestone work, and training fee refunds."
      lastUpdated="December 2026"
    >
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">1. Consultancy &amp; Agency Services</h2>
        <p>
          Consultancy retainers and project milestones compensate dedicated research, strategy, and
          technical implementation time. Once work on a milestone has commenced or deliverables have
          been shared, fees for completed stages are non-refundable unless otherwise stipulated in
          your written service agreement.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">2. Project Cancellation</h2>
        <p>
          Clients may request cancellation of upcoming unstarted project phases by providing written
          notice at least 7 days prior to the next billing cycle or milestone kickoff.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">3. Training Course Cancellation &amp; Deferral</h2>
        <p>
          Enrolled students who cannot attend an upcoming cohort may request a batch transfer or
          cancellation in writing prior to the first scheduled session. Seat transfer or refund
          eligibility after classes begin follows the cohort terms communicated upon admission
          confirmation.
        </p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy-950">4. Third-Party Costs</h2>
        <p>
          Payments made directly to third parties (domain registrars, Shopify subscriptions, Amazon
          seller fees, ad networks, or suppliers) are governed solely by those third parties’ billing
          policies and cannot be refunded by us.
        </p>
      </div>
    </LegalLayout>
  );
}
