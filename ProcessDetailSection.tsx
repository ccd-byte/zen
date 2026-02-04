import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Settings, Rocket, RefreshCw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ProcessDetailSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Discovery',
      description: 'ICP, positioning, and data requirements. We map your ideal customer profile with surgical precision.'
    },
    {
      number: '02',
      icon: Settings,
      title: 'System Build',
      description: 'Sequences, creative assets, and CRM setup. Every touchpoint engineered for conversion.'
    },
    {
      number: '03',
      icon: Rocket,
      title: 'Launch',
      description: 'Controlled rollout with daily monitoring. We watch every metric and optimize in real-time.'
    },
    {
      number: '04',
      icon: RefreshCw,
      title: 'Iterate',
      description: 'Weekly reviews, A/B tests, and targeting refinements. Continuous improvement is our mantra.'
    }
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stepsContainer = stepsRef.current;
    if (!section || !stepsContainer) return;

    const stepElements = stepsContainer.querySelectorAll('.process-step');

    const ctx = gsap.context(() => {
      stepElements.forEach((step) => {
        gsap.fromTo(step,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process-detail"
      className="section-flowing py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Left Column - Sticky Heading */}
          <div className="lg:w-[34vw] lg:sticky lg:top-32 lg:self-start">
            <span className="label-mono block mb-4">THE STEPS</span>
            <h2 className="font-display text-display-2 font-semibold text-zenoll-text mb-6">
              How we build your <span className="text-zenoll-accent">outbound system</span>
            </h2>
            <p className="text-base text-zenoll-text-secondary leading-relaxed">
              A proven methodology that transforms outbound from chaotic activity into a predictable revenue engine.
            </p>
          </div>

          {/* Right Column - Steps */}
          <div ref={stepsRef} className="lg:w-[50vw] space-y-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="process-step bg-zenoll-bg border border-zenoll-border rounded-sm p-8 flex gap-6 will-change-transform"
                >
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <span className="font-mono text-4xl font-medium text-zenoll-accent/30">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-sm bg-zenoll-accent/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-zenoll-accent" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-zenoll-text">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-zenoll-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessDetailSection;
