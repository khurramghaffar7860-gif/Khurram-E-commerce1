import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Layers,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter.tsx';
import { HeroSlider } from '../components/HeroSlider.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { SiteImage } from '../components/SiteImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import {
  FAQ_ITEMS,
  SERVICE_CATEGORIES,
  WORKING_PROCESS_STEPS,
} from '../data/catalog.ts';

export function HomePage() {
  const { projects, testimonials, trainingPrograms, buildWhatsAppUrl, buildCallUrl, formatDisplayPhone } = useSite();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState<{
    loading: boolean;
    error: string;
    success: string;
  }>({ loading: false, error: '', success: '' });

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterState({ loading: true, error: '', success: '' });
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setNewsletterState({ loading: false, error: data.error || 'Subscription failed.', success: '' });
        return;
      }
      setNewsletterEmail('');
      setNewsletterState({
        loading: false,
        error: '',
        success: data.message || 'Subscribed successfully.',
      });
    } catch {
      setNewsletterState({ loading: false, error: 'Network error. Please try again.', success: '' });
    }
  };

  return (
    <div>
      <SeoHead
        title="Khurram Mirza E-Commerce & Digital Solutions | Consultancy & Training"
        description="We build your brand. You grow your business. Amazon, Shopify, Alibaba, Etsy, eBay services, digital marketing, and UK-certified E-Commerce training."
      />

      {/* HERO IMAGE SLIDER */}
      <HeroSlider />

      {/* 1. HERO SECTION */}
      <section className="bg-navy-950 text-white border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-wider text-blue-400">
                  Khurram Mirza E-Commerce &amp; Digital Solutions · PK · UK · UAE · KSA
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-white text-balance">
                  BUILD, LAUNCH &amp; GROW YOUR E-COMMERCE BRAND
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  We help entrepreneurs, startups, and established businesses build successful online
                  brands through Amazon, Shopify, Alibaba, Etsy, eBay, and powerful digital marketing
                  strategies.
                </p>
                <p className="text-sm font-medium text-amber-400">
                  WE BUILD YOUR BRAND. YOU GROW YOUR BUSINESS.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Get Free Consultation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Explore Our Services</span>
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-amber-300 hover:text-amber-200 border border-amber-500/40 hover:border-amber-400 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Join E-Commerce Training</span>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
                  <Link
                    to="/projects"
                    className="text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
                  >
                    View Our Projects
                  </Link>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Direct WhatsApp Inquiry</span>
                  </a>
                  <a
                    href={buildCallUrl()}
                    className="inline-flex items-center gap-2 text-blue-300 hover:text-white font-medium transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {formatDisplayPhone()}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-navy-900 border border-navy-800 rounded-xl overflow-hidden">
              <div className="aspect-[16/10] lg:aspect-auto lg:flex-1 relative overflow-hidden">
                <SiteImage
                  src="/src/assets/images/hero_ecommerce_agency_1796460800269.jpg"
                  alt="International E-Commerce consultancy workspace overlooking city skyline"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs font-medium text-blue-300">
                    Global Marketplace Consultancy &amp; Practical Education
                  </p>
                  <p className="font-display text-base font-semibold text-white mt-1">
                    From Learning E-Commerce to Building Successful Global Brands
                  </p>
                </div>
              </div>
              <div className="px-5 py-4 bg-navy-950/80 border-t border-navy-800 text-xs text-slate-300 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Amazon</span>
                <span aria-hidden="true">·</span>
                <span>Shopify</span>
                <span aria-hidden="true">·</span>
                <span>Alibaba B2B</span>
                <span aria-hidden="true">·</span>
                <span>Etsy</span>
                <span aria-hidden="true">·</span>
                <span>eBay</span>
                <span aria-hidden="true">·</span>
                <span>Digital Marketing</span>
              </div>
            </div>
          </div>

          {/* HOMEPAGE STATISTICS STRIP */}
          <div className="mt-12 pt-10 border-t border-navy-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-navy-900/70 border border-navy-800 rounded-lg p-5">
              <div className="font-display text-3xl font-bold text-white tabular-nums">
                <AnimatedCounter target={3000} suffix="+" />
              </div>
              <p className="text-sm font-medium text-slate-200 mt-1">Students Trained</p>
              <p className="text-xs text-slate-400 mt-1">Practical classroom &amp; online mentorship</p>
            </div>
            <div className="bg-navy-900/70 border border-navy-800 rounded-lg p-5">
              <div className="font-display text-3xl font-bold text-white tabular-nums">
                <AnimatedCounter target={8} suffix="+" />
              </div>
              <p className="text-sm font-medium text-slate-200 mt-1">E-Commerce Business Models</p>
              <p className="text-xs text-slate-400 mt-1">Private Label, Wholesale, D2C &amp; B2B</p>
            </div>
            <div className="bg-navy-900/70 border border-navy-800 rounded-lg p-5">
              <div className="font-display text-3xl font-bold text-white">International</div>
              <p className="text-sm font-medium text-slate-200 mt-1">Marketplace Expertise</p>
              <p className="text-xs text-slate-400 mt-1">Pakistan, UK, UAE, Saudi Arabia &amp; US</p>
            </div>
            <div className="bg-navy-900/70 border border-navy-800 rounded-lg p-5">
              <div className="font-display text-3xl font-bold text-white">Dual Track</div>
              <p className="text-sm font-medium text-slate-200 mt-1">Professional Training &amp; Consultancy</p>
              <p className="text-xs text-slate-400 mt-1">Serving corporate clients and learners</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION & TWO CUSTOMER JOURNEYS */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-blue-700">About Our Business</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight text-balance">
              Your Partner in E-Commerce Success
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We provide complete E-Commerce solutions, helping businesses establish their online
              presence, launch products, develop brands, and grow across international marketplaces.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Whether you want to start an Amazon business, build a Shopify store, explore Alibaba
              B2B opportunities, or establish a brand, we provide practical guidance and
              professional services.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-slate-200 rounded-xl p-8 bg-slate-50 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-blue-700 text-white flex items-center justify-center">
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-blue-700">Track A · For Business Clients</p>
                <h3 className="font-display text-2xl font-bold text-navy-950">
                  Done-For-You E-Commerce &amp; Brand Services
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Hire our consultancy to launch and manage your Amazon Private Label or Wholesale
                  store, engineer a custom Shopify D2C storefront, source via Alibaba B2B, expand
                  into UAE &amp; KSA, and scale with Meta, Google, and SEO campaigns.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-950 hover:bg-navy-800 rounded-lg transition-colors"
                >
                  <span>Explore Client Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="text-sm font-semibold text-blue-700 hover:text-blue-800 px-3 py-2"
                >
                  Request Consultation
                </Link>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-8 bg-white flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-amber-600 text-white flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-amber-700">Track B · For Students &amp; Professionals</p>
                <h3 className="font-display text-2xl font-bold text-navy-950">
                  Practical E-Commerce &amp; Digital Skills Training
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Learn directly from Khurram Mirza, E-Commerce Trainer at the University of the
                  Punjab and UK Certified E-Commerce Trainer. Choose from 16 practical courses
                  available in physical or live online classes.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors"
                >
                  <span>Register for Training</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/training"
                  className="text-sm font-semibold text-navy-900 hover:text-blue-700 px-3 py-2"
                >
                  View 16 Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-blue-700">Our Core Services</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight text-balance">
                End-to-End Marketplace, Storefront &amp; Marketing Execution
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              <span>View All 62 Service Offerings</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_CATEGORIES.map((category) => (
              <div
                key={category.slug}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">{category.number}</span>
                    <span>{category.items.length} Specialized Services</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-950">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {category.description}
                  </p>
                </div>
                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    to={`/services/${category.slug}`}
                    className="text-xs font-semibold text-navy-950 hover:text-blue-700 inline-flex items-center gap-1.5"
                  >
                    <span>Explore Category</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(category.items[0]?.title || category.title)}`}
                    className="text-xs font-medium text-blue-700 hover:underline"
                  >
                    Consult
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PLATFORMS WE WORK WITH & WHY CHOOSE US */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-6">Platforms We Work With</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: 'Amazon Global', note: 'US · UK · EU · UAE · KSA' },
                { name: 'Shopify D2C', note: 'Custom Stores & CRO' },
                { name: 'Alibaba.com', note: 'B2B & Verified Sourcing' },
                { name: 'Etsy Marketplace', note: 'Handmade & Digital' },
                { name: 'eBay Global', note: 'Cross-Border Retail' },
                { name: 'Meta & Google', note: 'Paid Ads & SEO' },
              ].map((platform) => (
                <div
                  key={platform.name}
                  className="border border-slate-200 rounded-lg p-4 bg-slate-50 text-center"
                >
                  <p className="font-display text-sm font-bold text-navy-950">{platform.name}</p>
                  <p className="text-xs text-slate-500 mt-1">{platform.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="max-w-2xl space-y-2 mb-10">
              <p className="text-xs font-semibold text-blue-700">Why Choose Us</p>
              <h2 className="font-display text-3xl font-bold text-navy-950 tracking-tight">
                Practical Marketplace Mastery Backed by Academic &amp; International Credentials
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Award,
                  title: 'UK Certified E-Commerce Trainer',
                  desc: 'International curriculum standards and structured marketplace execution methodologies.',
                },
                {
                  icon: GraduationCap,
                  title: 'University of the Punjab Trainer',
                  desc: 'Recognized educator bridging academic rigor with real-world digital commerce operations.',
                },
                {
                  icon: Layers,
                  title: 'Multi-Platform Architecture',
                  desc: 'Integrated strategies spanning Amazon, Shopify, Alibaba B2B, Etsy, eBay, and paid media.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Transparent & Realistic Advisory',
                  desc: 'No inflated income promises—only disciplined research, unit economics, and sustainable brand building.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="border border-slate-200 rounded-xl p-6 bg-white space-y-3">
                    <Icon className="w-6 h-6 text-blue-700" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-navy-950">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MEET KHURRAM MIRZA */}
      <section className="py-16 lg:py-20 bg-navy-950 text-white border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-navy-800 bg-navy-900">
              <SiteImage
                src="/assets/aistudio/Untitled_design_f7cea248.png"
                alt="Khurram Mirza, E-Commerce Trainer at University of the Punjab and UK Certified E-Commerce Consultant"
                className="w-full h-full object-cover min-h-[320px]"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-blue-400">Meet Khurram Mirza</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                  E-Commerce Consultant, Brand Strategist &amp; University Trainer
                </h2>
                <p className="text-sm font-medium text-slate-300">
                  E-Commerce Trainer at the University of the Punjab, Pakistan · UK Certified
                  E-Commerce Trainer · Amazon &amp; Shopify Specialist
                </p>
              </div>
              <p className="text-base text-slate-300 leading-relaxed">
                With practical expertise across international marketplaces and digital business
                development, Khurram Mirza advises startups, manufacturers, and exporters while
                having trained more than 3,000 students to participate confidently in the global
                digital economy.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
                {[
                  'E-Commerce Trainer – University of the Punjab',
                  'UK Certified E-Commerce Trainer',
                  'Amazon & Shopify Specialist',
                  'Digital Business Development Trainer',
                ].map((cred) => (
                  <li key={cred} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-navy-950 bg-white hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <span>Read Full Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl('Hello Khurram, I would like to connect regarding your E-Commerce consultancy and training.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-emerald-300 border border-emerald-500/40 hover:bg-emerald-950/50 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={buildCallUrl()}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-blue-300 border border-blue-500/40 hover:bg-navy-900 rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. E-COMMERCE TRAINING PROGRAMS PREVIEW */}
      <section className="cv-auto py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-amber-700">E-Commerce Training Programs</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight text-balance">
                Learn E-Commerce. Build Your Skills. Establish Your Online Business.
              </h2>
            </div>
            <Link
              to="/training"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              <span>View All {trainingPrograms.length} Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainingPrograms.slice(0, 6).map((course) => (
              <div
                key={course.id}
                className="border border-slate-200 rounded-xl p-6 bg-slate-50 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-semibold text-blue-700">{course.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.duration}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-950">{course.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{course.description}</p>
                </div>
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-slate-500">{course.mode}</span>
                  <Link
                    to={`/register?course=${encodeURIComponent(course.title)}`}
                    className="text-xs font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1"
                  >
                    <span>Register Now</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR PROJECTS PREVIEW */}
      <section className="cv-auto py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-blue-700">Our Projects</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
                Sample Storefronts, Market Entry &amp; Brand Blueprints
              </h2>
              <p className="text-sm text-slate-600">
                Representative sample showcases illustrating our execution standards across Amazon,
                Shopify, Alibaba, Etsy, eBay, and brand development.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project) => (
              <div
                key={project.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <SiteImage
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-blue-700">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.platform}</span>
                      {project.isSample && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Sample Showcase</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy-950">{project.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-950 hover:text-blue-700"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR WORKING PROCESS (6 STEPS) */}
      <section className="cv-auto py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-xs font-semibold text-blue-700">Our Working Process</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
              Six Disciplined Stages From Discovery to International Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKING_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="border border-slate-200 rounded-xl p-6 bg-slate-50 space-y-3"
              >
                <span className="font-mono text-sm font-bold text-blue-700 tabular-nums">
                  {item.step}.
                </span>
                <h3 className="font-display text-lg font-bold text-navy-950">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 & 10. STUDENT SUCCESS STORIES & CLIENT TESTIMONIALS */}
      <section className="cv-auto py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-blue-700">
              Student Success Stories &amp; Client Feedback
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight text-balance">
              From Learning E-Commerce to Building Online Businesses
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our objective is not just to teach E-Commerce but to equip students with practical
              skills that help them establish their own online businesses and build successful
              careers. Editable showcase slots below can be updated by administrators with verified
              student photographs and real client testimonials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {item.imageUrl && (
                    <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                      <SiteImage
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span className="font-semibold text-blue-700">
                        {item.type === 'student' ? 'Student Story' : 'Client Testimonial'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.programOrService}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">“{item.quote}”</p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70">
                  <p className="font-display text-sm font-bold text-navy-950">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.role} · {item.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section className="cv-auto py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-10">
            <p className="text-xs font-semibold text-blue-700">Frequently Asked Questions</p>
            <h2 className="font-display text-3xl font-bold text-navy-950 tracking-tight">
              Clarity on Consultancy Services &amp; E-Commerce Training
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-display text-base font-semibold text-navy-950">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. NEWSLETTER & FINAL CONTACT CTA */}
      <section className="py-16 lg:py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-amber-400">Take the Next Step</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              Ready to Launch Your Brand or Build Practical E-Commerce Skills?
            </h2>
            <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
              Speak directly with our consultancy team for Amazon, Shopify, Alibaba, Etsy, eBay, or
              digital marketing projects—or register for upcoming training cohorts.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-navy-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors"
              >
                <span>Register for Training</span>
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-emerald-300 border border-emerald-500/40 hover:bg-emerald-950/60 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={buildCallUrl()}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-blue-300 border border-blue-500/40 hover:bg-navy-950 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {formatDisplayPhone()}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-navy-950 border border-navy-800 rounded-xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-lg font-bold text-white">
              Subscribe for E-Commerce &amp; Training Updates
            </h3>
            <p className="text-sm text-slate-300">
              Receive batch announcements, marketplace policy briefs, and brand-building guides.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email Address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-3 text-sm bg-navy-900 border border-navy-700 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                disabled={newsletterState.loading}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors"
              >
                {newsletterState.loading ? 'Subscribing...' : 'Subscribe to Updates'}
              </button>
              {newsletterState.error && (
                <p className="text-xs text-red-300" role="alert">
                  {newsletterState.error}
                </p>
              )}
              {newsletterState.success && (
                <p className="text-xs text-emerald-300" role="status">
                  {newsletterState.success}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
