import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Globe2,
  GraduationCap,
  Megaphone,
  MessageCircle,
  ShoppingBag,
  Target,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';
import { SiteImage } from '../components/SiteImage.tsx';
import { useSite } from '../context/SiteContext.tsx';

const EXPERTISE_AREAS = [
  {
    number: '01',
    icon: ShoppingBag,
    title: 'E-Commerce Development & Management',
    items: [
      'Shopify Store Development and Management',
      'Shopify Dropshipping Business Models',
      'Amazon FBA Wholesale and Private Label',
      'Amazon Product Research and Sourcing',
      'Amazon Seller Central Management',
      'eBay Business Management',
      'Etsy Store Management',
      'Daraz Marketplace Management',
      'Noon, Salla and Zid E-Commerce Platforms',
      'Product Listing Optimization',
      'Inventory and Order Management',
      'Supplier Research and Management',
    ],
  },
  {
    number: '02',
    icon: Megaphone,
    title: 'Digital Marketing & Online Business Growth',
    items: [
      'Facebook and Instagram Advertising',
      'Google Ads and PPC Campaigns',
      'Social Media Marketing',
      'Search Engine Optimization (SEO)',
      'Conversion Rate Optimization (CRO)',
      'Sales Funnels and Lead Generation',
      'Product Marketing Strategies',
      'Brand Development and Online Positioning',
      'Performance Marketing',
    ],
  },
  {
    number: '03',
    icon: Globe2,
    title: 'Shopify Development & Dropshipping',
    items: [
      'Professional Shopify Store Setup',
      'Premium Theme Customization',
      'Website Design and Development',
      'AliExpress Dropshipping',
      'DSers Integration',
      'Product Importing and Optimization',
      'Payment Gateway Configuration',
      'Shipping and Fulfilment Setup',
      'Store Automation',
      'Customer Experience Optimization',
    ],
  },
  {
    number: '04',
    icon: Briefcase,
    title: 'Amazon Wholesale & Private Label',
    items: [
      'Amazon USA Marketplace Research',
      'Profitable Product Hunting',
      'Wholesale Supplier Identification',
      'Keepa and Helium 10',
      'Jungle Scout and SellerAmp',
      'FBA Profit and ROI Calculations',
      'Competitor Analysis',
      'Brand and Product Research',
      'Inventory Planning',
    ],
  },
  {
    number: '05',
    icon: Code2,
    title: 'IT, Technology & Web Development',
    items: [
      'Computer Science and IT Education',
      'Website Development',
      'Database Management',
      'Web Technologies',
      'Graphic Design',
      'Artificial Intelligence (AI)',
      'Cybersecurity Fundamentals',
      'Microsoft Office and Digital Productivity',
      'Data Analysis and Business Intelligence',
      'Power BI and Looker Studio',
    ],
  },
  {
    number: '06',
    icon: Users,
    title: 'Freelancing & Professional Training',
    items: [
      'Fiverr Account Development',
      'Upwork Profile Optimization',
      'PeoplePerHour',
      'LinkedIn Professional Branding',
      'Freelancing Business Development',
      'Client Acquisition Strategies',
      'Portfolio Development',
      'Online Earning Skills',
      'Practical Project-Based Learning',
    ],
  },
];

const TRAINING_HIGHLIGHTS = [
  'Training more than 3,000 students in digital and professional skills.',
  'Delivering practical E-Commerce and Shopify training.',
  'Teaching Amazon Wholesale and Private Label business models.',
  'Providing freelancing and digital marketing education.',
  'Guiding students in establishing online businesses.',
  'Helping learners develop professional portfolios.',
  'Introducing AI-powered tools and modern business technologies.',
  'Supporting students in developing entrepreneurial mindsets.',
];

