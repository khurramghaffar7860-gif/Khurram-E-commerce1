import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';

export function NotFoundPage() {
  return (
    <div className="bg-slate-50 py-24 px-4 sm:px-6 lg:px-8">
      <SeoHead
        title="Page Not Found | Khurram Mirza E-Commerce & Digital Solutions"
        description="The requested page could not be found."
      />
      <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-xl p-10 text-center space-y-5">
        <p className="font-mono text-sm font-bold text-blue-700">404</p>
        <h1 className="font-display text-3xl font-bold text-navy-950">Page Not Found</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore our E-Commerce
          services, training programs, or contact our team directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-950 hover:bg-navy-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
          >
            Our Services
          </Link>
          <Link
            to="/training"
            className="px-4 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-50 rounded-lg transition-colors"
          >
            Training Programs
          </Link>
        </div>
      </div>
    </div>
  );
}
