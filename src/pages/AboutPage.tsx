import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, CheckCircle2, Globe2, MessageCircle, Target } from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';
import { SiteImage } from '../components/SiteImage.tsx';
import { useSite } from '../context/SiteContext.tsx';

export function AboutPage() {
  const { buildWhatsAppUrl } = useSite();

  return (
    <div className="bg-white">
      <SeoHead
        title="About Khurram Mirza – E-Commerce Consultant & Trainer"
        description="Khurram Mirza is a UK Certified E-Commerce Trainer, E-Commerce Trainer at the University of the Punjab, Pakistan, and international marketplace consultant."
      />

      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-blue-400">Founder &amp; Principal Consultant</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              About Khurram Mirza – E-Commerce Consultant &amp; Trainer
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Bridging practical international marketplace expertise with structured education to
              help businesses scale globally and empower learners across the digital economy.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SiteImage
                src="/assets/aistudio/Untitled_design_f7cea248.png"
                alt="Khurram Mirza, E-Commerce Trainer at the University of the Punjab"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="border border-slate-200 rounded-xl p-6 bg-slate-50 space-y-4">
              <h2 className="font-display text-lg font-bold text-navy-950">Professional Profile</h2>
              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  'E-Commerce Trainer – University of the Punjab, Pakistan',
                  'UK Certified E-Commerce Trainer',
                  'Amazon Marketplace Specialist',
                  'Shopify Store Development Specialist',
                  'E-Commerce Business Consultant',
                  'Digital Business Development Trainer',
                ].map((role) => (
                  <li key={role} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
                Biography &amp; Mission
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Khurram Mirza is a UK Certified E-Commerce Trainer, an E-Commerce Trainer at the
                University of the Punjab, Pakistan, and an E-Commerce consultant specializing in
                Amazon, Shopify, Alibaba, Etsy, eBay, and digital business development.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                With practical expertise in international marketplaces and online business models,
                his mission is to help individuals, entrepreneurs, and organizations establish,
                manage, and grow successful online businesses.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Through professional consultancy, business development, and practical training, he
                aims to empower individuals with the skills required to participate in the global
                digital economy.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-6 space-y-3">
                <Globe2 className="w-6 h-6 text-blue-700" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-navy-950">
                  Marketplace Knowledge
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Hands-on experience across Amazon US, UK, UAE (.ae), and KSA (.sa), Shopify D2C
                  architecture, Alibaba B2B supplier ecosystems, Etsy creative commerce, and eBay
                  cross-border trade.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-6 space-y-3">
                <BookOpen className="w-6 h-6 text-amber-600" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-navy-950">
                  Training Experience
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Having trained more than 3,000 students through university workshops and structured
                  cohorts, his teaching emphasizes real marketplace research, financial literacy, and
                  actionable execution.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-6 space-y-3">
                <Target className="w-6 h-6 text-blue-700" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-navy-950">
                  Business Development Approach
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every brand engagement starts with unit economics, supplier reliability, and
                  long-term brand defensibility rather than short-term marketplace tactics.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-6 space-y-3">
                <Award className="w-6 h-6 text-blue-700" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-navy-950">
                  International Scope
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Advisory and digital execution supporting clients and entrepreneurs across
                  Pakistan, the United Kingdom, the United Arab Emirates, Saudi Arabia, and global
                  export destinations.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 space-y-4">
              <h3 className="font-display text-xl font-bold text-navy-950">
                Work With Khurram Mirza
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether you represent a business seeking international marketplace growth or an
                individual ready to learn practical E-Commerce skills, reach out directly.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-navy-950 border border-slate-300 hover:bg-white rounded-lg transition-colors"
                >
                  <span>Register for Training</span>
                </Link>
                <a
                  href={buildWhatsAppUrl('Hello Khurram, I read your profile and would like to discuss E-Commerce consultation or training.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Contact via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
