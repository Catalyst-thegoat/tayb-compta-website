import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Building2, Crown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Pricing() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const plans = [
    {
      name: t('pricing.starter.name'),
      icon: Building2,
      description: t('pricing.starter.description'),
      price: 2999,
      period: t('pricing.per_year'),
      features: t('pricing.starter.features', { returnObjects: true }) as string[],
      cta: t('pricing.starter.cta'),
      popular: false,
    },
    {
      name: t('pricing.pro.name'),
      icon: Sparkles,
      description: t('pricing.pro.description'),
      price: 5999,
      period: t('pricing.per_year'),
      features: t('pricing.pro.features', { returnObjects: true }) as string[],
      cta: t('pricing.pro.cta'),
      popular: true,
    },
    {
      name: t('pricing.scale.name'),
      icon: Crown,
      description: t('pricing.scale.description'),
      price: 9999,
      period: t('pricing.per_year'),
      features: t('pricing.scale.features', { returnObjects: true }) as string[],
      cta: t('pricing.scale.cta'),
      popular: false,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cardsRef.current.forEach((card, i) => {
              if (card) {
                setTimeout(() => {
                  card.style.opacity = '1';
                  card.style.transform = 'translateY(0)';
                }, i * 150);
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
      id="pricing"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#EAF0F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium mb-4">
            {t('pricing.badge')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-4">
            {t('pricing.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={`moroccan-tile p-6 lg:p-8 relative opacity-0 translate-y-8 transition-all duration-700 ${
                plan.popular ? 'ring-2 ring-[#1E3A5F]' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#1E3A5F] text-white text-sm font-medium rounded-full">
                  {t('pricing.popular')}
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                  plan.popular ? 'bg-[#1E3A5F]' : 'bg-[#1E3A5F]/10'
                }`}>
                  <plan.icon className={`w-7 h-7 ${plan.popular ? 'text-white' : 'text-[#1E3A5F]'}`} />
                </div>
                <h3 className="text-2xl font-bold text-[#101827] mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-600">{plan.description}</p>
              </div>

              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-[#1E3A5F]">{plan.price.toLocaleString()}</span>
                  <span className="text-gray-500">{t('pricing.currency')}</span>
                </div>
                <span className="text-sm text-gray-500">{plan.period}</span>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/register-company"
                className={`block w-full text-center py-3 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? 'bg-[#1E3A5F] text-white hover:bg-[#16304D]'
                    : 'bg-gray-100 text-[#1E3A5F] hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-gray-500 mt-8">
          {t('pricing.note')}
        </p>
      </div>
    </section>
  );
}
