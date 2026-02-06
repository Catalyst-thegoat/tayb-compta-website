import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Calendar, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const leftTileRef = useRef<HTMLDivElement>(null);
  const rightTileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (leftTileRef.current) {
              leftTileRef.current.style.opacity = '1';
              leftTileRef.current.style.transform = 'translateY(0)';
            }
            if (rightTileRef.current) {
              rightTileRef.current.style.opacity = '1';
              rightTileRef.current.style.transform = 'translateY(0)';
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          {/* Left Tile - Portrait */}
          <div
            ref={leftTileRef}
            className="moroccan-tile overflow-hidden opacity-0 translate-y-8 transition-all duration-700"
            style={{ minHeight: '500px' }}
          >
            <img
              src="/images/founder_portrait.jpg"
              alt="Tayb Bouchra - Fondatrice"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Tile - Content */}
          <div
            ref={rightTileRef}
            className="moroccan-tile p-8 lg:p-12 opacity-0 translate-y-8 transition-all duration-700 delay-200"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              {t('about.title')}
            </span>
            
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-6 leading-tight">
              {t('about.title')} <br />
              <span className="text-[#1E3A5F]">Tayb Bouchra</span>
            </h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {t('about.subtitle')}
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              {t('about.mission.text')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 rounded-xl bg-[#EAF0F6]">
                <Calendar className="w-5 h-5 text-[#1E3A5F] mx-auto mb-2" />
                <p className="text-xl font-bold text-[#1E3A5F]">20+</p>
                <p className="text-xs text-gray-600">{t('hero.experience')}</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-[#EAF0F6]">
                <Users className="w-5 h-5 text-[#1E3A5F] mx-auto mb-2" />
                <p className="text-xl font-bold text-[#1E3A5F]">500+</p>
                <p className="text-xs text-gray-600">{t('testimonials.badge')}</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-[#EAF0F6]">
                <Award className="w-5 h-5 text-[#C9A227] mx-auto mb-2" />
                <p className="text-xl font-bold text-[#1E3A5F]">5</p>
                <p className="text-xs text-gray-600">{t('cities.badge')}</p>
              </div>
            </div>
            
            <Link
              to="/contact"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              {t('contact.title')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
