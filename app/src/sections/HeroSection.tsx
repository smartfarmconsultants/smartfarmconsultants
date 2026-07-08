import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const blockTextRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const subTaglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!blockRef.current || !blockTextRef.current) return;

    const tl = gsap.timeline({ delay: 0.5 });

    // Brand name block clip-path reveal
    gsap.set(blockRef.current, { clipPath: 'inset(0 100% 0 0)' });
    gsap.set(blockTextRef.current, { opacity: 0 });

    tl.to(blockRef.current, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.2,
      ease: 'power3.out',
    })
    .to(blockTextRef.current, {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out',
    }, '-=0.5');

    // Tagline
    if (taglineRef.current) {
      gsap.set(taglineRef.current, { y: 30, opacity: 0 });
      tl.to(taglineRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.2');
    }

    // Sub-tagline
    if (subTaglineRef.current) {
      gsap.set(subTaglineRef.current, { y: 30, opacity: 0 });
      tl.to(subTaglineRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.55');
    }

    // CTA
    if (ctaRef.current) {
      gsap.set(ctaRef.current, { y: 30, opacity: 0 });
      tl.to(ctaRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.55');
    }

    // Scroll indicator
    if (scrollIndicatorRef.current) {
      gsap.set(scrollIndicatorRef.current, { opacity: 0 });
      tl.to(scrollIndicatorRef.current, {
        opacity: 0.6,
        duration: 0.6,
      }, '+=0.2');
    }

  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] overflow-hidden flex items-center justify-center"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/assets/img-services-agronomy.jpg"
      >
        <source src="/assets/vid-hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-jungle-green/35 to-jungle-green/55" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[900px] mx-auto pt-20">
        {/* Brand name with lime color-block */}
        <div
          ref={blockRef}
          className="inline-block bg-lime px-6 py-4 md:px-10 md:py-5"
        >
          <span
            ref={blockTextRef}
            className="font-dm font-medium text-white text-5xl md:text-7xl lg:text-[120px] tracking-tight leading-none"
          >
            Smartfarm Consultants
          </span>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="font-inter text-xl md:text-2xl lg:text-[28px] font-normal text-white mt-8 max-w-[700px] mx-auto"
          style={{ textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}
        >
          Empowering Kenyan Farmers Through Smart Agriculture
        </p>

        {/* Sub-tagline */}
        <p
          ref={subTaglineRef}
          className="font-inter text-base md:text-lg text-white/80 mt-4"
        >
          Sustainable farming solutions for a thriving tomorrow
        </p>

        {/* CTA Button */}
        <div ref={ctaRef} className="mt-12">
          <Link
            to="/services"
            className="inline-block bg-teal text-white font-dm text-base md:text-[17px] font-semibold px-8 md:px-10 py-4 rounded-xl hover:bg-lime transition-all duration-300 hover:scale-[1.02]"
          >
            Explore Our Services
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="w-6 h-6 text-white animate-bounce-gentle" />
      </div>
    </section>
  );
}
