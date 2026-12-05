import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { REGISTRATION_COURSE_OPTIONS } from '../data/catalog.ts';

interface FormState {
  fullName: string;
  fatherName: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  residentialAddress: string;
  city: string;
  country: string;
  gender: string;
  highestEducation: string;
  institutionName: string;
  educationField: string;
  currentOccupation: string;
  interestedCourses: string[];
  preferredMode: string;
  preferredSchedule: string;
  previousExperience: string;
  hasExistingBusiness: string;
  mainObjective: string;
  whyLearnEcommerce: string;
  additionalMessage: string;
  consentConfirmed: boolean;
  websiteTrap: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  fatherName: '',
  phoneNumber: '',
  whatsappNumber: '',
  email: '',
  residentialAddress: '',
  city: '',
  country: 'Pakistan',
  gender: '',
  highestEducation: '',
  institutionName: '',
  educationField: '',
  currentOccupation: '',
  interestedCourses: [],
  preferredMode: 'Online Classes',
  preferredSchedule: 'Evening',
  previousExperience: 'Beginner',
  hasExistingBusiness: 'No',
  mainObjective: 'Start My Own Online Business',
  whyLearnEcommerce: '',
  additionalMessage: '',
  consentConfirmed: false,
  websiteTrap: '',
};

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const { buildWhatsAppUrl, buildCallUrl, formatDisplayPhone } = useSite();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState<{
    registrationNumber: string;
    createdAt: string;
    courses: string[];
    fullName: string;
  } | null>(null);

  useEffect(() => {
    const courseParam = searchParams.get('course');
    if (courseParam) {
      const matched = REGISTRATION_COURSE_OPTIONS.find(
        (opt) =>
          opt.toLowerCase() === courseParam.toLowerCase() ||
          courseParam.toLowerCase().includes(opt.toLowerCase())
      );
      if (matched) {
        setForm((prev) => ({
          ...prev,
          interestedCourses: prev.interestedCourses.includes(matched)
            ? prev.interestedCourses
            : [matched],
        }));
      }
    }
  }, [searchParams]);

  const toggleCourse = (course: string) => {
    setForm((prev) => {
      const exists = prev.interestedCourses.includes(course);
      return {
        ...prev,
        interestedCourses: exists
          ? prev.interestedCourses.filter((c) => c !== course)
          : [...prev.interestedCourses, course],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    const phoneDigits = form.phoneNumber.replace(/\D/g, '');
    const waDigits = form.whatsappNumber.replace(/\D/g, '');
    if (phoneDigits.length < 7 || waDigits.length < 7) {
      setErrorMsg('Please enter valid phone and WhatsApp numbers including country or area code.');
      return;
    }
    if (form.interestedCourses.length === 0) {
      setErrorMsg('Please select at least one course in Section C.');
      return;
    }
    if (!form.consentConfirmed) {
      setErrorMsg('Please confirm the agreement checkbox in Section D before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        registrationNumber?: string;
        createdAt?: string;
        error?: string;
      };
      if (!res.ok || !data.registrationNumber) {
        setErrorMsg(data.error || 'Could not complete registration. Please review your entries.');
        setSubmitting(false);
        return;
      }

      setSuccessData({
        registrationNumber: data.registrationNumber,
        createdAt: data.createdAt || new Date().toISOString(),
        courses: [...form.interestedCourses],
        fullName: form.fullName.trim(),
      });
      setForm(INITIAL_FORM);
    } catch {
      setErrorMsg('Network connection error. Please try submitting again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-[80vh]">
      <SeoHead
        title="E-Commerce Training Registration | Khurram Mirza"
        description="Register for practical E-Commerce training with Khurram Mirza. Enroll in Amazon, Shopify, Alibaba B2B, Etsy, eBay, or Digital Marketing classes."
      />

      <section className="bg-navy-950 text-white py-14 border-b border-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-amber-400">Admissions &amp; Enrollment</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            E-COMMERCE TRAINING REGISTRATION
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            Take your first step toward building a successful career in E-Commerce. Complete the
            registration form below and our team will contact you regarding upcoming training
            sessions.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {successData ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 space-y-6">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
                  THANK YOU FOR REGISTERING!
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Your registration has been received successfully. Our team will contact you
                  regarding your selected E-Commerce training program.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Unique Registration Number</p>
                  <p className="font-mono text-lg font-bold text-blue-700 tabular-nums mt-0.5">
                    {successData.registrationNumber}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Applicant &amp; Selected Program(s)</p>
                  <p className="font-semibold text-navy-950 mt-0.5">{successData.fullName}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{successData.courses.join(', ')}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Khurram, I just completed training registration (${successData.registrationNumber}) for ${successData.courses.join(', ')}. My name is ${successData.fullName}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Follow Up on WhatsApp</span>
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
                  onClick={() => setSuccessData(null)}
                  className="px-5 py-3 text-sm font-semibold text-navy-950 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Submit Another Registration
                </button>
                <Link
                  to="/training"
                  className="px-4 py-3 text-sm font-medium text-blue-700 hover:underline"
                >
                  Back to Courses
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-10"
            >
              {/* Hidden anti-spam honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="websiteTrap">Leave empty</label>
                <input
                  id="websiteTrap"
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

              {/* SECTION A: PERSONAL INFORMATION */}
              <fieldset className="space-y-5">
                <legend className="font-display text-lg font-bold text-navy-950 pb-2 border-b border-slate-200 w-full">
                  Section A: Personal Information
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      1. Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="fatherName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      2. Father Name *
                    </label>
                    <input
                      id="fatherName"
                      type="text"
                      required
                      value={form.fatherName}
                      onChange={(e) => setForm((p) => ({ ...p, fatherName: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="phoneNumber" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      3. Phone Number *
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      placeholder="+92 300 0000000"
                      value={form.phoneNumber}
                      onChange={(e) => setForm((p) => ({ ...p, phoneNumber: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="whatsappNumber" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      4. WhatsApp Number *
                    </label>
                    <input
                      id="whatsappNumber"
                      type="tel"
                      required
                      placeholder="+92 300 0000000"
                      value={form.whatsappNumber}
                      onChange={(e) => setForm((p) => ({ ...p, whatsappNumber: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      5. Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="residentialAddress" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      6. Complete Residential Address *
                    </label>
                    <input
                      id="residentialAddress"
                      type="text"
                      required
                      value={form.residentialAddress}
                      onChange={(e) => setForm((p) => ({ ...p, residentialAddress: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      7. City *
                    </label>
                    <input
                      id="city"
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      8. Country *
                    </label>
                    <input
                      id="country"
                      type="text"
                      required
                      value={form.country}
                      onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="gender" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      9. Gender (Optional)
                    </label>
                    <select
                      id="gender"
                      value={form.gender}
                      onChange={(e) => setForm((p) => ({ ...p, gender: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="">Prefer not to say</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* SECTION B: EDUCATIONAL INFORMATION */}
              <fieldset className="space-y-5">
                <legend className="font-display text-lg font-bold text-navy-950 pb-2 border-b border-slate-200 w-full">
                  Section B: Educational Information
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="highestEducation" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      10. Highest Education *
                    </label>
                    <select
                      id="highestEducation"
                      required
                      value={form.highestEducation}
                      onChange={(e) => setForm((p) => ({ ...p, highestEducation: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="">Select Highest Education</option>
                      <option value="Matric">Matric</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Bachelor's">Bachelor&apos;s</option>
                      <option value="Master's">Master&apos;s</option>
                      <option value="MPhil">MPhil</option>
                      <option value="PhD">PhD</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="institutionName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      11. Institution / University Name
                    </label>
                    <input
                      id="institutionName"
                      type="text"
                      value={form.institutionName}
                      onChange={(e) => setForm((p) => ({ ...p, institutionName: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="educationField" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      12. Education Field / Subject
                    </label>
                    <input
                      id="educationField"
                      type="text"
                      placeholder="e.g., Business, IT, Commerce, Engineering"
                      value={form.educationField}
                      onChange={(e) => setForm((p) => ({ ...p, educationField: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="currentOccupation" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      13. Current Occupation *
                    </label>
                    <select
                      id="currentOccupation"
                      required
                      value={form.currentOccupation}
                      onChange={(e) => setForm((p) => ({ ...p, currentOccupation: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="">Select Current Occupation</option>
                      <option value="Student">Student</option>
                      <option value="Business Owner">Business Owner</option>
                      <option value="Job Holder">Job Holder</option>
                      <option value="Freelancer">Freelancer</option>
                      <option value="Entrepreneur">Entrepreneur</option>
                      <option value="Unemployed">Unemployed</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* SECTION C: TRAINING INFORMATION */}
              <fieldset className="space-y-5">
                <legend className="font-display text-lg font-bold text-navy-950 pb-2 border-b border-slate-200 w-full">
                  Section C: Training Information
                </legend>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    14. Select Your Interested Course(s) * (Multi-select enabled)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {REGISTRATION_COURSE_OPTIONS.map((course) => {
                      const checked = form.interestedCourses.includes(course);
                      return (
                        <label
                          key={course}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                            checked
                              ? 'bg-blue-50 border-blue-600 text-blue-900'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCourse(course)}
                            className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                          />
                          <span>{course}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="preferredMode" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      15. Preferred Training Mode *
                    </label>
                    <select
                      id="preferredMode"
                      required
                      value={form.preferredMode}
                      onChange={(e) => setForm((p) => ({ ...p, preferredMode: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="Physical Classes">Physical Classes</option>
                      <option value="Online Classes">Online Classes</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="preferredSchedule" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      16. Preferred Class Schedule *
                    </label>
                    <select
                      id="preferredSchedule"
                      required
                      value={form.preferredSchedule}
                      onChange={(e) => setForm((p) => ({ ...p, preferredSchedule: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                      <option value="Weekend">Weekend</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="previousExperience" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      17. Previous E-Commerce Experience *
                    </label>
                    <select
                      id="previousExperience"
                      required
                      value={form.previousExperience}
                      onChange={(e) => setForm((p) => ({ ...p, previousExperience: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Basic Knowledge">Basic Knowledge</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Experienced">Experienced</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="hasExistingBusiness" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      18. Do You Have an Existing Online Business? *
                    </label>
                    <select
                      id="hasExistingBusiness"
                      required
                      value={form.hasExistingBusiness}
                      onChange={(e) => setForm((p) => ({ ...p, hasExistingBusiness: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                      <option value="Planning to Start">Planning to Start</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="mainObjective" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      19. What is Your Main Training Objective? *
                    </label>
                    <select
                      id="mainObjective"
                      required
                      value={form.mainObjective}
                      onChange={(e) => setForm((p) => ({ ...p, mainObjective: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="Start My Own Online Business">Start My Own Online Business</option>
                      <option value="Get an E-Commerce Job">Get an E-Commerce Job</option>
                      <option value="Start Freelancing">Start Freelancing</option>
                      <option value="Expand Existing Business">Expand Existing Business</option>
                      <option value="Learn Digital Skills">Learn Digital Skills</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="whyLearnEcommerce" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      20. Why Do You Want to Learn E-Commerce? *
                    </label>
                    <textarea
                      id="whyLearnEcommerce"
                      required
                      rows={4}
                      placeholder="Share your goals, background, and what you hope to build after training..."
                      value={form.whyLearnEcommerce}
                      onChange={(e) => setForm((p) => ({ ...p, whyLearnEcommerce: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="additionalMessage" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      21. Additional Message (Optional)
                    </label>
                    <textarea
                      id="additionalMessage"
                      rows={2}
                      value={form.additionalMessage}
                      onChange={(e) => setForm((p) => ({ ...p, additionalMessage: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                </div>
              </fieldset>

              {/* SECTION D: CONFIRMATION */}
              <fieldset className="space-y-5 pt-2">
                <legend className="font-display text-lg font-bold text-navy-950 pb-2 border-b border-slate-200 w-full">
                  Section D: Confirmation
                </legend>
                <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={form.consentConfirmed}
                    onChange={(e) => setForm((p) => ({ ...p, consentConfirmed: e.target.checked }))}
                    className="mt-1 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                  />
                  <span>
                    I confirm that the information provided is accurate and agree to be contacted
                    regarding E-Commerce training registration.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>{submitting ? 'Submitting Registration...' : 'SUBMIT REGISTRATION'}</span>
                </button>
              </fieldset>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
