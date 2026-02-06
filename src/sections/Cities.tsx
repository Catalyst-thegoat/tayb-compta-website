import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Cities() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const cities = [
    {
      name: t('cities.casablanca.name'),
      image: '/images/city_casablanca.jpg',
      description: t('cities.casablanca.description'),
      size: 'large',
    },
    {
      name: t('cities.rabat.name'),
      image: '/images/city_rabat.jpg',
      description: t('cities.rabat.description'),
      size: 'medium',
    },
    {
      name: t('cities.marrakech.name'),
      image: '/images/city_marrakech.jpg',
      description: t('cities.marrakech.description'),
      size: 'medium',
    },
    {
      name: t('cities.tangier.name'),
      image: '/images/city_tangier.jpg',
      description: t('cities.tangier.description'),
      size: 'small',
    },
    {
      name: t('cities.essaouira.name'),
      image: '/images/city_essaouira.jpg',
      description: t('cities.essaouira.description'),
      size: 'small',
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
      id="cities"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#EAF0F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" />
            {t('cities.badge')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-4">
            {t('cities.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('cities.subtitle')}
          </p>
        </div>

        {/* Cities Mosaic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {/* Casablanca - Large */}
          <div
            ref={(el) => { cardsRef.current[0] = el; }}
            className="md:col-span-2 lg:col-span-2 lg:row-span-2 moroccan-tile overflow-hidden relative group cursor-pointer opacity-0 translate-y-8 transition-all duration-700"
            style={{ minHeight: '400px' }}
          >
            <img
              src={cities[0].image}
              alt={cities[0].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">{cities[0].name}</h3>
              <p className="text-white/80">{cities[0].description}</p>
            </div>
          </div>

          {/* Rabat */}
          <div
            ref={(el) => { cardsRef.current[1] = el; }}
            className="moroccan-tile overflow-hidden relative group cursor-pointer opacity-0 translate-y-8 transition-all duration-700"
            style={{ minHeight: '190px' }}
          >
            <img
              src={cities[1].image}
              alt={cities[1].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="text-xl font-bold text-white mb-1">{cities[1].name}</h3>
              <p className="text-white/80 text-sm">{cities[1].description}</p>
            </div>
          </div>

          {/* Marrakech */}
          <div
            ref={(el) => { cardsRef.current[2] = el; }}
            className="moroccan-tile overflow-hidden relative group cursor-pointer opacity-0 translate-y-8 transition-all duration-700"
            style={{ minHeight: '190px' }}
          >
            <img
              src={cities[2].image}
              alt={cities[2].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="text-xl font-bold text-white mb-1">{cities[2].name}</h3>
              <p className="text-white/80 text-sm">{cities[2].description}</p>
            </div>
          </div>

          {/* Tangier */}
          <div
            ref={(el) => { cardsRef.current[3] = el; }}
            className="moroccan-tile overflow-hidden relative group cursor-pointer opacity-0 translate-y-8 transition-all duration-700"
            style={{ minHeight: '190px' }}
          >
            <img
              src={cities[3].image}
              alt={cities[3].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="text-xl font-bold text-white mb-1">{cities[3].name}</h3>
              <p className="text-white/80 text-sm">{cities[3].description}</p>
            </div>
          </div>

          {/* Essaouira */}
          <div
            ref={(el) => { cardsRef.current[4] = el; }}
            className="moroccan-tile overflow-hidden relative group cursor-pointer opacity-0 translate-y-8 transition-all duration-700"
            style={{ minHeight: '190px' }}
          >
            <img
              src={cities[4].image}
              alt={cities[4].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="text-xl font-bold text-white mb-1">{cities[4].name}</h3>
              <p className="text-white/80 text-sm">{cities[4].description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
