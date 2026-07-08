import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedStatProps {
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
}

export default function AnimatedStat({ value, suffix = '', label, delay = 0 }: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useGSAP(() => {
    if (!ref.current) return;

    const proxy = { val: 0 };

    gsap.to(proxy, {
      val: value,
      duration: 1.5,
      delay,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        once: true,
      },
      onUpdate: () => {
        setDisplayValue(Math.round(proxy.val));
      },
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="mb-10 last:mb-0">
      <span
        ref={numberRef}
        className="font-dm text-6xl md:text-7xl lg:text-[80px] font-semibold text-lime leading-none"
      >
        {displayValue}{suffix}
      </span>
      <p className="font-inter text-lg text-deep-forest mt-2">{label}</p>
    </div>
  );
}
