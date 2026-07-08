interface TestimonialCardProps {
  quote: string;
  name: string;
  location: string;
  avatar: string;
}

export default function TestimonialCard({ quote, name, location, avatar }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl p-8 md:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] flex-shrink-0 w-full md:w-[calc(33.333%-16px)]">
      {/* Quote icon */}
      <span className="font-dm text-7xl md:text-[80px] text-lime leading-[0.5] block mb-6">
        &ldquo;
      </span>
      
      {/* Quote text */}
      <p className="font-inter text-base md:text-lg italic text-deep-forest leading-relaxed">
        {quote}
      </p>
      
      {/* Divider */}
      <div className="h-px bg-sage my-6" />
      
      {/* Client info */}
      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="w-14 h-14 rounded-full object-cover"
        />
        <div>
          <p className="font-dm text-base md:text-[17px] font-semibold text-jungle-green">
            {name}
          </p>
          <p className="font-inter text-sm text-deep-forest/60">
            {location}
          </p>
        </div>
      </div>
    </div>
  );
}
