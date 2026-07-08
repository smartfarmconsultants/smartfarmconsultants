import { useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const menuTlRef = useRef<gsap.core.Timeline | null>(null);

  // Scroll handler
  useGSAP(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, { scope: navRef });

  // Nav entrance animation
  useGSAP(() => {
    if (!navRef.current) return;
    gsap.from(navRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      delay: 0.2,
    });
  }, { scope: navRef });

  // Mobile menu timeline
  useGSAP(() => {
    if (!menuRef.current || !linksRef.current) return;

    const links = linksRef.current.querySelectorAll('.mobile-link');

    gsap.set(menuRef.current, { display: 'none', opacity: 0 });
    gsap.set(links, { y: 60, opacity: 0 });

    const tl = gsap.timeline({ paused: true });
    tl.set(menuRef.current, { display: 'flex' })
      .to(menuRef.current, { opacity: 1, duration: 0.3 })
      .to(links, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      }, '-=0.1');

    menuTlRef.current = tl;
  }, { scope: menuRef });

  const toggleMenu = useCallback(() => {
    if (menuOpen) {
      menuTlRef.current?.reverse();
      setTimeout(() => setMenuOpen(false), 600);
    } else {
      setMenuOpen(true);
      setTimeout(() => menuTlRef.current?.play(), 10);
    }
  }, [menuOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 ${
          scrolled
            ? 'bg-off-white/95 backdrop-blur-md shadow-[0_1px_10px_rgba(8,28,21,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="font-dm text-xl font-bold text-jungle-green z-50 relative">
            Smartfarm Consultants
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="font-dm text-base font-medium text-jungle-green hover:text-teal transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            to="/contact"
            className="hidden lg:inline-block bg-teal text-white font-dm text-[15px] font-semibold px-6 py-3 rounded-xl hover:bg-lime transition-colors duration-300"
          >
            Get in Touch
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMenu}
            className="lg:hidden z-50 relative w-6 h-5 flex flex-col justify-between"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 transition-all duration-300 ${
                menuOpen ? 'bg-white rotate-45 translate-y-[9px]' : 'bg-jungle-green'
              }`}
            />
            <span
              className={`block h-0.5 w-6 transition-all duration-300 ${
                menuOpen ? 'bg-white opacity-0' : 'bg-jungle-green'
              }`}
            />
            <span
              className={`block h-0.5 w-6 transition-all duration-300 ${
                menuOpen ? 'bg-white -rotate-45 -translate-y-[9px]' : 'bg-jungle-green'
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-40 bg-jungle-green flex-col items-center justify-center"
      >
        <div ref={linksRef} className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={toggleMenu}
              className="mobile-link font-dm text-4xl md:text-5xl font-medium text-white hover:text-lime transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={toggleMenu}
            className="mobile-link mt-6 bg-lime text-jungle-green font-dm text-xl font-semibold px-8 py-4 rounded-xl"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </>
  );
}
