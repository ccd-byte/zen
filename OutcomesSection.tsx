import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, Database, Zap, BarChart3, Users, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface OutcomesSectionProps {
  className?: string;
}

const OutcomesSection = ({ className = '' }: OutcomesSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const outcomes = [
    {
      icon: MessageSquare,
      title: 'More conversations',
      description: 'Higher reply rates with messaging that matches buyer context.'
    },
    {
      icon: Database,
      title: 'Cleaner data',
      description: 'Target lists, enrichment, and CRM hygiene—maintained weekly.'
    },
    {
      icon: Zap,
      title: 'Faster iterations',
      description: 'Weekly tests on angles, subject lines, and sequencing.'
    },
    {
      icon: BarChart3,
      title: 'Clear reporting',
      description: 'Pipeline-led metrics, not vanity activity counts.'
    },
    {
      icon: Users,
      title: 'Aligned teams',
      description: 'Sales and marketing working from the same playbook.'
    },
    {
      icon: TrendingUp,
      title: 'Scalable process',
      description: 'A system that improves as you grow, not resets every quarter.'
    }
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const grid = gridRef.current;
    if (!section || !heading || !grid) return;

    const tiles = grid.querySelectorAll('.outcome-tile');

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(heading,
        { x: '-16vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      tiles.forEach((tile, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        const staggerDelay = row * 0.04 + col * 0.02;
        
        scrollTl.fromTo(tile,
          { y: '45vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          staggerDelay
        );
      });

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(heading,
        { x: 0, opacity: 1 },
        { x: '-8vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      tiles.forEach((tile, i) => {
        scrollTl.fromTo(tile,
          { y: 0, opacity: 1 },
          { y: '-28vh', opacity: 0, ease: 'power2.in' },
          0.7 + i * 0.01
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned ${className}`}
    >
      {/* Left Heading Block */}
      <div
        ref={headingRef}
        className="absolute left-[6vw] top-[14vh] w-[30vw] will-change-transform"
      >
        <span className="label-mono block mb-4">OUTCOMES</span>
        <h2 className="font-display text-display-2 font-semibold text-zenoll-text">
          What changes when outbound becomes a <span className="text-zenoll-accent">system.</span>
        </h2>
      </div>

      {/* 6 Outcome Tiles */}
      <div
        ref={gridRef}
        className="absolute left-[40vw] top-[14vh] w-[54vw] h-[72vh]"
      >
        <div className="grid grid-cols-3 gap-x-[2.2vw] gap-y-[3vh] h-full">
          {outcomes.map((outcome) => {
            const Icon = outcome.icon;
            return (
              <div
                key={outcome.title}
                className="outcome-tile bg-zenoll-bg-secondary border border-zenoll-border rounded-sm p-6 flex flex-col will-change-transform"
              >
                <div className="w-10 h-10 rounded-sm bg-zenoll-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-zenoll-accent" />
                </div>
                <h3 className="font-display text-lg font-semibold text-zenoll-text mb-2">
                  {outcome.title}
                </h3>
                <p className="text-sm text-zenoll-text-secondary leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OutcomesSection;
