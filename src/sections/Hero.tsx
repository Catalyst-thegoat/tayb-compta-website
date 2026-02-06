import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, MapPin, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();
  const tileARef = useRef<HTMLDivElement>(null);
  const tileBRef = useRef<HTMLDivElement>(null);
  const tileCRef = useRef<HTMLDivElement>(null);
  const tileDRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Entrance animation
    const tiles = [
      { ref: tileARef, delay: 0.1, x: -60 },
      { ref: tileBRef, delay: 0.2, x: 60 },
      { ref: tileCRef, delay: 0.3, y: 40 },
      { ref: tileDRef, delay: 0.4, y: 40 },
    ];

    tiles.forEach(({ ref, delay, x, y }) => {
      if (ref.current) {
        ref.current.style.opacity = '0';
        ref.current.style.transform = `translate(${x || 0}vw, ${y || 0}px)`;
        
        setTimeout(() => {
          if (ref.current) {
            ref.current.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
            ref.current.style.opacity = '1';
            ref.current.style.transform = 'translate(0, 0)';
          }
        }, delay * 1000);
      }
    });

    // Headline animation
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll('.word');
      words.forEach((word, i) => {
        (word as HTMLElement).style.opacity = '0';
        (word as HTMLElement).style.transform = 'translateY(24px)';
        setTimeout(() => {
          (word as HTMLElement).style.transition = 'all 0.5s ease';
          (word as HTMLElement).style.opacity = '1';
          (word as HTMLElement).style.transform = 'translateY(0)';
        }, 500 + i * 80);
      });
    }
  }, [t]);

  const headlineWords = t('hero.headline').split(' ');

  return (
    <section className="relative min-h-screen bg-[#F6F7F9] zelij-pattern overflow-hidden pt-20 lg:pt-0">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="zelij" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M40 0L80 40L40 80L0 40L40 0z" fill="none" stroke="#1E3A5F" strokeWidth="0.5" opacity="0.1"/>
              <path d="M40 15L65 40L40 65L15 40L40 15z" fill="none" stroke="#1E3A5F" strokeWidth="0.5" opacity="0.08"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#zelij)"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 w-full py-8 lg:py-0">
          
          {/* Tile A - Hero Text */}
          <div
            ref={tileARef}
            className="moroccan-tile lg:col-span-6 lg:row-span-2 p-6 lg:p-10 flex flex-col justify-center"
            style={{ minHeight: '400px' }}
          >
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium">
                <Building2 className="w-4 h-4" />
                {t('hero.expert_accountant')}
              </span>
            </div>
            
            <h1
              ref={headlineRef}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101827] mb-6 leading-tight"
            >
              {headlineWords.map((word, i) => (
                <span key={i} className="word inline-block mr-3">
                  {word}
                </span>
              ))}
            </h1>
            
            <p className="text-base lg:text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              {t('hero.subheadline')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/register-company"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                {t('hero.start_registration')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/#services"
                className="btn-secondary inline-flex items-center justify-center"
              >
                {t('hero.discover_services')}
              </Link>
            </div>
          </div>

          {/* Tile B - Image */}
          <div
            ref={tileBRef}
            className="moroccan-tile lg:col-span-5 overflow-hidden"
            style={{ minHeight: '280px' }}
          >
            <img
              src="/images/hero_office.jpg"
              alt="Modern office workspace"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Tile C - CTA */}
          <div
            ref={tileCRef}
            className="moroccan-tile lg:col-span-3 p-6 flex flex-col justify-center"
            style={{ backgroundColor: '#1E3A5F' }}
          >
            <p className="text-white/80 text-sm mb-2">{t('hero.start_today')}</p>
            <Link
              to="/register-company"
              className="text-white font-semibold text-lg inline-flex items-center gap-2 hover:gap-3 transition-all"
            >
              {t('nav.register_company')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Tile D - Social Proof */}
          <div
            ref={tileDRef}
            className="moroccan-tile lg:col-span-2 p-6 flex flex-col justify-center items-center text-center"
          >
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-[#C9A227]" />
              <MapPin className="w-5 h-5 text-[#1E3A5F]" />
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              <span className="font-bold text-[#1E3A5F]">{t('hero.experience')}</span><br />
              <span className="font-bold text-[#1E3A5F]">{t('hero.cities_count')}</span><br />
              <span className="font-bold text-[#1E3A5F]">{t('hero.online_100')}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F6F7F9] to-transparent pointer-events-none" />
    </section>
  );
}
