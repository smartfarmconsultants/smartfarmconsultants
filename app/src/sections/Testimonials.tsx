import { useState } from 'react';
import ColorBlockHeading from '@/components/ColorBlockHeading';
import ScrollReveal from '@/components/ScrollReveal';
import TestimonialCard from '@/components/TestimonialCard';

const testimonials = [
  {
    quote: 'Smartfarm Consultants transformed our maize yields. Their agronomic expertise and precision technology helped us increase production by 40% in just one season. Truly life-changing for our cooperative.',
    name: 'James Mwangi',
    location: 'Nakuru County',
    avatar: '/assets/img-testimonial-1.jpg',
  },
  {
    quote: 'The irrigation system they designed cut our water usage in half while doubling our tomato output. Their team understands Kenyan farming like no one else.',
    name: 'Grace Wanjiku',
    location: 'Kiambu County',
    avatar: '/assets/img-testimonial-2.jpg',
  },
  {
    quote: 'Their soil analysis revealed nutrient deficiencies we\'d never identified. After following their recommendations, our coffee bushes have never looked healthier.',
    name: 'Peter Ochieng',
    location: 'Nyeri County',
    avatar: '/assets/img-testimonial-3.jpg',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-jungle-green py-16 md:py-20 lg:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <ScrollReveal delay={0}>
            <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-lime block mb-4">
              TESTIMONIALS
            </span>
          </ScrollReveal>

          <ColorBlockHeading
            text="What Our Clients Say"
            textClassName="text-3xl md:text-5xl lg:text-[64px]"
            className="mx-auto"
          />
        </div>

        {/* Testimonial cards - desktop: all 3 visible, mobile: scrollable */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-col md:flex-row gap-6 overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                name={testimonial.name}
                location={testimonial.location}
                avatar={testimonial.avatar}
              />
            ))}
          </div>
        </ScrollReveal>

        {/* Mobile dot navigation */}
        <div className="flex justify-center gap-3 mt-10 md:hidden">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                index === activeIndex ? 'bg-lime' : 'bg-white/30'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
