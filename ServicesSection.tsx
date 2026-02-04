import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  className?: string;
}

const ServicesSection = ({ className = '' }: ServicesSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: 'Outbound Systems',
      description: 'ICP definition, targeting, sequencing, and messaging—built to stay consistent.',
      image: '/service_outbound.jpg'
    },
    {
      title: 'Sales Creative',
      description: 'Emails, LinkedIn, and video scripts that sound like your team, not a template.',
      image: '/service_creative.jpg'
    },
    {
      title: 'Revenue Operations',
      description: 'CRM hygiene, reporting, and iteration loops that improve conversion over time.',
      image: '/service_ops.jpg'
    }
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;
    if (!section || !heading || !cards) return;

    const cardElements = cards.querySelectorAll('.service-card');
    const cardImages = cards.querySelectorAll('.card-image');
    const cardTexts = cards.querySelectorAll('.card-text');

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(heading,
        { x: '-18vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      cardImages.forEach((img, i) => {
        scrollTl.fromTo(img,
          { y: '40vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          i * 0.03
        );
      });

      cardTexts.forEach((text, i) => {
        scrollTl.fromTo(text,
          { y: '35vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.05 + i * 0.03
        );
      });

      // SETTLE (30-70%): Static - no animations

      // EXIT (70-100%)
      scrollTl.fromTo(heading,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      cardElements.forEach((card, i) => {
        scrollTl.fromTo(card,
          { y: 0, opacity: 1 },
          { y: '-22vh', opacity: 0, ease: 'power2.in' },
          0.7 + i * 0.02
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`section-pinned ${className}`}
    >
      {/* Left Heading Block */}
      <div
        ref={headingRef}
        className="absolute left-[6vw] top-[14vh] w-[34vw] will-change-transform"
      >
        <span className="label-mono block mb-4">SERVICES</span>
        <h2 className="font-display text-display-2 font-semibold text-zenoll-text">
          Strategy, creative, and execution—<span className="text-zenoll-accent">under one roof.</span>
        </h2>
      </div>

      {/* Three Service Cards */}
      <div
        ref={cardsRef}
        className="absolute left-[44vw] top-[14vh] w-[50vw] h-[72vh]"
      >
        <div className="relative w-full h-full">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card absolute will-change-transform"
              style={{
                left: `${index * 34}%`,
                width: '18vw',
                height: '72vh',
              }}
            >
              {/* Card Image Strip */}
              <div className="card-image w-full h-[40%] overflow-hidden rounded-t-sm">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Card Text Block */}
              <div className="card-text w-full h-[60%] bg-zenoll-bg-secondary p-6 rounded-b-sm border border-zenoll-border">
                <h3 className="font-display text-xl font-semibold text-zenoll-text mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-zenoll-text-secondary leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
