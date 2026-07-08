import { useEffect } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedStat from '@/components/AnimatedStat';
import { Target, Leaf, Users, Award } from 'lucide-react';

const values = [
  { icon: Target, title: 'Innovation', desc: 'We embrace cutting-edge technology and data-driven approaches to solve agricultural challenges.' },
  { icon: Leaf, title: 'Sustainability', desc: 'Every solution we design prioritizes environmental stewardship and long-term ecological health.' },
  { icon: Users, title: 'Partnership', desc: 'We work alongside farmers as true partners, understanding their unique needs and goals.' },
  { icon: Award, title: 'Excellence', desc: 'We maintain the highest standards in every service we deliver, from analysis to implementation.' },
];

const stats = [
  { value: 150, suffix: '+', label: 'Farms Transformed' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 12, suffix: '+', label: 'Years Experience' },
  { value: 25, suffix: '+', label: 'Team Experts' },
];

const timeline = [
  { year: '2013', title: 'Founded', desc: 'Smartfarm Consultants was established in Nairobi with a mission to transform Kenyan agriculture.' },
  { year: '2016', title: 'Expansion', desc: 'Expanded services to cover irrigation systems and greenhouse solutions across 5 counties.' },
  { year: '2019', title: 'Technology Integration', desc: 'Launched precision agriculture services incorporating drone technology and data analytics.' },
  { year: '2023', title: 'National Reach', desc: 'Now serving farmers in 15+ counties with a team of 25+ agricultural experts.' },
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-jungle-green py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center">
          <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-lime block mb-4">
            OUR STORY
          </span>
          <h1 className="font-dm text-4xl md:text-6xl lg:text-[80px] font-medium text-white tracking-tight">
            About Us
          </h1>
          <p className="font-inter text-lg md:text-xl text-white/70 max-w-[600px] mx-auto mt-6">
            Kenya's trusted partner in smart, sustainable agriculture since 2013
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-off-white py-16 md:py-20 lg:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-teal block mb-4">
                OUR MISSION
              </span>
              <h2 className="font-dm text-3xl md:text-4xl lg:text-5xl font-medium text-jungle-green mb-6">
                Transforming Kenyan Agriculture, One Farm at a Time
              </h2>
              <p className="font-inter text-base md:text-lg text-deep-forest leading-relaxed mb-4">
                At Smartfarm Consultants, we believe that every farmer in Kenya deserves access to world-class
                agricultural expertise and technology. Our mission is to bridge the gap between traditional farming
                practices and modern precision agriculture.
              </p>
              <p className="font-inter text-base md:text-lg text-deep-forest leading-relaxed">
                Since our founding in 2013, we have partnered with over 150 farms across Kenya, helping them increase
                yields, reduce resource waste, and build resilient, profitable farming operations. Our team of agronomists,
                irrigation specialists, and technology experts brings decades of combined experience to every project.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(8,28,21,0.08)]">
                <img
                  src="/assets/img-services-agronomy.jpg"
                  alt="Smartfarm team in the field"
                  className="w-full h-80 md:h-[450px] object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-sage py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <AnimatedStat
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  delay={index * 0.15}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-off-white py-16 md:py-20 lg:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12 md:mb-16">
              <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-teal block mb-4">
                WHAT DRIVES US
              </span>
              <h2 className="font-dm text-3xl md:text-4xl lg:text-5xl font-medium text-jungle-green">
                Our Core Values
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <ScrollReveal key={value.title} delay={index * 0.1}>
                  <div className="bg-white rounded-xl p-8 shadow-[0_4px_20px_rgba(8,28,21,0.08)] transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(8,28,21,0.12)]">
                    <div className="w-12 h-12 bg-lime/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-lime" />
                    </div>
                    <h3 className="font-dm text-xl font-semibold text-jungle-green mb-2">{value.title}</h3>
                    <p className="font-inter text-base text-deep-forest/80 leading-relaxed">{value.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-jungle-green py-16 md:py-20 lg:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12 md:mb-16">
              <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-lime block mb-4">
                OUR JOURNEY
              </span>
              <h2 className="font-dm text-3xl md:text-4xl lg:text-5xl font-medium text-white">
                Milestones
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-lime/30 md:-translate-x-px" />

            <div className="space-y-12 md:space-y-16">
              {timeline.map((item, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <ScrollReveal key={item.year} delay={index * 0.1}>
                    <div className={`relative flex items-start md:items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                      {/* Dot */}
                      <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-lime rounded-full -translate-x-1/2 mt-1.5 md:mt-0" />

                      {/* Content */}
                      <div className={`ml-10 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                        <span className="font-dm text-3xl md:text-4xl font-semibold text-lime">{item.year}</span>
                        <h4 className="font-dm text-xl font-semibold text-white mt-1">{item.title}</h4>
                        <p className="font-inter text-base text-white/70 mt-2 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
