import React from 'react';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { useTheme } from '../context/ThemeContext';
import Logo from './Logo';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const { settings, getBrandName, getHours, getAddress } = useSettings();
  const { isDark } = useTheme();

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'fleet', href: '#fleet' },
    { key: 'about', href: '#about' },
    { key: 'contact', href: '#contact' },
  ];

  const brandName = getBrandName(language);
  const hours = getHours(language);
  const address = getAddress(language);

  const footerBgClass = isDark ? 'bg-dark-800' : 'bg-white';
  const textPrimaryClass = isDark ? 'text-silver' : 'text-gray-900';
  const textSecondaryClass = isDark ? 'text-silver-600' : 'text-gray-500';
  const textMutedClass = isDark ? 'text-silver-700' : 'text-gray-400';
  const cardBgClass = isDark ? 'bg-dark-600/50' : 'bg-gray-100';
  const cardBorderClass = isDark ? 'border-dark-500' : 'border-gray-200';
  const dividerClass = isDark ? 'border-dark-600' : 'border-gray-200';

  return (
    <footer className={`relative ${footerBgClass} overflow-hidden`}>
      {/* Top Decorative Border */}
      <div className="h-px bg-gradient-to-r from-transparent via-sand/30 to-transparent" />

      {/* Moroccan Pattern Background */}
      <div className="absolute inset-0 moroccan-pattern pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sand to-terracotta flex items-center justify-center">
                <Logo className="w-10 h-10" />
              </div>
              <div>
                <span className={`text-2xl font-bold ${textPrimaryClass}`}>{brandName}</span>
              </div>
            </div>
            <p className={`leading-relaxed mb-6 ${textSecondaryClass}`}>
              {language === 'ar'
                ? 'شريكك الموثوق لتأجير السيارات في منطقة الرشيدية وصحراء ميزوكة'
                : language === 'fr'
                ? 'Votre partenaire de confiance pour la location de voitures à Errachidia'
                : 'Your trusted partner for car rental in Errachidia region'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`text-lg font-semibold mb-6 ${isDark ? 'text-sand' : 'text-sand-600'}`}>
              {t.quickLinks}
            </h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className={`hover:text-sand transition-all duration-300 inline-flex items-center gap-2 ${textSecondaryClass}`}
                  >
                    <span className="w-1.5 h-1.5 bg-sand/50 rounded-full" />
                    {t[item.key as 'home' | 'fleet' | 'about' | 'contact']}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className={`text-lg font-semibold mb-6 ${isDark ? 'text-sand' : 'text-sand-600'}`}>
              {language === 'ar' ? 'معلومات الاتصال' : language === 'fr' ? 'Coordonnées' : 'Contact Info'}
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${settings.phone}`}
                  className={`flex items-start gap-3 transition-colors ${textSecondaryClass} hover:${textPrimaryClass}`}
                >
                  <Phone className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                  <span>{settings.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:contact@${brandName.toLowerCase().replace(/\s/g, '')}.ma`}
                  className={`flex items-start gap-3 transition-colors ${textSecondaryClass} hover:${textPrimaryClass}`}
                >
                  <Mail className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                  <span>contact@{brandName.toLowerCase().replace(/\s/g, '')}.ma</span>
                </a>
              </li>
              <li>
                <div className={`flex items-start gap-3 ${textSecondaryClass}`}>
                  <MapPin className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                  <span>{address}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className={`text-lg font-semibold mb-6 ${isDark ? 'text-sand' : 'text-sand-600'}`}>
              {t.workingHours}
            </h3>
            <div className={`${cardBgClass} rounded-xl p-5 border ${cardBorderClass}`}>
              <p className={`text-xl font-semibold ${textPrimaryClass}`}>{hours}</p>
              <div className={`mt-4 pt-4 border-t ${dividerClass}`}>
                <p className={`text-sm ${textSecondaryClass}`}>
                  {language === 'ar'
                    ? 'خدمة عملاء متميزة'
                    : language === 'fr'
                    ? 'Service client exceptionnel'
                    : 'Exceptional customer service'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`mt-12 pt-8 border-t ${dividerClass}`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className={`text-sm flex items-center gap-2 ${textMutedClass}`}>
              {language === 'ar'
                ? `© ${new Date().getFullYear()} ${brandName}. جميع الحقوق محفوظة`
                : `© ${new Date().getFullYear()} ${brandName}. ${t.rights}`}
              <Heart className={`w-4 h-4 inline ${isDark ? 'text-terracotta' : 'text-terracotta-500'}`} />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
