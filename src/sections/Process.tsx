import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, FileText, FolderCheck, BadgeCheck, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Process() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      number: '01',
      icon: Search,
      title: t('process.steps.1.title'),
      description: t('process.steps.1.description'),
      duration: '1 ' + t('process.badge'), // Just a placeholder, ideally add 'day' to locale
    },
    {
      number: '02',
      icon: FileText,
      title: t('process.steps.2.title'),
      description: t('process.steps.2.description'),
      duration: '2-3 ' + t('process.badge'),
    },
    {
      number: '03',
      icon: FolderCheck,
      title: t('process.steps.3.title'),
      description: t('process.steps.3.description'),
      duration: '3-5 ' + t('process.badge'),
    },
    {
      number: '04',
      icon: BadgeCheck,
      title: t('process.steps.3.title'), // Reusing step 3 title or similar if 4 steps not explicitly mapped
      description: t('process.steps.3.description'),
      duration: '5-7 ' + t('process.badge'),
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate line
            if (lineRef.current) {
              lineRef.current.style.transform = 'scaleY(1)';
            }
            // Animate steps
            stepsRef.current.forEach((step, i) => {
              if (step) {
                setTimeout(() => {
                  step.style.opacity = '1';
                  step.style.transform = 'translateY(0)';
                }, i * 200);
              }
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#EAF0F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium mb-4">
            {t('process.badge')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-4">
            {t('process.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('process.subtitle')}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line (desktop) */}
          <div
            ref={lineRef}
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#1E3A5F]/20 origin-top transition-transform duration-1000"
            style={{ transform: 'scaleY(0)' }}
          />

          {/* Steps */}
          <div className="space-y-8 lg:space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                ref={(el) => { stepsRef.current[index] = el; }}
                className={`relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center opacity-0 translate-y-8 transition-all duration-600 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="moroccan-tile moroccan-tile-sm p-6 lg:p-8 relative">
                    {/* Step Number */}
                    <div className="absolute -top-4 -left-2 lg:-left-4 w-12 h-12 rounded-full bg-[#1E3A5F] flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {step.number}
                    </div>
                    
                    <div className="pt-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center">
                          <step.icon className="w-5 h-5 text-[#1E3A5F]" />
                        </div>
                        <span className="text-sm text-[#C9A227] font-medium">{step.duration}</span>
                      </div>
                      <h3 className="text-xl font-bold text-[#101827] mb-2">{step.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className={`hidden lg:block ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {/* Center dot */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#1E3A5F] border-4 border-white shadow-md hidden lg:block" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 lg:mt-16 text-center">
          <Link
            to="/register-company"
            className="btn-primary inline-flex items-center gap-2"
          >
            {t('register.submit')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
