import { Link } from 'react-router-dom';
import ColorBlockHeading from '@/components/ColorBlockHeading';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedStat from '@/components/AnimatedStat';

const stats = [
  { value: 150, suffix: '+', label: 'Farms Transformed' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 12, suffix: '+', label: 'Years of Expertise' },
];

export default function AboutSnapshot() {
  return (
    <section className="bg-off-white py-16 md:py-20 lg:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-start">
          {/* Left - Text content */}
          <div>
            <ScrollReveal delay={0}>
              <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-teal block mb-4">
                ABOUT US
              </span>
            </ScrollReveal>

            <ColorBlockHeading
              text="Leading Smart Agriculture in Kenya"
              textClassName="text-3xl md:text-5xl lg:text-[64px]"
            />

            <ScrollReveal delay={0.2}>
              <p className="font-inter text-base md:text-lg text-deep-forest leading-relaxed max-w-[560px] mt-8">
                Smartfarm Consultants is a Kenyan-based agronomy consultancy specializing in smart
                farming technologies, sustainable crop management, and precision agriculture. We partner
                with farmers across the region to deliver innovative solutions that boost productivity,
                conserve resources, and promote environmental stewardship.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <Link
                to="/about"
                className="inline-block font-dm text-base font-semibold text-teal hover:text-lime transition-colors duration-300 mt-8 group"
              >
                Learn More About Us
                <span className="inline-block ml-1 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </ScrollReveal>
          </div>

          {/* Right - Statistics */}
          <div className="lg:pl-8">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-8 lg:gap-0">
              {stats.map((stat, index) => (
                <AnimatedStat
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
