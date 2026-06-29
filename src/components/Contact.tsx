import React, { useRef, useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { useTheme } from '../context/ThemeContext';

const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const { settings, getHours, getAddress } = useSettings();
  const { isDark } = useTheme();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleWhatsApp = () => {
    let message = '';
    if (language === 'ar') {
      message = 'مرحباً، أود الاستفسار عن خدمات تأجير السيارات';
    } else if (language === 'fr') {
      message = "Bonjour, je souhaite me renseigner sur vos services de location de voitures";
    } else {
      message = 'Hello, I would like to inquire about your car rental services';
    }

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${settings.whatsapp}?text=${encodedMessage}`, '_blank');
  };

  const hours = getHours(language);
  const address = getAddress(language);

  const contactInfo = [
    {
      icon: Phone,
      label: t.phone,
      value: settings.phone,
      href: `tel:${settings.phone}`,
    },
    {
      icon: Mail,
      label: t.email,
      value: 'contact@errachidiacar.ma',
      href: 'mailto:contact@errachidiacar.ma',
    },
    {
      icon: MapPin,
      label: t.address,
      value: address,
      href: 'https://maps.google.com/?q=Errachidia,Morocco',
    },
    {
      icon: Clock,
      label: t.workingHours,
      value: hours,
    },
  ];

  const sectionBgClass = isDark ? 'bg-dark' : 'bg-gray-50';
  const textPrimaryClass = isDark ? 'text-silver' : 'text-gray-900';
  const textSecondaryClass = isDark ? 'text-silver-600' : 'text-gray-500';
  const textMutedClass = isDark ? 'text-silver-700' : 'text-gray-400';
  const cardBgClass = isDark ? 'bg-dark-700/50' : 'bg-white';
  const cardBorderClass = isDark ? 'border-dark-500' : 'border-gray-200';
  const cardHoverBorderClass = isDark ? 'hover:border-sand/20' : 'hover:border-sand/40';
  const iconBoxBgClass = isDark ? 'bg-dark-600 border-sand/10' : 'bg-gray-100 border-gray-200';
  const iconBoxHoverBorderClass = isDark ? 'hover:border-sand/30' : 'hover:border-sand/40';

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`relative py-24 ${sectionBgClass} overflow-hidden`}
    >
      {/* Moroccan Pattern */}
      <div className="absolute inset-0 moroccan-pattern pointer-events-none" />

      {/* Gold Gradient Top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sand/30 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/10 border border-sand/20 mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <MessageCircle className={`w-5 h-5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
            <span className={`text-sm font-medium ${isDark ? 'text-sand' : 'text-sand-700'}`}>
              {language === 'ar' ? 'تواصل معنا' : language === 'fr' ? 'Contactez-Nous' : 'Get in Touch'}
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            } ${textPrimaryClass}`}
          >
            {t.contactTitle}
          </h2>
          <div
            className={`w-32 h-0.5 bg-gradient-to-r from-sand to-terracotta mx-auto mb-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}
          />
          <p
            className={`text-lg max-w-2xl mx-auto transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            } ${textSecondaryClass}`}
          >
            {t.contactSubtitle}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {contactInfo.map((item, index) => (
              <div
                key={item.label}
                className={`group transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <div className={`${cardBgClass} rounded-2xl p-6 border ${cardBorderClass} ${cardHoverBorderClass} transition-all duration-300 h-full`}>
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${iconBoxBgClass} ${iconBoxHoverBorderClass} transition-all duration-300`}>
                    <item.icon className={`w-6 h-6 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                  </div>

                  {/* Content */}
                  <p className={`text-xs font-medium mb-1 ${textMutedClass}`}>{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={`text-lg font-semibold hover:text-sand transition-colors duration-300 ${textPrimaryClass}`}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className={`text-lg font-semibold ${textPrimaryClass}`}>{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <div
            className={`transition-all duration-700 delay-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className={`${cardBgClass} rounded-3xl p-8 md:p-10 border ${cardBorderClass} relative overflow-hidden`}>
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sand/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-terracotta/5 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 text-center">
                <div className={`w-20 h-20 rounded-2xl border flex items-center justify-center mx-auto mb-6 ${iconBoxBgClass} ${isDark ? 'border-sand/20' : 'border-sand/30'}`}>
                  <svg className={`w-10 h-10 fill-current ${isDark ? 'text-sand' : 'text-sand-600'}`} viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${textPrimaryClass}`}>
                  {t.whatsappContact}
                </h3>
                <p className={`mb-8 ${textSecondaryClass}`}>
                  {language === 'ar'
                    ? 'للاستفسار والحجز السريع'
                    : language === 'fr'
                    ? 'Pour questions et réservation rapide'
                    : 'For quick inquiries and booking'}
                </p>

                <button
                  onClick={handleWhatsApp}
                  className="w-full btn-primary text-lg py-4 flex items-center justify-center gap-3"
                >
                  {language === 'ar' ? 'تواصل عبر واتساب' : language === 'fr' ? 'Contacter via WhatsApp' : 'Contact via WhatsApp'}
                </button>

                {/* Social Links */}
                <div className={`mt-8 pt-6 border-t ${isDark ? 'border-dark-500' : 'border-gray-200'}`}>
                  <p className={`text-sm mb-4 ${textMutedClass}`}>{t.followUs}</p>
                  <div className="flex justify-center gap-4">
                    {settings.facebook && (
                      <a
                        href={settings.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-300 ${iconBoxBgClass} ${isDark ? 'border-dark-500' : 'border-gray-200'} ${iconBoxHoverBorderClass}`}
                      >
                        <Facebook className={`w-5 h-5 hover:text-sand transition-colors ${isDark ? 'text-silver-400' : 'text-gray-500'}`} />
                      </a>
                    )}
                    {settings.instagram && (
                      <a
                        href={settings.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-300 ${iconBoxBgClass} ${isDark ? 'border-dark-500' : 'border-gray-200'} ${iconBoxHoverBorderClass}`}
                      >
                        <Instagram className={`w-5 h-5 hover:text-sand transition-colors ${isDark ? 'text-silver-400' : 'text-gray-500'}`} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
