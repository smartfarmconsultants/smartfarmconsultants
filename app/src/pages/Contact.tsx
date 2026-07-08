import { useEffect, useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+254 700 000000' },
  { icon: Mail, label: 'Email', value: 'info@smartfarm.co.ke' },
  { icon: MapPin, label: 'Address', value: 'Nairobi, Kenya' },
  { icon: Clock, label: 'Hours', value: 'Mon - Fri: 8:00 AM - 5:00 PM' },
];

const services = [
  'Agronomic Support',
  'Irrigation Systems',
  'Soil Analysis',
  'Greenhouse Solutions',
  'Drone Services',
  'General Inquiry',
];

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-jungle-green py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center">
          <span className="font-dm text-sm font-bold uppercase tracking-[0.08em] text-lime block mb-4">
            GET IN TOUCH
          </span>
          <h1 className="font-dm text-4xl md:text-6xl lg:text-[80px] font-medium text-white tracking-tight">
            Contact Us
          </h1>
          <p className="font-inter text-lg md:text-xl text-white/70 max-w-[600px] mx-auto mt-6">
            Ready to transform your farm? We'd love to hear from you. Reach out and let's grow together.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-off-white py-16 md:py-20 lg:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
            {/* Left - Contact Info */}
            <div>
              <ScrollReveal>
                <h2 className="font-dm text-2xl md:text-3xl font-medium text-jungle-green mb-4">
                  Let's Start a Conversation
                </h2>
                <p className="font-inter text-base text-deep-forest/80 leading-relaxed mb-8">
                  Whether you're looking for agronomic advice, irrigation solutions, or want to learn
                  more about our drone technology, our team is here to help.
                </p>
              </ScrollReveal>

              <div className="space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <ScrollReveal key={item.label} delay={index * 0.1}>
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 bg-lime/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-lime" />
                        </div>
                        <div>
                          <p className="font-dm text-sm font-bold uppercase tracking-[0.06em] text-deep-forest/50">
                            {item.label}
                          </p>
                          <p className="font-inter text-base text-deep-forest mt-0.5">{item.value}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>

              {/* Map placeholder */}
              <ScrollReveal delay={0.4}>
                <div className="mt-10 rounded-xl overflow-hidden bg-sage h-56 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-lime mx-auto mb-2" />
                    <p className="font-dm text-lg font-medium text-jungle-green">Nairobi, Kenya</p>
                    <p className="font-inter text-sm text-deep-forest/60 mt-1">Smartfarm Consultants HQ</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right - Contact Form */}
            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-xl p-8 md:p-10 shadow-[0_4px_20px_rgba(8,28,21,0.08)]">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-lime/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-7 h-7 text-lime" />
                    </div>
                    <h3 className="font-dm text-2xl font-medium text-jungle-green mb-2">Message Sent!</h3>
                    <p className="font-inter text-base text-deep-forest/70">We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="font-dm text-sm font-medium text-deep-forest mb-1.5 block">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-sage bg-off-white font-inter text-base text-deep-forest focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="font-dm text-sm font-medium text-deep-forest mb-1.5 block">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-sage bg-off-white font-inter text-base text-deep-forest focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="font-dm text-sm font-medium text-deep-forest mb-1.5 block">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-sage bg-off-white font-inter text-base text-deep-forest focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors"
                          placeholder="+254 700 000000"
                        />
                      </div>
                      <div>
                        <label className="font-dm text-sm font-medium text-deep-forest mb-1.5 block">Service Interest</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-sage bg-off-white font-inter text-base text-deep-forest focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors"
                        >
                          <option value="">Select a service</option>
                          {services.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-dm text-sm font-medium text-deep-forest mb-1.5 block">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-sage bg-off-white font-inter text-base text-deep-forest focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors resize-none"
                        placeholder="Tell us about your farm and how we can help..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-teal text-white font-dm text-base font-semibold py-4 rounded-xl hover:bg-lime transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
