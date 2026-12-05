import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, GraduationCap, MessageCircle } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { SiteImage } from '../components/SiteImage.tsx';
import { useSite } from '../context/SiteContext.tsx';

export function TrainingPage() {
  const { trainingPrograms, testimonials, buildWhatsAppUrl } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(trainingPrograms.map((p) => p.category)))];
  const visiblePrograms =
    selectedCategory === 'All'
      ? trainingPrograms
      : trainingPrograms.filter((p) => p.category === selectedCategory);

  const studentStories = testimonials.filter((t) => t.type === 'student');

  return (
    <div className="bg-white">
      <SeoHead
        title="E-Commerce Training Programs | Learn From Khurram Mirza"
        description="Practical E-Commerce training by Khurram Mirza, E-Commerce Trainer at the University of the Punjab and UK Certified Trainer. Over 3,000 students trained."
      />

      {/* HERO & TRAINER PROFILE */}
      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-amber-400">
                Professional E-Commerce Education
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white text-balance">
                LEARN E-COMMERCE FROM AN EXPERIENCED INDUSTRY PROFESSIONAL
              </h1>
              <p className="text-base text-slate-300 leading-relaxed">
                LEARN E-COMMERCE. BUILD YOUR SKILLS. ESTABLISH YOUR ONLINE BUSINESS.
              </p>
              <div className="pt-2 space-y-1.5 text-sm text-slate-200">
                <p className="font-display text-lg font-bold text-white">Khurram Mirza</p>
                <p>E-Commerce Trainer – University of the Punjab, Pakistan</p>
                <p>UK Certified E-Commerce Trainer · Amazon &amp; Shopify Specialist · E-Commerce Consultant</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-navy-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors"
              >
                <span>Register for Training</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl('Hello Khurram, I would like information about upcoming E-Commerce training classes.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-emerald-300 border border-emerald-500/40 hover:bg-emerald-950/60 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask Admissions on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-navy-800 bg-navy-900">
            <SiteImage
              src="/assets/aistudio/Untitled_design_f7cea248.png"
              alt="Khurram Mirza, E-Commerce Trainer at the University of the Punjab"
              className="w-full h-full object-cover min-h-[300px]"
            />
          </div>
        </div>
      </section>

      {/* TRAINING EXPERIENCE COUNTER */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Training Track Record</span>
            </div>
            <div className="font-display text-4xl sm:text-5xl font-extrabold text-navy-950 tabular-nums">
              <AnimatedCounter target={3000} suffix="+ STUDENTS TRAINED" />
            </div>
            <p className="text-base text-slate-600 leading-relaxed">
              Having trained more than 3,000 students so far, I have helped individuals develop
              practical E-Commerce skills and take their first steps toward establishing businesses
              in the online world.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              My training approach focuses on practical knowledge, marketplace understanding,
              business development, and the skills required to build sustainable online businesses.
              Many students have used their knowledge to establish their own online businesses and
              explore opportunities in the digital economy.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SiteImage
                src="/src/assets/images/training_university_seminar_1796460800062.jpg"
                alt="University seminar room for practical E-Commerce workshops"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 16 TRAINING PROGRAMS */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-blue-700">Curriculum Catalog</p>
              <h2 className="font-display text-3xl font-bold text-navy-950 tracking-tight">
                {trainingPrograms.length} Practical E-Commerce Training Programs
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-navy-950 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePrograms.map((course) => (
              <div
                key={course.id}
                className="border border-slate-200 rounded-xl p-6 bg-slate-50 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-blue-700">{course.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-950">{course.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{course.description}</p>
                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-semibold text-navy-950">Skills You Will Learn:</p>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {course.skills.map((skill) => (
                        <li key={skill} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-blue-700 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">{course.mode}</span>
                  <Link
                    to={`/register?course=${encodeURIComponent(course.title)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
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

      {/* STUDENT SUCCESS STORIES */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold text-amber-700">Student Outcomes</p>
            <h2 className="font-display text-3xl font-bold text-navy-950 tracking-tight">
              FROM LEARNING E-COMMERCE TO BUILDING ONLINE BUSINESSES
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our objective is not just to teach E-Commerce but to equip students with practical
              skills that help them establish their own online businesses and build successful
              careers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentStories.map((story) => (
              <div
                key={story.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {story.imageUrl && (
                    <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                      <SiteImage
                        src={story.imageUrl}
                        alt={story.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <p className="text-xs font-semibold text-blue-700">{story.programOrService}</p>
                    <p className="text-sm text-slate-700 leading-relaxed">“{story.quote}”</p>
                  </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
                  <p className="font-display text-sm font-bold text-navy-950">{story.name}</p>
                  <p className="text-xs text-slate-500">
                    {story.role} · {story.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING CTA */}
      <section className="py-16 bg-navy-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            WANT TO BUILD YOUR CAREER IN E-COMMERCE?
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Whether you want to start your own online business, become an E-Commerce professional,
            start freelancing, or develop your digital business skills, I can guide you through
            practical training. If you want professional training in any E-Commerce field, fill out
            the registration form and join our classes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-navy-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors"
            >
              <span>REGISTER FOR TRAINING</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
