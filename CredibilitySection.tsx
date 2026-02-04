import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CredibilitySectionProps {
  className?: string;
}

const CredibilitySection = ({ className = '' }: CredibilitySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const headline = headlineRef.current;
    const cta = ctaRef.current;
    if (!section || !image || !headline || !cta) return;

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
      scrollTl.fromTo(image,
        { y: '60vh', scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(headline,
        { y: '18vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(cta,
        { x: '10vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.12
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(image,
        { y: 0, scale: 1, opacity: 1 },
        { y: '-40vh', scale: 0.96, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(headline,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(cta,
        { x: 0, opacity: 1 },
        { x: '6vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned ${className}`}
    >
      {/* Center Image Card */}
      <div
        ref={imageRef}
        className="absolute left-[18vw] top-[12vh] w-[64vw] h-[52vh] overflow-hidden rounded-sm card-shadow will-change-transform"
      >
        <img
          src="/credibility_handshake.jpg"
          alt="Professional handshake"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[18vw] top-[70vh] w-[64vw] font-display text-display-2 font-semibold text-zenoll-text text-center will-change-transform"
      >
        We're a safe pair of hands for <span className="text-zenoll-accent">high-stakes deals.</span>
      </h2>

      {/* CTA */}
      <a
        ref={ctaRef}
        href="https://app.apollo.io/#/meet/chirag/30-min"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-[6vw] bottom-[8vh] btn-secondary group will-change-transform"
      >
        Request a proposal
        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
      </a>
    </section>
  );
};

export default CredibilitySection;
