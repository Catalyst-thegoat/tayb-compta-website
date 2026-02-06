import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Clock, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function WhySection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const leftTileRef = useRef<HTMLDivElement>(null);
  const rightTileRef = useRef<HTMLDivElement>(null);

  const stats = [
    { icon: Award, value: '+20', label: t('hero.experience') },
    { icon: Users, value: '500+', label: t('why.items.expertise.title') }, // Using approximate mapping or generic
    { icon: Clock, value: '48h', label: t('why.items.speed.title') },
    { icon: Shield, value: '100%', label: t('why.items.digital.title') },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (leftTileRef.current) {
              leftTileRef.current.style.opacity = '1';
              leftTileRef.current.style.transform = 'translateX(0)';
            }
            if (rightTileRef.current) {
              rightTileRef.current.style.opacity = '1';
              rightTileRef.current.style.transform = 'translateX(0)';
            }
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
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#F6F7F9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Tile - Content */}
          <div
            ref={leftTileRef}
            className="moroccan-tile p-8 lg:p-12 flex flex-col justify-center opacity-0 -translate-x-12 transition-all duration-700"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A227]/10 text-[#C9A227] text-sm font-medium mb-6 w-fit">
              <Award className="w-4 h-4" />
              {t('why.badge')}
            </span>
            
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-6 leading-tight">
              {t('why.title')}
            </h2>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              {t('why.subtitle')}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-xl bg-[#EAF0F6]">
                  <stat.icon className="w-6 h-6 text-[#1E3A5F] mx-auto mb-2" />
                  <p className="text-2xl font-bold text-[#1E3A5F]">{stat.value}</p>
                  <p className="text-xs text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
            
            <Link
              to="/contact"
              className="btn-primary inline-flex items-center gap-2 w-fit"
            >
              {t('contact.title')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Tile - Image */}
          <div
            ref={rightTileRef}
            className="moroccan-tile overflow-hidden opacity-0 translate-x-12 transition-all duration-700"
            style={{ minHeight: '500px' }}
          >
            <img
              src="/images/why_team.jpg"
              alt="Professional team consultation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
