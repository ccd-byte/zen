import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ClosingSectionProps {
  className?: string;
}

const ClosingSection = ({ className = '' }: ClosingSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const panel = panelRef.current;
    if (!section || !image || !panel) return;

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

      scrollTl.fromTo(panel,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(image,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(panel,
        { x: 0, opacity: 1 },
        { x: '14vw', opacity: 0, ease: 'power2.in' },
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
      {/* Large Image Card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[56vw] h-[72vh] overflow-hidden rounded-sm card-shadow will-change-transform"
      >
        <img
          src="/closing_laptop.jpg"
          alt="Working on laptop"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right CTA Panel */}
      <div
        ref={panelRef}
        className="absolute left-[64vw] top-[14vh] w-[30vw] h-[72vh] bg-zenoll-bg-secondary border border-zenoll-border rounded-sm p-10 flex flex-col justify-center will-change-transform"
      >
        <h2 className="font-display text-display-3 font-semibold text-zenoll-text mb-6">
          Let's build your <span className="text-zenoll-accent">next chapter.</span>
        </h2>
        <p className="text-base text-zenoll-text-secondary leading-relaxed mb-10">
          Tell us what you're selling and who you're targeting. We'll map a system that fits.
        </p>
        
        <div className="space-y-4">
          <a
            href="https://app.apollo.io/#/meet/chirag/30-min"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group w-full justify-center"
          >
            Book a discovery call
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            onClick={() => alert('Capabilities PDF coming soon!')}
            className="btn-secondary group w-full justify-center"
          >
            <Download className="mr-2 w-4 h-4" />
            Download capabilities (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