const CERTIFICATIONS = [
  'BS (Hons) Computer Science – University of the Punjab.',
  'BSCS Gold Medalist.',
  'Edexcel BTEC Advanced Professional Diploma in Management Studies (Level 7) – Whitechapel College London, UK.',
  'Artificial Intelligence Certification – University of the Punjab.',
  'E-Commerce Certification – University of the Punjab.',
  'Digital Marketing Certification – University of the Punjab.',
  'Graphic Design Certification – University of the Punjab.',
  'Web Development Certification – University of the Punjab.',
  'Cybersecurity Certification – University of the Punjab.',
];

const MISSION_GOALS = [
  'Make professional digital education accessible.',
  'Help businesses establish and grow online.',
  'Train individuals in high-demand digital skills.',
  'Promote entrepreneurship and self-employment.',
  'Encourage the practical use of AI and technology.',
  'Bridge the gap between academic education and industry requirements.',
];

const WHY_WORK_WITH_ME = [
  {
    title: 'Practical Industry Experience',
    desc: 'Combining professional teaching with hands-on e-commerce business knowledge.',
  },
  {
    title: 'Academic Excellence',
    desc: 'BS Computer Science Gold Medalist from the University of the Punjab.',
  },
  {
    title: 'International Qualification',
    desc: 'UK Edexcel BTEC Level 7 Diploma in Management Studies, Whitechapel College London.',
  },
  {
    title: 'Training Experience',
    desc: 'More than 3,000 students trained across university workshops and structured cohorts.',
  },
  {
    title: 'Multiple Specializations',
    desc: 'E-Commerce, Shopify, Amazon, IT, Artificial Intelligence, and Digital Marketing.',
  },
  {
    title: 'Business-Oriented Approach',
    desc: 'Focused on unit economics, measurable results, and practical business solutions.',
  },
  {
    title: 'Continuous Learning',
    desc: 'Keeping pace with emerging technologies, AI tools, and global digital business trends.',
  },
  {
    title: 'Professional Commitment',
    desc: 'Dedicated to quality, innovation, and long-term professional client & student relationships.',
  },
];

const SEMINAR_GALLERY = [
  {
    src: '/assets/aistudio/E-Commerce_Trainer_Seminar_Poster_6eaac9cd.png',
    alt: 'Khurram Mirza speaking as E-Commerce Trainer covering Amazon, Shopify, eBay, Etsy, and Daraz',
    caption: 'Live E-Commerce Seminar — Practical Training, Hands-On Projects & Global Marketplace Skills',
  },
  {
    src: '/assets/aistudio/E-Commerce_Training_Seminar_Banner_765254eb.png',
    alt: 'University auditorium training session led by Khurram Mirza for aspiring entrepreneurs',
    caption: 'University Auditorium Session — Empowering Students to Build Online Business Careers',
  },
  {
    src: '/assets/aistudio/E-Commerce_Training_with_Khurram_Mirza__1__943e9bce.png',
    alt: 'UK Certified E-Commerce Trainer Khurram Mirza instructing cohort on Shopify, Amazon, Daraz, Noon, and Salla',
    caption: 'UK-Certified E-Commerce Cohort — Shopify Dropshipping, Amazon Wholesale, Local E-Commerce & AI Tools',
  },
  {
    src: '/assets/aistudio/E-Commerce_Training_with_Khurram_Mirza__2__44e8d7c1.png',
    alt: 'Khurram Mirza conducting packed seminar on international e-commerce platforms and digital marketing',
    caption: 'University of the Punjab Seminar — Practical Hands-On Demonstrations & Career Growth Guidance',
  },
];

