import { useEffect, useRef } from 'react';
import { Cpu, Globe, Shield, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Partners() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const leftTileRef = useRef<HTMLDivElement>(null);
  const rightTileRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<(HTMLDivElement | null)[]>([]);

  const partners = [
    { name: 'cortex-v.com', icon: Cpu, description: 'Agents IA intelligents' },
    { name: 'Hébergement sécurisé', icon: Shield, description: 'SSL & Backup quotidien' },
    { name: 'SEO de base', icon: Globe, description: 'Référencement optimisé' },
    { name: 'Automatisation', icon: Zap, description: 'Workflows intelligents' },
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
            chipsRef.current.forEach((chip, i) => {
              if (chip) {
                setTimeout(() => {
                  chip.style.opacity = '1';
                  chip.style.transform = 'scale(1)';
                }, 400 + i * 100);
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
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#EAF0F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          {/* Left Tile - Image */}
          <div
            ref={leftTileRef}
            className="moroccan-tile overflow-hidden opacity-0 -translate-x-12 transition-all duration-700"
            style={{ minHeight: '400px' }}
          >
            <img
              src="/images/partner_tech.jpg"
              alt="Technology partnership"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Tile - Content */}
          <div
            ref={rightTileRef}
            className="moroccan-tile p-8 lg:p-12 opacity-0 translate-x-12 transition-all duration-700"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A227]/10 text-[#C9A227] text-sm font-medium mb-6">
              <Cpu className="w-4 h-4" />
              {t('partners.title')}
            </span>
            
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-6 leading-tight">
              Des outils modernes<br />
              <span className="text-[#1E3A5F]">pour votre entreprise</span>
            </h2>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Selon votre forfait, bénéficiez d'un site web ou d'une app métier, 
              et intégrez des agents IA avec notre partenaire{' '}
              <a 
                href="https://cortex-v.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#1E3A5F] font-semibold hover:underline"
              >
                cortex-v.com
              </a>.
            </p>

            {/* Partner Chips */}
            <div className="grid grid-cols-2 gap-3">
              {partners.map((partner, i) => (
                <div
                  key={partner.name}
                  ref={(el) => { chipsRef.current[i] = el; }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#F6F7F9] border border-gray-100 opacity-0 scale-90 transition-all duration-500"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0">
                    <partner.icon className="w-5 h-5 text-[#1E3A5F]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[#101827]">{partner.name}</p>
                    <p className="text-xs text-gray-500">{partner.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
