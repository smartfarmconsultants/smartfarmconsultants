import { Link } from 'react-router-dom';
import ColorBlockHeading from '@/components/ColorBlockHeading';
import ScrollReveal from '@/components/ScrollReveal';

export default function CallToAction() {
  return (
    <section className="bg-jungle-green py-16 md:py-20 lg:py-[100px]">
      <div className="max-w-[800px] mx-auto px-6 lg:px-8 text-center">
        <ColorBlockHeading
          text="Ready to Transform Your Farm?"
          textClassName="text-3xl md:text-5xl lg:text-[64px]"
          className="mx-auto"
        />

        <ScrollReveal delay={0.2}>
          <p className="font-inter text-lg md:text-[22px] text-white/85 mt-6">
            Partner with Kenya's leading smart farming consultants. Let's discuss how we can help
            you achieve higher yields, conserve resources, and build a sustainable farming future.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-12">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-lime text-jungle-green font-dm text-base md:text-[17px] font-semibold px-10 py-4 rounded-xl hover:bg-white hover:text-jungle-green transition-colors duration-300"
            >
              Contact Us
            </Link>
            <Link
              to="/products"
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white font-dm text-base md:text-[17px] font-semibold px-10 py-4 rounded-xl hover:bg-white hover:text-jungle-green transition-colors duration-300"
            >
              View Products
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
