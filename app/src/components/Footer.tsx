import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const serviceLinks = [
  'Agronomic Support',
  'Irrigation Systems',
  'Soil Analysis',
  'Greenhouse Solutions',
];

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Team', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-jungle-green pt-20 pb-10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12">
          {/* Brand column */}
          <div>
            <h3 className="font-dm text-xl font-bold text-white mb-3">
              Smartfarm Consultants
            </h3>
            <p className="font-inter text-base text-white/60">
              Transforming Agriculture in Kenya
            </p>
          </div>

          {/* Services column */}
          <div>
            <h4 className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-white/50 mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <span className="font-inter text-base text-white/80 hover:text-lime transition-colors duration-300 cursor-pointer">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4 className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-white/50 mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-inter text-base text-white/80 hover:text-lime transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect column */}
          <div>
            <h4 className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-white/50 mb-6">
              Connect
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-lime flex-shrink-0" />
                <span className="font-inter text-base text-white/80">+254 700 000000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-lime flex-shrink-0" />
                <span className="font-inter text-base text-white/80">info@smartfarm.co.ke</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-lime flex-shrink-0 mt-1" />
                <span className="font-inter text-base text-white/80">Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/15" />

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-inter text-sm text-white/50">
            &copy; 2025 Smartfarm Consultants. All rights reserved.
          </p>
          <div className="flex gap-2 font-inter text-sm text-white/50">
            <span className="hover:text-lime transition-colors cursor-pointer">Privacy Policy</span>
            <span>&middot;</span>
            <span className="hover:text-lime transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
