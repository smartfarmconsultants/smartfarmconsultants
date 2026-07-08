import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import ColorBlockHeading from '@/components/ColorBlockHeading';
import ScrollReveal from '@/components/ScrollReveal';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  'High-resolution multispectral imaging',
  'Automated flight path planning',
  'Real-time crop health analytics',
  'Seamless integration with farm management systems',
];

export default function ProductSpotlight() {
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!imageRef.current) return;

    gsap.set(imageRef.current, { x: -60, opacity: 0 });

    gsap.to(imageRef.current, {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: imageRef.current,
        start: 'top 80%',
        once: true,
      },
    });
  }, { scope: imageRef });

  return (
    <section className="bg-off-white py-16 md:py-20 lg:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Product image */}
          <div
            ref={imageRef}
            className="order-2 lg:order-1"
          >
            <div className="rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(8,28,21,0.08)] transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_8px_32px_rgba(8,28,21,0.12)]">
              <img
                src="/assets/img-drone-hero.jpg"
                alt="Crop Monitoring Drone"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <ScrollReveal delay={0}>
              <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-teal block mb-4">
                FEATURED PRODUCT
              </span>
            </ScrollReveal>

            <ColorBlockHeading
              text="Crop Monitoring Drone"
              textClassName="text-3xl md:text-5xl lg:text-[64px]"
            />

            <ScrollReveal delay={0.15}>
              <p className="font-inter text-base md:text-lg text-deep-forest leading-relaxed max-w-[520px] mt-6">
                Our advanced crop monitoring drone provides real-time aerial insights for precision
                agriculture. Capture high-resolution imagery, detect crop stress early, optimize
                inputs, and make data-driven decisions that transform your farm's productivity.
              </p>
            </ScrollReveal>

            {/* Feature list */}
            <ScrollReveal delay={0.25}>
              <ul className="mt-8 space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-lime flex-shrink-0" fill="#3FA34D" stroke="white" />
                    <span className="font-inter text-base text-deep-forest">{feature}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <Link
                to="/products"
                className="inline-block bg-teal text-white font-dm text-base font-semibold px-10 py-4 rounded-xl hover:bg-lime transition-colors duration-300 mt-10"
              >
                Learn More About Our Drone
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
