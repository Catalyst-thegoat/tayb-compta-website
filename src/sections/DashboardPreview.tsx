import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Download, MessageSquare, ArrowRight, FileText, TrendingUp, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function DashboardPreview() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const leftTileRef = useRef<HTMLDivElement>(null);
  const rightTileRef = useRef<HTMLDivElement>(null);

  const features = [
    { icon: LayoutDashboard, text: t('dashboard.features.0') },
    { icon: Download, text: t('dashboard.features.1') },
    { icon: MessageSquare, text: t('dashboard.features.3') },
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          {/* Left Tile - Content */}
          <div
            ref={leftTileRef}
            className="moroccan-tile p-8 lg:p-12 opacity-0 -translate-x-12 transition-all duration-700"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium mb-6">
              <LayoutDashboard className="w-4 h-4" />
              {t('dashboard.badge')}
            </span>
            
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-6 leading-tight">
              {t('dashboard.title')}
            </h2>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              {t('dashboard.subtitle')}
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-[#1E3A5F]" />
                  </div>
                  <span className="text-gray-700">{feature.text}</span>
                </div>
              ))}
            </div>
            
            <Link
              to="/login"
              className="btn-primary inline-flex items-center gap-2"
            >
              {t('dashboard.cta')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Tile - Dashboard Mockup */}
          <div
            ref={rightTileRef}
            className="moroccan-tile overflow-hidden p-4 lg:p-6 opacity-0 translate-x-12 transition-all duration-700"
          >
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {/* Dashboard Header */}
              <div className="bg-[#1E3A5F] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-white/80 text-sm">Tableau de bord - Mon Entreprise SARL</span>
              </div>

              {/* Dashboard Content */}
              <div className="p-4 lg:p-6">
                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="bg-[#EAF0F6] rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-[#1E3A5F]" />
                      <span className="text-xs text-gray-600">Chiffre d'affaires</span>
                    </div>
                    <p className="text-lg font-bold text-[#1E3A5F]">245 000 {t('pricing.currency')}</p>
                  </div>
                  <div className="bg-[#EAF0F6] rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-[#C9A227]" />
                      <span className="text-xs text-gray-600">Documents</span>
                    </div>
                    <p className="text-lg font-bold text-[#1E3A5F]">12 fichiers</p>
                  </div>
                  <div className="bg-[#EAF0F6] rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-green-600" />
                      <span className="text-xs text-gray-600">Prochaine échéance</span>
                    </div>
                    <p className="text-lg font-bold text-[#1E3A5F]">15 jours</p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-sm mb-3">Activité récente</h4>
                  <div className="space-y-3">
                    {[
                      { text: 'Bilan comptable Q3 téléchargé', time: 'Il y a 2 jours', type: 'doc' },
                      { text: 'Déclaration TVA soumise', time: 'Il y a 5 jours', type: 'tax' },
                      { text: 'Message de Tayb Bouchra', time: 'Il y a 1 semaine', type: 'msg' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            item.type === 'doc' ? 'bg-blue-100' :
                            item.type === 'tax' ? 'bg-green-100' : 'bg-purple-100'
                          }`}>
                            {item.type === 'doc' && <FileText className="w-4 h-4 text-blue-600" />}
                            {item.type === 'tax' && <TrendingUp className="w-4 h-4 text-green-600" />}
                            {item.type === 'msg' && <MessageSquare className="w-4 h-4 text-purple-600" />}
                          </div>
                          <span className="text-sm text-gray-700">{item.text}</span>
                        </div>
                        <span className="text-xs text-gray-400">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
