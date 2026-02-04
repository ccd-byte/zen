import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProcessIntroSectionProps {
  className?: string;
}

const ProcessIntroSection = ({ className = '' }: ProcessIntroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const topImageRef = useRef<HTMLDivElement>(null);
  const bottomImageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const topImage = topImageRef.current;
    const bottomImage = bottomImageRef.current;
    const content = contentRef.current;
    if (!section || !topImage || !bottomImage || !content) return;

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
      scrollTl.fromTo(topImage,
        { y: '-40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(bottomImage,
        { y: '40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(content,
        { x: '30vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(topImage,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(bottomImage,
        { y: 0, opacity: 1 },
        { y: '18vh', opacity: 0, ease: 'power2.in' },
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
      id="process"
      className={`section-pinned ${className}`}
    >
      {/* Top Image Card */}
      <div
        ref={topImageRef}
        className="absolute left-[6vw] top-[12vh] w-[44vw] h-[34vh] overflow-hidden rounded-sm card-shadow will-change-transform"
      >
        <img
          src="/process_workspace.jpg"
          alt="Modern workspace"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Bottom Image Card */}
      <div
        ref={bottomImageRef}
        className="absolute left-[6vw] top-[52vh] w-[44vw] h-[34vh] overflow-hidden rounded-sm card-shadow will-change-transform"
      >
        <img
          src="/process_presentation.jpg"
          alt="Team presentation"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content */}
      <div
        ref={contentRef}
        className="absolute left-[56vw] top-[22vh] w-[38vw] will-change-transform"
      >
        <span className="label-mono block mb-4">PROCESS</span>
        <h2 className="font-display text-display-2 font-semibold text-zenoll-text mb-6">
          Design → Operate → <span className="text-zenoll-accent">Optimize.</span>
        </h2>
        <p className="text-base text-zenoll-text-secondary leading-relaxed mb-8">
          We build the system with you, run it, and improve it weekly—so results compound.
        </p>
        <a
          href="#process-detail"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#process-detail')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="btn-secondary group inline-flex"
        >
          See the full process
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
};

export default ProcessIntroSection;
