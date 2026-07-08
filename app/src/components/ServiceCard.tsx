import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
  index: number;
}

export default function ServiceCard({ image, title, description, index }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!cardRef.current) return;

    gsap.set(cardRef.current, { opacity: 0, y: 60 });

    gsap.to(cardRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: index * 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 75%',
        once: true,
      },
    });
  }, { scope: cardRef });

  return (
    <div
      ref={cardRef}
      className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Default overlay */}
      <div className="absolute inset-0 bg-jungle-green/40 transition-opacity duration-400 group-hover:bg-jungle-green/70" />
      
      {/* Title - always visible */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <h3 className="font-dm text-2xl md:text-[28px] font-semibold text-white mb-0 group-hover:mb-3 transition-all duration-400">
          {title}
        </h3>
        
        {/* Description - revealed on hover */}
        <p className="font-inter text-base text-white/85 opacity-0 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 max-w-sm">
          {description}
        </p>
      </div>
    </div>
  );
}
