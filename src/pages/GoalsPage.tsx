import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Eye, Globe2, Target } from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';

const STRATEGIC_GOALS = [
  'Help Pakistani entrepreneurs enter international marketplaces.',
  'Help businesses launch Amazon Private Label brands.',
  'Develop professional Shopify stores.',
  'Support businesses in UAE and Saudi Arabia.',
  'Connect businesses with international B2B opportunities.',
  'Help sellers establish Etsy and eBay businesses.',
  'Provide practical E-Commerce education.',
  'Empower individuals through digital skills.',
  'Help businesses develop sustainable brands.',
];

const TARGET_REGIONS = [
  {
    region: 'Pakistan',
    focus: 'Export empowerment, university & cohort training, cross-border seller enablement, and local D2C brand scaling.',
  },
  {
    region: 'United Kingdom',
    focus: 'Amazon UK Private Label & Wholesale operations, Shopify D2C storefronts, and international digital marketing.',
  },
  {
    region: 'United Arab Emirates',
    focus: 'Amazon.ae brand launches, UAE wholesale sourcing frameworks, and Gulf regional storefront development.',
  },
  {
    region: 'Saudi Arabia',
    focus: 'Amazon.sa market entry research, bilingual catalog localization, and compliant KSA digital commerce expansion.',
  },
];

export function GoalsPage() {
  return (
    <div className="bg-white">
      <SeoHead
        title="Our Mission, Vision & Goals | Khurram Mirza E-Commerce & Digital Solutions"
        description="Explore our mission, vision, and nine strategic goals empowering entrepreneurs and brands across Pakistan, UK, UAE, Saudi Arabia, and global marketplaces."
      />

      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
          <p className="text-xs font-semibold text-blue-400">Strategic Direction</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Our Mission, Vision &amp; Goals
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            From Learning E-Commerce to Building Successful Global Brands—every consultancy mandate
            and training program aligns with measurable long-term capability building.
          </p>
        </div>
      </section>

      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-slate-200 rounded-xl p-8 bg-slate-50 space-y-4">
            <div className="w-11 h-11 rounded-lg bg-blue-700 text-white flex items-center justify-center">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-navy-950">Our Mission</h2>
            <p className="text-base text-slate-700 leading-relaxed">
              To help entrepreneurs and businesses establish successful online businesses through
              professional E-Commerce solutions, marketplace strategies, and digital transformation.
            </p>
          </div>

          <div className="border border-slate-200 rounded-xl p-8 bg-navy-950 text-white space-y-4">
            <div className="w-11 h-11 rounded-lg bg-amber-500 text-navy-950 flex items-center justify-center">
              <Eye className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">Our Vision</h2>
            <p className="text-base text-slate-200 leading-relaxed">
              To become a trusted international E-Commerce and Digital Marketing partner, helping
              individuals and businesses build recognized global brands.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold text-blue-700">Nine Core Pillars</p>
            <h2 className="font-display text-3xl font-bold text-navy-950 tracking-tight">
              Our Goals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STRATEGIC_GOALS.map((goal, idx) => (
              <div
                key={goal}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-blue-700 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <Target className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </div>
                <p className="text-base font-semibold text-navy-950 leading-snug">{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold text-blue-700">Target Markets</p>
            <h2 className="font-display text-3xl font-bold text-navy-950 tracking-tight">
              Regional Focus &amp; International Reach
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TARGET_REGIONS.map((item) => (
              <div key={item.region} className="border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-navy-950">
                  <Globe2 className="w-5 h-5 text-blue-700" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">{item.region}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.focus}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-navy-950 text-white rounded-xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold">
                Align Your Business or Career With These Goals
              </h3>
              <p className="text-sm text-slate-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Consultancy for companies and structured training for learners.</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <span>Start Business Inquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/register"
                className="px-5 py-3 text-sm font-semibold text-navy-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors"
              >
                Join Training
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
