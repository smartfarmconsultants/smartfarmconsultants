import { Link } from 'react-router-dom';
import ColorBlockHeading from '@/components/ColorBlockHeading';
import ScrollReveal from '@/components/ScrollReveal';
import ServiceCard from '@/components/ServiceCard';

const services = [
  {
    image: '/assets/img-services-agronomy.jpg',
    title: 'Agronomic Support',
    description: 'Expert crop management, pest control strategies, and tailored agronomic advice for maximum yield.',
  },
  {
    image: '/assets/img-services-irrigation.jpg',
    title: 'Irrigation Systems',
    description: 'Smart irrigation design, installation, and optimization to conserve water and maximize efficiency.',
  },
  {
    image: '/assets/img-services-soil.jpg',
    title: 'Soil Analysis',
    description: "Comprehensive soil testing and nutrient mapping to unlock your land's full potential.",
  },
  {
    image: '/assets/img-services-greenhouse.jpg',
    title: 'Greenhouse Solutions',
    description: 'Custom greenhouse design, climate control systems, and year-round production planning.',
  },
];

export default function ServicesOverview() {
  return (
    <section className="bg-sage py-16 md:py-20 lg:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center">
          <ScrollReveal delay={0}>
            <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-teal block mb-4">
              WHAT WE DO
            </span>
          </ScrollReveal>

          <ColorBlockHeading
            text="Our Services"
            textClassName="text-3xl md:text-5xl lg:text-[64px]"
            className="mx-auto"
          />

          <ScrollReveal delay={0.15}>
            <p className="font-inter text-lg md:text-[22px] text-deep-forest/70 max-w-[600px] mx-auto mt-4">
              Comprehensive smart farming solutions tailored for Kenyan agriculture
            </p>
          </ScrollReveal>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 md:mt-16">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              image={service.image}
              title={service.title}
              description={service.description}
              index={index}
            />
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.3} className="text-center mt-12">
          <Link
            to="/services"
            className="inline-block border-2 border-teal text-teal font-dm text-base font-semibold px-9 py-3.5 rounded-xl hover:border-lime hover:text-lime transition-colors duration-300"
          >
            View All Services
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
