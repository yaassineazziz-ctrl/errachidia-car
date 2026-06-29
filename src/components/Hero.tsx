import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Search, Edit3 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { useTheme } from '../context/ThemeContext';
import { BookingStep1 } from '../types';

interface HeroProps {
  onSearch: (data: BookingStep1) => void;
}

const locationKeys = [
  'errachidiaAirport',
  'errachidiaCenter',
  'merzouga',
  'erfoud',
  'busStation',
  'marrakech',
  'casablanca',
  'rabat',
  'agadir',
  'fez',
  'tangier',
  'oujda',
  'meknes',
  'ouarzazate',
  'dakhla',
  'laayoune',
  'nador',
  'taza',
  'kenitra',
  'tetouan',
  'safi',
  'eljadida',
  'benimellal',
  'guelmim',
  'other',
] as const;

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const { t, language } = useLanguage();
  const { getBio } = useSettings();
  const { isDark } = useTheme();
  const [isAnimated, setIsAnimated] = useState(false);

  const [bookingData, setBookingData] = useState<BookingStep1>({
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    pickupTime: '09:00',
    customPickupLocation: '',
    customDropoffLocation: '',
  });

  useEffect(() => {
    setIsAnimated(true);
  }, []);

  const handleSearch = () => {
    onSearch(bookingData);
    document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' });
  };

  const bio = getBio(language);

  const sectionBgClass = isDark ? 'bg-dark' : 'bg-gray-50';
  const textPrimaryClass = isDark ? 'text-silver' : 'text-gray-900';
  const textSecondaryClass = isDark ? 'text-silver-500' : 'text-gray-600';
  const textMutedClass = isDark ? 'text-silver-600' : 'text-gray-500';
  const cardBgClass = isDark ? 'bg-dark-700/80' : 'bg-white/90';
  const cardBorderClass = isDark ? 'border-dark-500' : 'border-gray-200';
  const inputBgClass = isDark ? 'bg-dark-800/80' : 'bg-gray-50';
  const inputBorderClass = isDark ? 'border-dark-500' : 'border-gray-300';
  const inputTextClass = isDark ? 'text-silver' : 'text-gray-900';
  const optionBgClass = isDark ? 'bg-dark-800' : 'bg-white';
  const labelClass = isDark ? 'text-silver-600' : 'text-gray-600';
  const hintClass = isDark ? 'text-silver-700' : 'text-gray-400';

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center overflow-hidden ${sectionBgClass}`}
    >
      {/* Moroccan Pattern Overlay */}
      <div className="absolute inset-0 moroccan-pattern pointer-events-none" />

      {/* Subtle Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-radial from-sand/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 pt-28 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Text */}
          <div
            className={`text-center lg:text-left transition-all duration-1000 ${
              isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/10 border border-sand/20 mb-6">
              <div className="w-2 h-2 rounded-full bg-sand animate-pulse" />
              <span className={`text-sm font-medium ${isDark ? 'text-sand' : 'text-sand-600'}`}>
                {language === 'ar' ? 'خدمات موثوقة' : language === 'fr' ? 'Services Fiables' : 'Reliable Services'}
              </span>
            </div>
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 ${textPrimaryClass}`}>
              {t.heroTitle.split(' ').slice(0, 3).join(' ')}
              <span className="text-gradient-desert"> {t.heroTitle.split(' ').slice(3).join(' ')}</span>
            </h1>
            <p className={`text-xl mb-4 leading-relaxed max-w-xl mx-auto lg:mx-0 ${textSecondaryClass}`}>
              {bio}
            </p>
            <p className={`mb-8 max-w-lg mx-auto lg:mx-0 ${textMutedClass}`}>
              {t.heroDescription}
            </p>
          </div>

          {/* Booking Form - Step 1 */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative">
              {/* Moroccan Border Decoration */}
              <div className="absolute inset-0 rounded-3xl pointer-events-none">
                <div className="absolute inset-0 rounded-3xl border border-sand/10" />
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-sand/30 to-transparent" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-terracotta/30 to-transparent" />
              </div>

              <div className={`${cardBgClass} backdrop-blur-xl rounded-3xl p-8 border ${cardBorderClass} shadow-2xl`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${isDark ? 'bg-sand/10 border-sand/20' : 'bg-sand/10 border-sand/30'}`}>
                    <MapPin className={`w-5 h-5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                  </div>
                  <div>
                    <h2 className={`text-xl font-bold ${textPrimaryClass}`}>{t.step1Title}</h2>
                    <p className={`text-sm ${labelClass}`}>
                      {language === 'ar' ? 'الخطوة 1 من 2' : language === 'fr' ? 'Étape 1 sur 2' : 'Step 1 of 2'}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Pick-up Location */}
                  <div>
                    <label className={`block mb-2 text-sm font-medium ${labelClass}`}>
                      {t.pickupLocation}
                    </label>
                    <div className="relative">
                      <MapPin className={`absolute top-1/2 left-4 transform -translate-y-1/2 w-5 h-5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                      <select
                        value={bookingData.pickupLocation}
                        onChange={(e) =>
                          setBookingData({ ...bookingData, pickupLocation: e.target.value })
                        }
                        className={`w-full pl-12 pr-4 py-3 ${inputBgClass} border ${inputBorderClass} rounded-xl ${inputTextClass} focus:outline-none focus:border-sand/50 focus:ring-1 focus:ring-sand/30 transition-all appearance-none cursor-pointer`}
                      >
                        <option value="" className={`${optionBgClass} ${isDark ? 'text-silver-600' : 'text-gray-400'}`}>
                          {t.selectLocation}
                        </option>
                        {locationKeys.map((key) => (
                          <option key={key} value={key} className={`${optionBgClass} ${inputTextClass}`}>
                            {t.locations[key as keyof typeof t.locations]}
                          </option>
                        ))}
                      </select>
                    </div>
                    {/* Custom Pick-up Location Input */}
                    {bookingData.pickupLocation === 'other' && (
                      <div className="mt-3 relative">
                        <Edit3 className={`absolute top-1/2 left-4 transform -translate-y-1/2 w-5 h-5 ${isDark ? 'text-terracotta' : 'text-terracotta-600'}`} />
                        <input
                          type="text"
                          value={bookingData.customPickupLocation}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, customPickupLocation: e.target.value })
                          }
                          placeholder={t.otherLocationPlaceholder}
                          className={`w-full pl-12 pr-4 py-3 ${inputBgClass} border ${isDark ? 'border-terracotta/50' : 'border-terracotta-300'} rounded-xl ${inputTextClass} focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta/30 transition-all`}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                        />
                        <p className={`mt-1 text-xs ${hintClass}`}>{t.otherLocation}</p>
                      </div>
                    )}
                  </div>

                  {/* Drop-off Location */}
                  <div>
                    <label className={`block mb-2 text-sm font-medium ${labelClass}`}>
                      {t.dropoffLocation}
                    </label>
                    <div className="relative">
                      <MapPin className={`absolute top-1/2 left-4 transform -translate-y-1/2 w-5 h-5 ${isDark ? 'text-terracotta' : 'text-terracotta-600'}`} />
                      <select
                        value={bookingData.dropoffLocation}
                        onChange={(e) =>
                          setBookingData({ ...bookingData, dropoffLocation: e.target.value })
                        }
                        className={`w-full pl-12 pr-4 py-3 ${inputBgClass} border ${inputBorderClass} rounded-xl ${inputTextClass} focus:outline-none focus:border-sand/50 focus:ring-1 focus:ring-sand/30 transition-all appearance-none cursor-pointer`}
                      >
                        <option value="" className={`${optionBgClass} ${isDark ? 'text-silver-600' : 'text-gray-400'}`}>
                          {t.selectLocation}
                        </option>
                        {locationKeys.map((key) => (
                          <option key={key} value={key} className={`${optionBgClass} ${inputTextClass}`}>
                            {t.locations[key as keyof typeof t.locations]}
                          </option>
                        ))}
                      </select>
                    </div>
                    {/* Custom Drop-off Location Input */}
                    {bookingData.dropoffLocation === 'other' && (
                      <div className="mt-3 relative">
                        <Edit3 className={`absolute top-1/2 left-4 transform -translate-y-1/2 w-5 h-5 ${isDark ? 'text-terracotta' : 'text-terracotta-600'}`} />
                        <input
                          type="text"
                          value={bookingData.customDropoffLocation}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, customDropoffLocation: e.target.value })
                          }
                          placeholder={t.otherLocationPlaceholder}
                          className={`w-full pl-12 pr-4 py-3 ${inputBgClass} border ${isDark ? 'border-terracotta/50' : 'border-terracotta-300'} rounded-xl ${inputTextClass} focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta/30 transition-all`}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                        />
                        <p className={`mt-1 text-xs ${hintClass}`}>{t.otherLocation}</p>
                      </div>
                    )}
                  </div>

                  {/* Date & Time */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className={`block mb-2 text-sm font-medium ${labelClass}`}>
                        {t.pickupDate}
                      </label>
                      <div className="relative">
                        <Calendar className={`absolute top-1/2 left-4 transform -translate-y-1/2 w-5 h-5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                        <input
                          type="date"
                          value={bookingData.pickupDate}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, pickupDate: e.target.value })
                          }
                          className={`w-full pl-12 pr-4 py-3 ${inputBgClass} border ${inputBorderClass} rounded-xl ${inputTextClass} focus:outline-none focus:border-sand/50 focus:ring-1 focus:ring-sand/30 transition-all`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={`block mb-2 text-sm font-medium ${labelClass}`}>
                        {t.pickupTime}
                      </label>
                      <div className="relative">
                        <Clock className={`absolute top-1/2 left-4 transform -translate-y-1/2 w-5 h-5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                        <input
                          type="time"
                          value={bookingData.pickupTime}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, pickupTime: e.target.value })
                          }
                          className={`w-full pl-12 pr-4 py-3 ${inputBgClass} border ${inputBorderClass} rounded-xl ${inputTextClass} focus:outline-none focus:border-sand/50 focus:ring-1 focus:ring-sand/30 transition-all`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Search Button */}
                  <button
                    onClick={handleSearch}
                    className="w-full btn-primary text-lg py-4 flex items-center justify-center gap-3"
                  >
                    <Search className="w-5 h-5" />
                    {t.search}
                  </button>
                </div>

                <p className={`text-xs text-center mt-6 ${hintClass}`}>
                  {language === 'ar' ? 'اختر السيارة المناسبة من الأسفل' : language === 'fr' ? 'Choisissez votre véhicule ci-dessous' : 'Select your vehicle below'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className={`w-6 h-10 border-2 rounded-full flex justify-center pt-2 ${isDark ? 'border-sand/30' : 'border-sand/40'}`}>
          <div className={`w-1.5 h-3 rounded-full animate-pulse ${isDark ? 'bg-sand' : 'bg-sand-500'}`} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
