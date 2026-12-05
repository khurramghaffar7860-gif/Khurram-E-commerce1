import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Boxes,
  CheckCircle2,
  Globe2,
  Megaphone,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';
import { SiteImage } from '../components/SiteImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { SERVICE_CATEGORIES } from '../data/catalog.ts';
import type { ServiceCategory, ServiceItem } from '../types/site.ts';

function getCategoryIcon(name: string) {
  switch (name) {
    case 'ShoppingBag':
      return ShoppingBag;
    case 'Globe2':
      return Globe2;
    case 'Store':
      return Store;
    case 'Boxes':
      return Boxes;
    case 'Sparkles':
      return Sparkles;
    case 'Tag':
      return Tag;
    case 'Megaphone':
      return Megaphone;
    case 'Award':
    default:
      return Award;
  }
}

export function ServicesPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const navigate = useNavigate();
  const { serviceOverrides, buildWhatsAppUrl } = useSite();
  const [selectedService, setSelectedService] = useState<{
    category: ServiceCategory;
    item: ServiceItem;
  } | null>(null);

  const activeCategory = categorySlug
    ? SERVICE_CATEGORIES.find((c) => c.slug === categorySlug)
    : undefined;

  const visibleCategories = activeCategory ? [activeCategory] : SERVICE_CATEGORIES;

  return (
    <div className="bg-white">
      <SeoHead
        title={
          activeCategory
            ? `${activeCategory.title} | Khurram Mirza E-Commerce & Digital Solutions`
            : 'Our Services | Amazon, Shopify, Alibaba, Etsy, eBay & Digital Marketing'
        }
        description={
          activeCategory
            ? activeCategory.description
            : 'Explore complete E-Commerce services including Amazon Private Label & Wholesale, Amazon UAE & KSA, Shopify, Alibaba B2B, Etsy, eBay, Digital Marketing, and Brand Development.'
        }
      />

      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-blue-400">
              {activeCategory ? `Service Category ${activeCategory.number}` : 'Complete Service Portfolio'}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              {activeCategory ? activeCategory.title : 'E-Commerce, Marketplace & Brand Development Services'}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {activeCategory
                ? activeCategory.description
                : 'Practical, execution-driven services for startups, wholesalers, exporters, and established brands expanding across Pakistan, UK, UAE, Saudi Arabia, and international marketplaces.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                !activeCategory
                  ? 'bg-blue-600 text-white'
                  : 'bg-navy-900 text-slate-300 border border-navy-700 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate(`/services/${cat.slug}`)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeCategory?.slug === cat.slug
                    ? 'bg-blue-600 text-white'
                    : 'bg-navy-900 text-slate-300 border border-navy-700 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="divide-y divide-slate-200">
        {visibleCategories.map((category) => {
          const Icon = getCategoryIcon(category.iconName);
          return (
            <section
              key={category.slug}
              id={category.slug}
              className="py-16 odd:bg-white even:bg-slate-50"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-navy-950 text-white flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-sm font-bold text-blue-700">
                        {category.number}.
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {category.items.length} Services
                      </span>
                    </div>
                    {category.heading && (
                      <p className="text-xs font-bold tracking-wider text-amber-700">
                        {category.heading}
                      </p>
                    )}
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
                      {category.title}
                    </h2>
                    <p className="text-sm font-medium text-blue-700">{category.subtitle}</p>
                    <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
                      {category.description}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                      <SiteImage
                        src={category.imageUrl}
                        alt={category.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item) => {
                    const summaryText = serviceOverrides[item.id] || item.summary;
                    return (
                      <div
                        key={item.id}
                        className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-blue-300 transition-colors"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <Icon className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                            <span className="text-xs text-slate-500">{category.title}</span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-navy-950">
                            {item.title}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">{summaryText}</p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setSelectedService({ category, item })}
                            className="px-3.5 py-2 text-xs font-semibold text-navy-950 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                          >
                            Learn More
                          </button>
                          <Link
                            to={`/contact?service=${encodeURIComponent(item.title)}`}
                            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                          >
                            Get Consultation
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-blue-700">
                  {selectedService.category.title}
                </p>
                <h2 id="service-modal-title" className="font-display text-2xl font-bold text-navy-950">
                  {selectedService.item.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {serviceOverrides[selectedService.item.id] || selectedService.item.summary}
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-navy-950">Key Deliverables</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {selectedService.item.deliverables.map((deliv) => (
                  <li key={deliv} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-sm font-bold text-navy-950">Ideal For</h3>
              <p className="text-sm text-slate-600">{selectedService.item.idealFor}</p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <Link
                to={`/contact?service=${encodeURIComponent(selectedService.item.title)}`}
                onClick={() => setSelectedService(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                <span>Get Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hello Khurram, I would like to discuss ${selectedService.item.title} services.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
