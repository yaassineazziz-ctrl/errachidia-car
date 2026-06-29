import React, { useRef, useEffect, useState } from 'react';
import { MapPin, Clock, Shield, Car, DollarSign, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { useTheme } from '../context/ThemeContext';

const About: React.FC = () => {
  const { t, language } = useLanguage();
  const { getBio, getAddress } = useSettings();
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

  const features = [
    {
      icon: MapPin,
      key: 'local',
      color: 'from-sand to-sand-600',
    },
    {
      icon: Car,
      key: 'quality',
      color: 'from-terracotta to-terracotta-600',
    },
    {
      icon: DollarSign,
      key: 'price',
      color: 'from-sand to-terracotta',
    },
    {
      icon: Clock,
      key: 'service',
      color: 'from-terracotta to-sand',
    },
  ];

  const bio = getBio(language);
  const address = getAddress(language);

  const sectionBgClass = isDark ? 'bg-dark-900' : 'bg-white';
  const textPrimaryClass = isDark ? 'text-silver' : 'text-gray-900';
  const textSecondaryClass = isDark ? 'text-silver-600' : 'text-gray-500';
  const cardBgClass = isDark ? 'bg-dark-700/50' : 'bg-gray-50';
  const cardBorderClass = isDark ? 'border-dark-500' : 'border-gray-200';
  const cardHoverBorderClass = isDark ? 'hover:border-sand/20' : 'hover:border-sand/40';
  const featureBgClass = isDark ? 'bg-dark-700/30' : 'bg-gray-100';

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative py-24 ${sectionBgClass} overflow-hidden`}
    >
      {/* Moroccan Pattern */}
      <div className="absolute inset-0 moroccan-pattern pointer-events-none" />

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sand/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-terracotta/20 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/10 border border-sand/20 mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Shield className={`w-5 h-5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
            <span className={`text-sm font-medium ${isDark ? 'text-sand' : 'text-sand-700'}`}>
              {language === 'ar' ? 'خدمات موثوقة' : language === 'fr' ? 'Services Fiables' : 'Reliable Services'}
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            } ${textPrimaryClass}`}
          >
            {t.aboutTitle}
          </h2>
          <div
            className={`w-32 h-0.5 bg-gradient-to-r from-sand to-terracotta mx-auto mb-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}
          />
          <p
            className={`text-lg max-w-3xl mx-auto transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            } ${textSecondaryClass}`}
          >
            {bio}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <div
              key={feature.key}
              className={`group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div className={`${cardBgClass} rounded-2xl p-6 border ${cardBorderClass} ${cardHoverBorderClass} transition-all duration-500 h-full text-center relative overflow-hidden`}>
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-sand/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-dark" />
                </div>

                {/* Content */}
                <h3 className={`text-lg font-bold mb-2 ${textPrimaryClass}`}>
                  {t.aboutFeatures[feature.key as keyof typeof t.aboutFeatures].title}
                </h3>
                <p className={`text-sm leading-relaxed ${textSecondaryClass}`}>
                  {t.aboutFeatures[feature.key as keyof typeof t.aboutFeatures].desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Location Highlight */}
        <div
          className={`relative ${featureBgClass} rounded-3xl p-8 md:p-12 border ${cardBorderClass} overflow-hidden transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          {/* Background Decorations */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-sand/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-terracotta/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-2 gap-8 items-center relative z-10">
            {/* Text Content */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <MapPin className={`w-8 h-8 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? 'text-sand' : 'text-sand-700'}`}>
                  {language === 'ar' ? 'الموقع الاستراتيجي' : language === 'fr' ? 'Emplacement Stratégique' : 'Strategic Location'}
                </span>
              </div>
              <h3 className={`text-3xl font-bold mb-4 ${textPrimaryClass}`}>
                {language === 'ar' ? 'في قلب الصحراء المغربية' : language === 'fr' ? 'Au Coeur du Désert Marocain' : 'In the Heart of Moroccan Desert'}
              </h3>
              <p className={`leading-relaxed mb-6 ${textSecondaryClass}`}>
                {t.aboutDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: Star, label: 'Merzouga 60 km' },
                  { icon: Star, label: 'Erfoud 40 km' },
                  { icon: Star, label: address },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-2 rounded-lg px-4 py-2 border ${isDark ? 'bg-dark-600/50 border-dark-500' : 'bg-white border-gray-200'}`}>
                    <item.icon className={`w-5 h-5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                    <span className={`text-sm ${textPrimaryClass}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Element */}
            <div className="relative">
              <div className="aspect-square max-w-sm mx-auto">
                <div className={`absolute inset-0 rounded-full animate-pulse ${isDark ? 'bg-sand/5' : 'bg-sand/10'}`} />
                <div className={`absolute inset-8 rounded-full animate-pulse ${isDark ? 'bg-terracotta/5' : 'bg-terracotta/10'}`} style={{ animationDelay: '0.5s' }} />
                <div className={`absolute inset-16 rounded-full animate-pulse ${isDark ? 'bg-sand/10' : 'bg-sand/20'}`} style={{ animationDelay: '1s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className={`text-5xl font-bold mb-2 ${isDark ? 'text-sand' : 'text-sand-600'}`}>50+</div>
                    <div className={`text-sm ${textSecondaryClass}`}>
                      {language === 'ar' ? 'وجهة قريبة' : language === 'fr' ? 'Destinations Proches' : 'Nearby Destinations'}
                    </div>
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

export default About;
