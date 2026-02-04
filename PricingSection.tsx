import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PricingSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const pricingTiers = [
    {
      name: 'Outbound System Foundation',
      description: 'For teams that want a properly designed outbound system they can run internally—without guessing.',
      price: 'AED 3,000',
      priceNote: 'fixed engagement',
      duration: '2–4 weeks',
      format: 'Hands-on build with working sessions',
      outcome: 'A live outbound system ready to operate',
      features: [
        'ICP and buyer-level targeting design',
        'Apollo environment setup and data structure',
        'Sequencing strategy across channels',
        'Message architecture (not volume copywriting)',
        'Tracking logic tied to pipeline, not activity'
      ],
      cta: 'Start a Conversation',
      highlighted: false
    },
    {
      name: 'Outbound Operations Partner',
      description: 'For founders and sales leaders who want outbound to behave like a revenue function—not a campaign.',
      price: 'AED 10,000',
      priceNote: 'per month',
      duration: 'Month-to-month partnership',
      format: 'Limited partner slots',
      outcome: 'Shared ownership of outbound performance',
      features: [
        'ICP and targeting decisions',
        'Positioning and message architecture',
        'Sequencing across channels',
        'Daily execution oversight',
        'Reply and conversation management',
        'Weekly performance review and system improvement'
      ],
      cta: 'Start a Conversation',
      highlighted: true
    },
    {
      name: 'Outbound Leadership Partner',
      description: 'For founders where outbound is a board-level growth lever—not a channel experiment.',
      price: 'AED 25,000',
      priceNote: 'per month',
      duration: 'Minimum 3-month commitment',
      format: 'Very limited partner slots',
      outcome: 'Direct leadership-level involvement',
      features: [
        'Direct founder-to-founder working relationship',
        'Ownership of outbound strategy decisions',
        'ICP and market focus governance',
        'Message direction aligned with revenue strategy',
        'Ongoing system-level improvements',
        'Tight feedback loops between sales conversations and leadership decisions'
      ],
      cta: 'Start a Conversation',
      highlighted: false
    }
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const cardElements = cards.querySelectorAll('.pricing-card');

    const ctx = gsap.context(() => {
      cardElements.forEach((card, i) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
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
      id="pricing"
      className="section-flowing py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-mono block mb-4">ENGAGEMENT MODELS</span>
          <h2 className="font-display text-display-2 font-semibold text-zenoll-text mb-4">
            Three ways to work with <span className="text-zenoll-accent">Zenoll</span>
          </h2>
          <p className="text-base text-zenoll-text-secondary leading-relaxed">
            Depending on whether you want a system built, a system operated, or leadership-level ownership.
          </p>
        </div>

        {/* Pricing Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`pricing-card rounded-sm p-8 flex flex-col will-change-transform ${
                tier.highlighted
                  ? 'bg-zenoll-accent/5 border-2 border-zenoll-accent'
                  : 'bg-zenoll-bg border border-zenoll-border'
              }`}
            >
              {/* Tier Name */}
              <h3 className="font-display text-xl font-semibold text-zenoll-text mb-3">
                {tier.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-zenoll-text-secondary leading-relaxed mb-6">
                {tier.description}
              </p>

              {/* Engagement Structure */}
              <div className="space-y-2 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-zenoll-text-secondary">Duration:</span>
                  <span className="text-zenoll-text">{tier.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zenoll-text-secondary">Format:</span>
                  <span className="text-zenoll-text">{tier.format}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zenoll-text-secondary">Outcome:</span>
                  <span className="text-zenoll-text">{tier.outcome}</span>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold text-zenoll-text">
                    {tier.price}
                  </span>
                  <span className="text-sm text-zenoll-text-secondary">{tier.priceNote}</span>
                </div>
              </div>

              {/* Features */}
              <div className="flex-1 mb-8">
                <p className="text-xs font-mono uppercase tracking-wider text-zenoll-text-secondary mb-4">
                  This includes:
                </p>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-zenoll-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-zenoll-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <a
                href="https://app.apollo.io/#/meet/chirag/30-min"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  tier.highlighted
                    ? 'bg-zenoll-accent text-zenoll-bg hover:bg-zenoll-accent/90'
                    : 'bg-transparent text-zenoll-text border border-zenoll-border hover:bg-zenoll-text/5'
                }`}
              >
                {tier.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-zenoll-text-secondary">
            We work with a limited number of partners.{' '}
            <span className="text-zenoll-accent">Fit matters more than volume.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
