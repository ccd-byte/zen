import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SupportSectionProps {
  className?: string;
}

const SupportSection = ({ className = '' }: SupportSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    if (!section || !bg || !content) return;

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
      scrollTl.fromTo(bg,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(content,
        { x: '-20vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(bg,
        { scale: 1, opacity: 1 },
        { scale: 1.04, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(content,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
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
      {/* Full-bleed Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/support_portrait.jpg"
          alt="Support team"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-zenoll-bg/90 via-zenoll-bg/60 to-transparent" />
      </div>

      {/* Left Content Panel */}
      <div
        ref={contentRef}
        className="absolute left-[6vw] top-[22vh] w-[40vw] will-change-transform"
      >
        <span className="label-mono block mb-4">SUPPORT</span>
        <h2 className="font-display text-display-2 font-semibold text-zenoll-text mb-6">
          We'll be with you <span className="text-zenoll-accent">every step</span> of the way.
        </h2>
        <p className="text-base text-zenoll-text-secondary leading-relaxed mb-8">
          Direct access, clear updates, and honest feedback—so you're never guessing.
        </p>
        <a
          href="https://app.apollo.io/#/meet/chirag/30-min"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary group inline-flex"
        >
          Book a call
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
};

export default SupportSection;
