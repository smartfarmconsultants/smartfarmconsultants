import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface ColorBlockHeadingProps {
  text: string;
  className?: string;
  textClassName?: string;
}

export default function ColorBlockHeading({ text, className = '', textClassName = '' }: ColorBlockHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!blockRef.current || !textRef.current) return;

    gsap.set(blockRef.current, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(textRef.current, { opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    tl.to(blockRef.current, {
      scaleX: 1,
      duration: 1,
      ease: 'power3.out',
    }).to(
      textRef.current,
      {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
      },
      '-=0.5'
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={`inline-block ${className}`}>
      <span
        ref={blockRef}
        className="inline-block bg-lime px-6 md:px-8 py-2 md:py-3"
      >
        <span
          ref={textRef}
          className={`font-dm font-medium text-white ${textClassName}`}
        >
          {text}
        </span>
      </span>
    </div>
  );
}
