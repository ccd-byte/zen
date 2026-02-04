import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Calendar, MapPin, Send, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const form = formRef.current;
    const image = imageRef.current;
    if (!section || !form || !image) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(form,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(image,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: image,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', company: '', website: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-zenoll-bg py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-7xl mx-auto">
          {/* Left Column - Form */}
          <div className="lg:w-1/2">
            <span className="label-mono block mb-4">CONTACT</span>
            <h2 className="font-display text-display-2 font-semibold text-zenoll-text mb-4">
              Ready when you <span className="text-zenoll-accent">are.</span>
            </h2>
            <p className="text-base text-zenoll-text-secondary leading-relaxed mb-8">
              Share a few details and we'll reply within one business day.
            </p>

            {isSubmitted ? (
              <div className="bg-zenoll-accent/10 border border-zenoll-accent/30 rounded-sm p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-zenoll-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-6 h-6 text-zenoll-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-zenoll-text mb-2">
                  Message sent!
                </h3>
                <p className="text-sm text-zenoll-text-secondary">
                  We'll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 will-change-transform">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-zenoll-text-secondary mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-zenoll-bg-secondary border border-zenoll-border rounded-sm px-4 py-3 text-zenoll-text text-sm focus:outline-none focus:border-zenoll-accent transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-zenoll-text-secondary mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-zenoll-bg-secondary border border-zenoll-border rounded-sm px-4 py-3 text-zenoll-text text-sm focus:outline-none focus:border-zenoll-accent transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-zenoll-text-secondary mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-zenoll-bg-secondary border border-zenoll-border rounded-sm px-4 py-3 text-zenoll-text text-sm focus:outline-none focus:border-zenoll-accent transition-colors"
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-zenoll-text-secondary mb-2">Website</label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      className="w-full bg-zenoll-bg-secondary border border-zenoll-border rounded-sm px-4 py-3 text-zenoll-text text-sm focus:outline-none focus:border-zenoll-accent transition-colors"
                      placeholder="https://company.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-zenoll-text-secondary mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-zenoll-bg-secondary border border-zenoll-border rounded-sm px-4 py-3 text-zenoll-text text-sm focus:outline-none focus:border-zenoll-accent transition-colors resize-none"
                    placeholder="Tell us about your outbound goals..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Send message
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column - Image + Contact Details */}
          <div className="lg:w-1/2">
            {/* Image */}
            <div
              ref={imageRef}
              className="w-full h-[40vh] lg:h-[50vh] overflow-hidden rounded-sm card-shadow mb-8 will-change-transform"
            >
              <img
                src="/contact_office.jpg"
                alt="Modern office"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-sm bg-zenoll-accent/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-zenoll-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zenoll-text mb-1">Email</p>
                  <a href="mailto:hello@zenoll.io" className="text-sm text-zenoll-text-secondary hover:text-zenoll-accent transition-colors">
                    hello@zenoll.io
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-sm bg-zenoll-accent/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-zenoll-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zenoll-text mb-1">Schedule</p>
                  <a 
                    href="https://app.apollo.io/#/meet/chirag/30-min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-zenoll-text-secondary hover:text-zenoll-accent transition-colors inline-flex items-center gap-1"
                  >
                    Book a call
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-sm bg-zenoll-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-zenoll-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zenoll-text mb-1">Availability</p>
                  <p className="text-sm text-zenoll-text-secondary">
                    Mon–Fri, 9am–6pm ET
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-zenoll-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-semibold text-zenoll-text">Zenoll</span>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-zenoll-text-secondary hover:text-zenoll-text transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-zenoll-text-secondary hover:text-zenoll-text transition-colors">
                Terms of Service
              </a>
            </div>
            
            <p className="text-sm text-zenoll-text-secondary">
              © {new Date().getFullYear()} Zenoll. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
