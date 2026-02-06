import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, Clock, MapPin, Send, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (formRef.current) {
              formRef.current.style.opacity = '1';
              formRef.current.style.transform = 'translateX(0)';
            }
            if (infoRef.current) {
              infoRef.current.style.opacity = '1';
              infoRef.current.style.transform = 'translateX(0)';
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#F6F7F9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium mb-4">
            <Mail className="w-4 h-4" />
            {t('contact.badge')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101827] mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Form Tile */}
          <div
            ref={formRef}
            className="moroccan-tile p-6 lg:p-10 opacity-0 -translate-x-8 transition-all duration-700"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-[#101827] mb-2">{t('contact.form.success_title')}</h3>
                <p className="text-gray-600">{t('contact.form.success_message')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.form.name')}</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="moroccan-input"
                    placeholder={t('contact.form.placeholder_name')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.form.email')}</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="moroccan-input"
                    placeholder={t('contact.form.placeholder_email')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.form.phone')}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="moroccan-input"
                    placeholder={t('contact.form.placeholder_phone')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.form.message')}</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="moroccan-input resize-none"
                    placeholder={t('contact.form.placeholder_message')}
                  />
                </div>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  {t('contact.form.submit')}
                </button>
              </form>
            )}
          </div>

          {/* Info Tile */}
          <div
            ref={infoRef}
            className="moroccan-tile p-6 lg:p-10 opacity-0 translate-x-8 transition-all duration-700"
          >
            <h3 className="text-xl font-bold text-[#101827] mb-6">{t('contact.info.title')}</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#1E3A5F]" />
                </div>
                <div>
                  <p className="font-medium text-[#101827]">{t('contact.info.email')}</p>
                  <a href="mailto:contact@taybcompta.ma" className="text-gray-600 hover:text-[#1E3A5F]">
                    contact@taybcompta.ma
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#1E3A5F]" />
                </div>
                <div>
                  <p className="font-medium text-[#101827]">{t('contact.info.phone')}</p>
                  <a href="tel:+212522123456" className="text-gray-600 hover:text-[#1E3A5F]">
                    +212 5XX-XXXXXX
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#1E3A5F]" />
                </div>
                <div>
                  <p className="font-medium text-[#101827]">{t('contact.info.hours')}</p>
                  <p className="text-gray-600">{t('contact.info.hours_days')}</p>
                  <p className="text-gray-600">9h00 - 18h00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#1E3A5F]" />
                </div>
                <div>
                  <p className="font-medium text-[#101827]">{t('contact.info.offices')}</p>
                  <p className="text-gray-600">{t('cities.casablanca.name')}, {t('cities.rabat.name')}, {t('cities.marrakech.name')}</p>
                  <p className="text-gray-600">{t('cities.tangier.name')}, {t('cities.essaouira.name')}</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 rounded-xl overflow-hidden bg-[#EAF0F6] h-40 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-[#1E3A5F]/40 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Maroc</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
