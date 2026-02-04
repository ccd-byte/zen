import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PartnershipSectionProps {
  className?: string;
}

const PartnershipSection = ({ className = '' }: PartnershipSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    if (!section || !image || !content) return;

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
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(content,
        { x: '30vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(image,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(content,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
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
      {/* Wide Image Card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[16vh] w-[52vw] h-[60vh] overflow-hidden rounded-sm card-shadow will-change-transform"
      >
        <img
          src="/outcomes_meeting.jpg"
          alt="Team collaboration"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content */}
      <div
        ref={contentRef}
        className="absolute left-[62vw] top-[22vh] w-[32vw] will-change-transform"
      >
        <span className="label-mono block mb-4">PARTNERSHIP</span>
        <h2 className="font-display text-display-2 font-semibold text-zenoll-text mb-6">
          We're in your corner—<span className="text-zenoll-accent">every week.</span>
        </h2>
        <p className="text-base text-zenoll-text-secondary leading-relaxed mb-8">
          Weekly standups, shared dashboards, and direct access. No black boxes.
        </p>
        <a
          href="https://app.apollo.io/#/meet/chirag/30-min"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary group inline-flex"
        >
          Meet the team
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
};

export default PartnershipSection;
