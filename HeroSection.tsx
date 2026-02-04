import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const cta = ctaRef.current;
    const trust = trustRef.current;

    if (!section || !image || !content || !label || !headline || !body || !cta || !trust) return;

    const ctx = gsap.context(() => {
      // Set initial states for entrance animation
      gsap.set(image, { x: '-60vw', opacity: 0, scale: 1.03 });
      gsap.set(label, { x: '8vw', opacity: 0 });
      gsap.set(headline.querySelectorAll('.headline-line'), { y: 40, opacity: 0 });
      gsap.set(body, { y: 24, opacity: 0 });
      gsap.set(cta, { y: 24, opacity: 0 });
      gsap.set(trust, { y: 16, opacity: 0 });

      // Auto-play entrance animation on load
      const introTl = gsap.timeline({ delay: 0.3 });
      
      introTl.to(image, {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1.0,
        ease: 'power3.out'
      });
      
      introTl.to(label, {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.6');
      
      introTl.to(headline.querySelectorAll('.headline-line'), {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out'
      }, '-=0.4');
      
      introTl.to(body, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.3');
      
      introTl.to(cta, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.4');
      
      introTl.to(trust, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.3');

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.to([image, content], { opacity: 1, x: 0, duration: 0.3 });
          }
        }
      });

      // ENTRANCE (0-30%): Hold at settle state (entrance already done on load)
      // SETTLE (30-70%): Static
      // EXIT (70-100%): Elements exit
      scrollTl.fromTo(content, 
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(image,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToPricing = () => {
    const element = document.querySelector('#pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`section-pinned ${className}`}
    >
      {/* Hero Image Card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[40vw] h-[72vh] overflow-hidden rounded-sm card-shadow will-change-transform"
      >
        <img
          src="/hero_portrait.jpg"
          alt="Professional portrait"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content Group */}
      <div
        ref={contentRef}
        className="absolute left-[54vw] top-[22vh] w-[40vw] will-change-transform"
      >
        {/* Micro label */}
        <div ref={labelRef} className="mb-6">
          <span className="label-mono">ZENOLL</span>
          <div className="w-[72px] h-[2px] bg-zenoll-accent mt-2" />
        </div>

        {/* Headline */}
        <h1 ref={headlineRef} className="font-display text-display-1 font-semibold text-zenoll-text mb-8">
          <span className="headline-line block">Outbound is a system.</span>
          <span className="headline-line block mt-2">We <span className="text-zenoll-accent">build</span> it.</span>
        </h1>

        {/* Body */}
        <p ref={bodyRef} className="text-base text-zenoll-text-secondary leading-relaxed max-w-md mb-10">
          Zenoll designs and operates outbound systems for B2B teams selling high-ticket offers. 
          Strategy, messaging, and execution—managed as one coherent engine.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap gap-4 mb-8">
          <a
            href="https://app.apollo.io/#/meet/chirag/30-min"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group"
          >
            Book a discovery call
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button onClick={scrollToPricing} className="btn-secondary">
            See pricing
          </button>
        </div>

        {/* Trust line */}
        <div ref={trustRef} className="flex items-center gap-2 text-sm text-zenoll-text-secondary">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span>Apollo.io Partner</span>
          <span className="mx-2">•</span>
          <span>2-week onboarding</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