export function AboutPage() {
  const { buildWhatsAppUrl } = useSite();

  return (
    <div className="bg-white">
      <SeoHead
        title="About Khurram Mirza – E-Commerce Expert, Shopify Developer & UK-Certified Trainer"
        description="Meet Khurram Mirza: BSCS Gold Medalist, UK Edexcel Level 7 Diploma holder, E-Commerce Trainer at University of the Punjab Gujranwala Campus, Shopify Dropshipping & Amazon specialist with 8+ years experience and 3,000+ students trained."
      />

      {/* Page Hero */}
      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <p className="text-xs font-semibold text-blue-400">
              E-Commerce Expert | Shopify Developer | Digital Marketing Specialist | IT &amp; E-Commerce Trainer
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              About Me – Khurram Mirza
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              Over 8 years of university-level teaching and practical industry experience helping
              individuals, students, entrepreneurs, and businesses build successful online brands
              and high-demand digital skills.
            </p>
          </div>
        </div>
      </section>

      {/* Who Am I & Professional Background */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SiteImage
                src="/assets/aistudio/Untitled_design_f7cea248.png"
                alt="Khurram Mirza, E-Commerce Trainer at the University of the Punjab"
                className="w-full h-auto object-cover"
                priority
              />
            </div>

            <div className="border border-slate-200 rounded-xl p-6 bg-slate-50 space-y-4">
              <h2 className="font-display text-lg font-bold text-navy-950">Professional Highlights</h2>
              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  'BS (Hons) Computer Science – University of the Punjab (Gold Medalist)',
                  'Edexcel BTEC Level 7 Diploma – Whitechapel College London, UK',
                  '8+ Years University Teaching & Industry Experience',
                  'University of the Punjab, Gujranwala Campus (E-Rozgaar Program)',
                  'More Than 3,000 Students Trained',
                  'Shopify, Amazon, eBay, Etsy, Daraz, Noon, Salla & Zid Specialist',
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
              <p className="text-xs font-semibold text-blue-700">Who Am I?</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
                Welcome to My Professional Profile
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                I am <strong>Khurram Mirza</strong>, an experienced E-Commerce Professional, Shopify
                Dropshipping Expert, Digital Marketing Specialist, IT Trainer, and UK-Certified
                E-Commerce Trainer with extensive experience in online business development, digital
                commerce, technology, and professional education.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                With over 8 years of university-level teaching and practical industry experience, I
                have dedicated my career to helping individuals, students, entrepreneurs, and
                businesses develop successful online businesses and build valuable digital skills.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                I have worked with the <strong>University of the Punjab, Gujranwala Campus</strong>,
                where I contributed to professional training initiatives, including the E-Rozgaar
                Program, helping thousands of students develop practical skills in freelancing,
                e-commerce, digital marketing, and online entrepreneurship.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                My approach combines academic knowledge with real-world business experience,
                ensuring that every learner and client receives practical, industry-relevant
                guidance.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl font-bold text-navy-950">
                My Professional Background
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                I hold a <strong>BS (Hons) in Computer Science from the University of the Punjab</strong>,
                where I graduated as a <strong>Gold Medalist</strong>.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                I also hold an{' '}
                <strong>
                  Edexcel BTEC Advanced Professional Diploma in Management Studies (Level 7),
                  Whitechapel College London, UK
                </strong>
                .
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                My professional journey combines computer science, business management, digital
                marketing, e-commerce operations, and technology-based training.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Seminars & Training Showcase (4 Attached Images) */}
      <section className="cv-auto py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2 mb-10">
            <p className="text-xs font-semibold text-blue-700">Training &amp; Workshops in Action</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
              University Seminars, Live Cohorts &amp; Practical E-Commerce Instruction
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Delivering practical workshops and university-level E-Commerce sessions across
              Shopify, Amazon, eBay, Etsy, Daraz, Noon, Salla, Digital Marketing, and AI Tools for
              Business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SEMINAR_GALLERY.map((item) => (
              <figure
                key={item.src}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[1672/941] w-full bg-[#021647] overflow-hidden">
                  <SiteImage
                    src={item.src}
                    alt={item.alt}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-xs sm:text-sm font-medium text-navy-950 border-t border-slate-200 bg-white">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Core Areas of Expertise */}
      <section className="cv-auto py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2 mb-12">
            <p className="text-xs font-semibold text-blue-700">Core Specializations</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
              My Core Areas of Expertise
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Comprehensive capabilities spanning global e-commerce marketplaces, Shopify store
              engineering, performance marketing, IT &amp; AI systems, and freelancing mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERTISE_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.number}
                  className="border border-slate-200 rounded-xl p-6 sm:p-7 bg-slate-50/70 space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-navy-950 text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-blue-400" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold text-blue-700">
                        {area.number}
                      </span>
                      <h3 className="font-display text-lg font-bold text-navy-950">{area.title}</h3>
                    </div>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-700">
                    {area.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-blue-700 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Teaching Experience & Professional Certifications */}
      <section className="cv-auto py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-amber-600 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-navy-950">
                My Teaching &amp; Training Experience
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              I strongly believe that education should create opportunities and transform lives.
              During my professional career, I have contributed to university-level teaching and
              practical vocational training, particularly through the E-Rozgaar initiative at the
              University of the Punjab, Gujranwala Campus.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {TRAINING_HIGHLIGHTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="pt-3 border-t border-slate-200 text-sm text-navy-950 font-semibold">
              Teaching Philosophy: “Learn practically, work professionally, and grow continuously.”
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-blue-700 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-navy-950">
                Professional Certifications &amp; Qualifications
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Academic distinction paired with UK management credentials and specialized technical
              certifications from the University of the Punjab.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert} className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="cv-auto py-16 bg-navy-950 text-white border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-navy-900 border border-navy-800 rounded-xl p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <Target className="w-6 h-6 text-blue-400 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">My Mission</h2>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              My mission is to empower individuals, entrepreneurs, students, and businesses with the
              knowledge, practical skills, and digital strategies required to succeed in the modern
              digital economy.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-200">
              {MISSION_GOALS.map((goal) => (
                <li key={goal} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-navy-900 border border-navy-800 rounded-xl p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Compass className="w-6 h-6 text-amber-400 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-white">My Vision</h2>
              </div>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                My vision is to become a recognized international E-Commerce and Technology
                Professional, helping businesses and individuals achieve sustainable growth through
                innovation, digital transformation, and practical education.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                I aspire to contribute to the global digital economy, particularly in{' '}
                <strong className="text-white">
                  Pakistan, Saudi Arabia, the United Kingdom, and international markets
                </strong>
                .
              </p>
            </div>
            <div className="pt-5 border-t border-navy-800 space-y-2">
              <p className="text-xs font-semibold text-amber-400">My Commitment</p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Whether you are a student looking to develop professional skills, an entrepreneur
                planning to launch an online business, or an organization seeking e-commerce and
                digital transformation expertise, I am committed to delivering practical knowledge,
                professional guidance, and innovative solutions.
              </p>
              <p className="text-xs text-blue-300 font-medium pt-1">
                I believe that technology creates opportunities, education builds confidence, and
                consistent effort leads to success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="cv-auto py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold text-blue-700">Value Proposition</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
              Why Work With Me?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_WORK_WITH_ME.map((item) => (
              <div
                key={item.title}
                className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-2"
              >
                <h3 className="font-display text-base font-bold text-navy-950">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Let's Connect & Grow Together */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Let&apos;s Connect &amp; Grow Together!</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950 text-balance">
                Let&apos;s transform ideas into businesses, knowledge into skills, and opportunities
                into success.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                I welcome opportunities to collaborate with educational institutions, e-commerce
                companies, digital agencies, entrepreneurs, and organizations looking to strengthen
                their digital presence.
              </p>
              <div className="pt-2">
                <p className="font-display text-base font-bold text-navy-950">Khurram Mirza</p>
                <p className="text-xs sm:text-sm text-slate-600">
                  UK-Certified E-Commerce Trainer | Shopify &amp; Dropshipping Expert | Digital
                  Marketing Specialist | IT Professional
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-navy-950 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <span>Register for Training</span>
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello Khurram, I read your About profile and would like to discuss E-Commerce consultation or training.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Contact via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
