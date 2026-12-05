import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { sanitizeHref, useSite } from '../context/SiteContext.tsx';

export function Footer() {
  const { settings, buildWhatsAppUrl, buildCallUrl, formatDisplayPhone } = useSite();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-navy-800">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="font-display text-lg font-bold text-white block">
              {settings.businessName}
            </Link>
            <p className="text-sm font-medium text-blue-300">
              We Build Your Brand. You Grow Your Business.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {settings.officeLocation}
            </p>
            <div className="space-y-2 pt-2">
              <a
                href={`mailto:${settings.businessEmail}`}
                className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>{settings.businessEmail}</span>
              </a>
              <div>
                <a
                  href={buildCallUrl()}
                  className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>Call {formatDisplayPhone()}</span>
                </a>
              </div>
              <div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Our Projects</Link></li>
              <li><Link to="/goals" className="hover:text-white transition-colors">Our Goals</Link></li>
              <li><Link to="/training" className="hover:text-white transition-colors">E-Commerce Training</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services/amazon-services" className="hover:text-white transition-colors">Amazon Private Label</Link></li>
              <li><Link to="/services/amazon-services" className="hover:text-white transition-colors">Amazon Wholesale</Link></li>
              <li><Link to="/services/amazon-uae-ksa" className="hover:text-white transition-colors">Amazon UAE &amp; KSA</Link></li>
              <li><Link to="/services/shopify-services" className="hover:text-white transition-colors">Shopify Development</Link></li>
              <li><Link to="/services/shopify-services" className="hover:text-white transition-colors">Shopify Dropshipping</Link></li>
              <li><Link to="/services/alibaba-services" className="hover:text-white transition-colors">Alibaba B2B</Link></li>
              <li><Link to="/services/etsy-services" className="hover:text-white transition-colors">Etsy &amp; eBay</Link></li>
              <li><Link to="/services/digital-marketing" className="hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link to="/services/brand-development" className="hover:text-white transition-colors">Brand Development</Link></li>
            </ul>
          </div>

          {/* Column 4: Training */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Training</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/training" className="hover:text-white transition-colors">Amazon Training</Link></li>
              <li><Link to="/training" className="hover:text-white transition-colors">Shopify Training</Link></li>
              <li><Link to="/training" className="hover:text-white transition-colors">Alibaba Training</Link></li>
              <li><Link to="/training" className="hover:text-white transition-colors">Etsy Training</Link></li>
              <li><Link to="/training" className="hover:text-white transition-colors">eBay Training</Link></li>
              <li><Link to="/training" className="hover:text-white transition-colors">Digital Marketing Training</Link></li>
              <li>
                <Link to="/register" className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
                  Register for Training
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link></li>
              <li><Link to="/refund-policy" className="hover:text-white transition-colors">Refund &amp; Cancellation Policy</Link></li>
            </ul>
            <div className="mt-6 pt-4 border-t border-navy-800">
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Admin Portal</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {settings.businessName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={sanitizeHref(settings.socialLinks.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={sanitizeHref(settings.socialLinks.facebook)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href={sanitizeHref(settings.socialLinks.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={sanitizeHref(settings.socialLinks.youtube)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              YouTube
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-navy-700 text-slate-200 hover:bg-navy-800 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
