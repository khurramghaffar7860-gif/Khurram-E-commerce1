import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Globe2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { CONTACT_SERVICE_OPTIONS } from '../data/catalog.ts';

interface ContactFormState {
  fullName: string;
  email: string;
  whatsappNumber: string;
  country: string;
  companyName: string;
  requiredService: string;
  estimatedBudget: string;
  projectDetails: string;
  websiteTrap: string;
}

const INITIAL_CONTACT: ContactFormState = {
  fullName: '',
  email: '',
  whatsappNumber: '',
  country: '',
  companyName: '',
  requiredService: 'Amazon Private Label',
  estimatedBudget: '',
  projectDetails: '',
  websiteTrap: '',
};

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const { settings, buildWhatsAppUrl, buildCallUrl, formatDisplayPhone } = useSite();
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<{
    inquiryNumber: string;
    fullName: string;
    requiredService: string;
  } | null>(null);

  useEffect(() => {
    const svc = searchParams.get('service');
    if (svc) {
      const matched = CONTACT_SERVICE_OPTIONS.find(
        (opt) =>
          opt.toLowerCase() === svc.toLowerCase() ||
          svc.toLowerCase().includes(opt.toLowerCase())
      );
      setForm((prev) => ({
        ...prev,
        requiredService: matched || 'Other',
        projectDetails: matched ? prev.projectDetails : `Interested in: ${svc}\n\n${prev.projectDetails}`.trim(),
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (form.whatsappNumber.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid WhatsApp number with country code.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { inquiryNumber?: string; error?: string };
      if (!res.ok || !data.inquiryNumber) {
        setErrorMsg(data.error || 'Could not submit inquiry. Please check all required fields.');
        setSubmitting(false);
        return;
      }

      setSubmittedInfo({
        inquiryNumber: data.inquiryNumber,
        fullName: form.fullName.trim(),
        requiredService: form.requiredService,
      });
      setForm(INITIAL_CONTACT);
    } catch {
      setErrorMsg('Network error while submitting inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50">
      <SeoHead
        title="Contact Us | Get Free E-Commerce Consultation – Khurram Mirza"
        description="Discuss your Amazon, Shopify, Alibaba B2B, Etsy, eBay, or Digital Marketing project with Khurram Mirza E-Commerce & Digital Solutions."
      />

      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
          <p className="text-xs font-semibold text-blue-400">Business Consultation</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            LET&apos;S DISCUSS YOUR E-COMMERCE BUSINESS!
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Have a business idea, want to launch your brand, or need professional E-Commerce
            assistance? Get in touch with us today.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            {submittedInfo ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 space-y-6">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
                    Inquiry Received Successfully
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Thank you, {submittedInfo.fullName}. Your project inquiry for{' '}
                    <strong>{submittedInfo.requiredService}</strong> has been logged securely and
                    our consultancy team will reach out shortly.
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                  <p className="text-xs text-slate-500">Inquiry Reference Number</p>
                  <p className="font-mono text-lg font-bold text-blue-700 tabular-nums mt-0.5">
                    {submittedInfo.inquiryNumber}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Khurram, I submitted business inquiry ${submittedInfo.inquiryNumber} regarding ${submittedInfo.requiredService}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <a
                    href={buildCallUrl()}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-navy-950 hover:bg-navy-800 rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {formatDisplayPhone()}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedInfo(null)}
                    className="px-5 py-3 text-sm font-semibold text-navy-950 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contactTrap">Leave empty</label>
                  <input
                    id="contactTrap"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.websiteTrap}
                    onChange={(e) => setForm((p) => ({ ...p, websiteTrap: e.target.value }))}
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-fullName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      1. Full Name *
                    </label>
                    <input
                      id="c-fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      2. Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-whatsapp" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      3. WhatsApp Number *
                    </label>
                    <input
                      id="c-whatsapp"
                      type="tel"
                      required
                      placeholder="+92 / +971 / +44 / +966..."
                      value={form.whatsappNumber}
                      onChange={(e) => setForm((p) => ({ ...p, whatsappNumber: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-country" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      4. Country *
                    </label>
                    <input
                      id="c-country"
                      type="text"
                      required
                      placeholder="Pakistan, UK, UAE, Saudi Arabia..."
                      value={form.country}
                      onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      5. Company / Business Name
                    </label>
                    <input
                      id="c-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm((p) => ({ ...p, companyName: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      6. Select Required Service *
                    </label>
                    <select
                      id="c-service"
                      required
                      value={form.requiredService}
                      onChange={(e) => setForm((p) => ({ ...p, requiredService: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      {CONTACT_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-budget" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      7. Estimated Budget (Optional)
                    </label>
                    <input
                      id="c-budget"
                      type="text"
                      placeholder="e.g., $1,000 – $3,000 or To be discussed"
                      value={form.estimatedBudget}
                      onChange={(e) => setForm((p) => ({ ...p, estimatedBudget: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-details" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      8. Project Details / Message *
                    </label>
                    <textarea
                      id="c-details"
                      required
                      rows={5}
                      placeholder="Tell us about your target marketplace, product category, current store URL (if any), and business timeline..."
                      value={form.projectDetails}
                      onChange={(e) => setForm((p) => ({ ...p, projectDetails: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>{submitting ? 'Submitting Inquiry...' : 'SUBMIT INQUIRY'}</span>
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-navy-950 text-white border border-navy-800 rounded-xl p-6 space-y-5">
              <h2 className="font-display text-xl font-bold">Direct Contact Channels</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Prefer immediate messaging? Connect directly with Khurram Mirza’s consultancy desk
                on WhatsApp or email.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={buildCallUrl()}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {formatDisplayPhone()}</span>
                </a>

                <div className="border-t border-navy-800 pt-4 space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-blue-400 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-400">Direct Phone / WhatsApp</p>
                      <a
                        href={buildCallUrl()}
                        className="text-white hover:underline font-medium"
                      >
                        {formatDisplayPhone()}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-blue-400 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-400">Business Email</p>
                      <a
                        href={`mailto:${settings.businessEmail}`}
                        className="text-white hover:underline font-medium"
                      >
                        {settings.businessEmail}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe2 className="w-4 h-4 text-blue-400 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-400">Markets Served</p>
                      <p className="text-slate-200">{settings.officeLocation}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-navy-950">
                Looking for Student Training Instead?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you want to enroll in our E-Commerce classes rather than hire agency services,
                please use the dedicated Student Registration form.
              </p>
              <Link
                to="/register"
                className="inline-block text-sm font-semibold text-amber-700 hover:text-amber-800"
              >
                Go to Student Registration →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
