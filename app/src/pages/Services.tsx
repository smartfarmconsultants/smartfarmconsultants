import { useEffect } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import { Sprout, Droplets, FlaskConical, Warehouse } from 'lucide-react';

const services = [
  {
    icon: Sprout,
    title: 'Agronomic Support',
    description: 'Our team of certified agronomists provides comprehensive crop management services including soil fertility planning, integrated pest management, crop rotation strategies, and seasonal planting calendars tailored to your specific region and crop types.',
    features: ['Crop health monitoring', 'Pest & disease management', 'Fertilizer programs', 'Harvest planning'],
  },
  {
    icon: Droplets,
    title: 'Irrigation Systems',
    description: 'We design, install, and maintain smart irrigation solutions that maximize water efficiency. From drip irrigation to automated sprinkler systems, our solutions are customized to your crop water requirements and terrain.',
    features: ['Drip irrigation design', 'Sprinkler systems', 'Water scheduling', 'System maintenance'],
  },
  {
    icon: FlaskConical,
    title: 'Soil Analysis',
    description: 'Our laboratory-grade soil testing services analyze pH levels, nutrient content, organic matter, and microbial activity. We provide detailed reports with actionable recommendations to optimize soil health.',
    features: ['Nutrient mapping', 'pH analysis', 'Organic matter testing', 'Remediation plans'],
  },
  {
    icon: Warehouse,
    title: 'Greenhouse Solutions',
    description: 'From small-scale tunnels to large commercial greenhouse structures, we offer end-to-end greenhouse services including structural design, climate control systems, hydroponic setup, and crop selection guidance.',
    features: ['Structural design', 'Climate control', 'Hydroponic systems', 'Crop consultation'],
  },
];

export default function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-jungle-green py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center">
          <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-lime block mb-4">
            OUR EXPERTISE
          </span>
          <h1 className="font-dm text-4xl md:text-6xl lg:text-[80px] font-medium text-white tracking-tight">
            Our Services
          </h1>
          <p className="font-inter text-lg md:text-xl text-white/70 max-w-[600px] mx-auto mt-6">
            Comprehensive smart farming solutions designed to maximize your agricultural potential
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="bg-off-white py-16 md:py-20 lg:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="space-y-20 md:space-y-28">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              return (
                <ScrollReveal key={service.title} delay={0}>
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={!isEven ? 'lg:order-2' : ''}>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 bg-lime/10 rounded-xl flex items-center justify-center">
                          <Icon className="w-7 h-7 text-lime" />
                        </div>
                      </div>
                      <h2 className="font-dm text-3xl md:text-4xl font-medium text-jungle-green mb-4">
                        {service.title}
                      </h2>
                      <p className="font-inter text-base md:text-lg text-deep-forest leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <ul className="grid grid-cols-2 gap-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-lime rounded-full flex-shrink-0" />
                            <span className="font-inter text-sm text-deep-forest">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={!isEven ? 'lg:order-1' : ''}>
                      <div className="rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(8,28,21,0.08)]">
                        <img
                          src={`/assets/img-services-${['agronomy', 'irrigation', 'soil', 'greenhouse'][index]}.jpg`}
                          alt={service.title}
                          className="w-full h-64 md:h-80 object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
