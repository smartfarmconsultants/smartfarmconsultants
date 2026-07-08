import { useEffect } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import { CheckCircle, Camera, Route, BarChart3, Link2 } from 'lucide-react';

const droneSpecs = [
  { label: 'Flight Time', value: '45 minutes' },
  { label: 'Coverage Area', value: '200 acres/flight' },
  { label: 'Camera Resolution', value: '20MP Multispectral' },
  { label: 'Wind Resistance', value: 'Level 5 (38 km/h)' },
  { label: 'Data Transmission', value: 'Real-time 4G/5G' },
  { label: 'Operating Temp', value: '-10°C to 45°C' },
];

const features = [
  { icon: Camera, title: 'Multispectral Imaging', desc: 'Capture beyond visible light with near-infrared and red-edge sensors for comprehensive plant health analysis.' },
  { icon: Route, title: 'Auto Flight Planning', desc: 'Pre-program flight paths with intelligent obstacle avoidance and terrain-following capabilities.' },
  { icon: BarChart3, title: 'Health Analytics', desc: 'Generate NDVI, NDRE, and VARI vegetation index maps to identify problem areas before visible symptoms.' },
  { icon: Link2, title: 'Farm Management Integration', desc: 'Seamlessly sync data with popular farm management platforms for unified workflow management.' },
];

export default function Products() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-jungle-green py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center">
          <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-lime block mb-4">
            TECHNOLOGY
          </span>
          <h1 className="font-dm text-4xl md:text-6xl lg:text-[80px] font-medium text-white tracking-tight">
            Our Products
          </h1>
          <p className="font-inter text-lg md:text-xl text-white/70 max-w-[600px] mx-auto mt-6">
            Cutting-edge agricultural technology designed for the modern Kenyan farmer
          </p>
        </div>
      </section>

      {/* Drone Showcase */}
      <section className="bg-off-white py-16 md:py-20 lg:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          {/* Main drone section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 md:mb-28">
            <ScrollReveal>
              <div className="rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(8,28,21,0.08)]">
                <img
                  src="/assets/img-drone-hero.jpg"
                  alt="Crop Monitoring Drone"
                  className="w-full h-auto object-cover"
                />
              </div>
            </ScrollReveal>

            <div>
              <ScrollReveal delay={0.1}>
                <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-teal block mb-4">
                  FLAGSHIP PRODUCT
                </span>
                <h2 className="font-dm text-3xl md:text-4xl lg:text-5xl font-medium text-jungle-green mb-4">
                  Crop Monitoring Drone
                </h2>
                <p className="font-inter text-base md:text-lg text-deep-forest leading-relaxed mb-6">
                  Our flagship agricultural drone combines advanced imaging technology with intelligent
                  flight systems to give you an unprecedented view of your farm. Detect issues early,
                  optimize inputs, and maximize yields with precision agriculture.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <ul className="space-y-3 mb-8">
                  {[
                    'High-resolution multispectral imaging',
                    'Automated flight path planning',
                    'Real-time crop health analytics',
                    'Seamless farm management integration',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-lime flex-shrink-0" fill="#3FA34D" stroke="white" />
                      <span className="font-inter text-base text-deep-forest">{item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <button className="bg-teal text-white font-dm text-base font-semibold px-10 py-4 rounded-xl hover:bg-lime transition-colors duration-300">
                  Request a Demo
                </button>
              </ScrollReveal>
            </div>
          </div>

          {/* Specs */}
          <ScrollReveal delay={0.1}>
            <div className="bg-sage rounded-xl p-8 md:p-10 mb-20 md:mb-28">
              <h3 className="font-dm text-2xl md:text-3xl font-medium text-jungle-green mb-8 text-center">
                Technical Specifications
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {droneSpecs.map((spec) => (
                  <div key={spec.label} className="text-center">
                    <p className="font-dm text-2xl md:text-3xl font-semibold text-lime">{spec.value}</p>
                    <p className="font-inter text-sm text-deep-forest/70 mt-1">{spec.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <ScrollReveal key={feature.title} delay={index * 0.1}>
                  <div className="bg-white rounded-xl p-8 shadow-[0_4px_20px_rgba(8,28,21,0.08)] transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(8,28,21,0.12)]">
                    <div className="w-12 h-12 bg-lime/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-lime" />
                    </div>
                    <h4 className="font-dm text-xl font-semibold text-jungle-green mb-2">{feature.title}</h4>
                    <p className="font-inter text-base text-deep-forest/80 leading-relaxed">{feature.desc}</p>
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
