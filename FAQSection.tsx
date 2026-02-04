import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FAQSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const faqsRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Do you require long-term contracts?',
      answer: 'Our Operations and Leadership partnerships are month-to-month. We believe in earning your business every month. The Foundation engagement is a one-time build with a fixed scope and timeline.'
    },
    {
      question: 'How long until we see results?',
      answer: 'Most partners see initial conversations within 2-3 weeks of launch. Meaningful pipeline development typically occurs within 4-6 weeks. We set clear expectations during onboarding and report on leading indicators weekly.'
    },
    {
      question: 'What tools do you work with?',
      answer: 'We are an Apollo.io partner and primarily work with Apollo for data and sequencing. We also integrate with Salesforce, HubSpot, Pipedrive, and other major CRMs. We adapt to your existing stack where possible.'
    },
    {
      question: 'Who creates the messaging?',
      answer: 'We co-create messaging with you. You bring the deep product knowledge; we bring the outbound expertise. The result is messaging that sounds like your team wrote it, not a generic agency template.'
    },
    {
      question: 'How do you handle compliance?',
      answer: 'We follow GDPR, CCPA, and CAN-SPAM guidelines. All outreach includes clear unsubscribe options, and we maintain suppression lists. We can adapt to your specific compliance requirements.'
    },
    {
      question: 'Can you integrate with our CRM?',
      answer: 'Yes. We integrate with Salesforce, HubSpot, Pipedrive, Close, and most major CRMs. We ensure data flows bidirectionally so your sales team has full context on every lead.'
    },
    {
      question: 'What makes Zenoll different from other agencies?',
      answer: 'We are operators, not just advisors. We take shared ownership of results, not just activity. Our model is built for B2B companies selling high-ticket offers where conversation quality matters more than volume.'
    },
    {
      question: 'How many partners do you work with at a time?',
      answer: 'We intentionally limit our partner slots to ensure quality execution. This allows us to stay directly involved in strategy and maintain the weekly iteration loops that drive results.'
    }
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const faqsContainer = faqsRef.current;
    if (!section || !faqsContainer) return;

    const faqItems = faqsContainer.querySelectorAll('.faq-item');

    const ctx = gsap.context(() => {
      faqItems.forEach((item) => {
        gsap.fromTo(item,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="section-flowing py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 max-w-7xl mx-auto">
          {/* Left Column - Heading */}
          <div className="lg:w-[30vw]">
            <span className="label-mono block mb-4">FAQ</span>
            <h2 className="font-display text-display-2 font-semibold text-zenoll-text mb-6">
              Common <span className="text-zenoll-accent">questions</span>
            </h2>
            <p className="text-base text-zenoll-text-secondary leading-relaxed">
              Everything you need to know about working with Zenoll. Can't find what you're looking for? Reach out directly.
            </p>
          </div>

          {/* Right Column - FAQ Items */}
          <div ref={faqsRef} className="lg:w-[50vw] space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="faq-item bg-zenoll-bg border border-zenoll-border rounded-sm overflow-hidden will-change-transform"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-display text-base font-medium text-zenoll-text pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-zenoll-text-secondary flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'pb-5 max-h-96' : 'max-h-0'
                  }`}
                >
                  <p className="text-sm text-zenoll-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
