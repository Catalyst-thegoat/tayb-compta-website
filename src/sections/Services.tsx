import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Calculator, MapPin, Lightbulb, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Services() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);

  const services = [
    {
      icon: Building2,
      title: t('services.items.creation.title'),
      description: t('services.items.creation.description'),
      color: '#1E3A5F',
    },
    {
      icon: Calculator,
      title: t('services.items.accounting.title'),
      description: t('services.items.accounting.description'),
      color: '#C9A227',
    },
    {
      icon: MapPin,
      title: t('services.items.virtual_office.title'),
      description: t('services.items.virtual_office.description'),
      color: '#1E3A5F',
    },
    {
      icon: Lightbulb,
      title: t('services.items.advisory.title'),
      description: t('services.items.advisory.description'),
      color: '#C9A227',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tilesRef.current.forEach((tile, i) => {
              if (tile) {
                setTimeout(() => {
                  tile.style.opacity = '1';
                  tile.style.transform = 'translateY(0)';
                }, i * 100);
              }
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#F6F7F9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium mb-4">
            {t('services.badge')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-4">
            {t('services.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Left Column - Service Cards */}
          <div className="lg:col-span-4 space-y-4">
            {services.slice(0, 2).map((service, i) => (
              <div
                key={service.title}
                ref={(el) => { tilesRef.current[i] = el; }}
                className="moroccan-tile moroccan-tile-sm p-6 lg:p-8 opacity-0 translate-y-8 transition-all duration-600"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <service.icon className="w-6 h-6" style={{ color: service.color }} />
                </div>
                <h3 className="text-xl font-bold text-[#101827] mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Center - Image */}
          <div
            ref={(el) => { tilesRef.current[2] = el; }}
            className="lg:col-span-4 moroccan-tile overflow-hidden opacity-0 translate-y-8 transition-all duration-600"
            style={{ minHeight: '400px' }}
          >
            <img
              src="/images/services_meeting.jpg"
              alt="Professional business meeting"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column - Service Cards */}
          <div className="lg:col-span-4 space-y-4">
            {services.slice(2, 4).map((service, i) => (
              <div
                key={service.title}
                ref={(el) => { tilesRef.current[i + 3] = el; }}
                className="moroccan-tile moroccan-tile-sm p-6 lg:p-8 opacity-0 translate-y-8 transition-all duration-600"
                style={{ transitionDelay: `${(i + 3) * 100}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <service.icon className="w-6 h-6" style={{ color: service.color }} />
                </div>
                <h3 className="text-xl font-bold text-[#101827] mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/register-company"
            className="btn-primary inline-flex items-center gap-2"
          >
            {t('services.view_packages')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
