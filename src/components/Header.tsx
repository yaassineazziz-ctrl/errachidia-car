import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Globe, ChevronDown, Sun, Moon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { useTheme } from '../context/ThemeContext';
import { Language } from '../translations';

interface HeaderProps {
  onTripleClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onTripleClick }) => {
  const { language, setLanguage, t } = useLanguage();
  const { getBrandName, settings } = useSettings();
  const { toggleTheme, isDark } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    clickCountRef.current += 1;

    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }

    clickTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 500);

    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
      }
      onTripleClick();
    }
  };

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'fleet', href: '#fleet' },
    { key: 'about', href: '#about' },
    { key: 'contact', href: '#contact' },
  ];

  const languageOptions: { code: Language; label: string }[] = [
    { code: 'ar', label: t?.languageArabic || 'العربية' },
    { code: 'fr', label: t?.languageFrench || 'Français' },
    { code: 'en', label: t?.languageEnglish || 'English' },
  ];

  const currentLang = languageOptions.find((opt) => opt.code === language);
  const brandName = getBrandName(language) || 'Errachidia Car';

  const headerBgClass = isDark
    ? isScrolled
      ? 'bg-dark-800/95 backdrop-blur-md border-b border-dark-600'
      : 'bg-transparent'
    : isScrolled
      ? 'bg-white/95 backdrop-blur-md border-b border-gray-200'
      : 'bg-transparent';

  // Default professional logo URL with strict null checking
  const defaultLogoUrl = 'https://images.unsplash.com/photo-1552519507-da3b142c6ec3?w=200&h=200&fit=crop&auto=format';
  const logoUrl = settings?.logoUrl || defaultLogoUrl;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBgClass}`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Triple Click Trigger for Admin */}
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-3 group cursor-pointer bg-transparent border-none p-0"
            aria-label={brandName}
          >
            <div className="relative">
              <img
                src={logoUrl}
                alt={brandName}
                className="w-14 h-14 rounded-xl object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-amber-900/30 to-transparent pointer-events-none" />
            </div>
            <div className="flex flex-col">
              <span className={`text-2xl font-bold tracking-wide ${isDark ? 'text-amber-400' : 'text-gray-900'}`}>{brandName}</span>
              <span className={`text-xs tracking-wider uppercase ${isDark ? 'text-amber-500' : 'text-amber-600'} ${language === 'ar' ? 'font-arabic' : ''}`}>
                {t.tagline}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={`relative font-medium transition-colors duration-300 group py-2 ${isDark ? 'text-silver-400 hover:text-silver' : 'text-gray-600 hover:text-gray-900'}`}
              >
                {t[item.key as 'home' | 'fleet' | 'about' | 'contact']}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-700 group-hover:w-full transition-all duration-300" />
              </a>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                isDark
                  ? 'bg-dark-700/80 border border-dark-500 hover:border-amber-500/40 text-silver hover:text-amber-400'
                  : 'bg-gray-100 border border-gray-200 hover:border-amber-500/40 text-gray-600 hover:text-amber-600'
              }`}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                  isDark
                    ? 'bg-dark-700/80 border border-dark-500 hover:border-amber-500/40 text-silver'
                    : 'bg-gray-100 border border-gray-200 hover:border-amber-500/40 text-gray-700'
                }`}
              >
                <Globe className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                <span className="font-medium">{currentLang?.label}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isLangOpen && (
                <div className={`absolute top-full mt-2 right-0 border rounded-xl shadow-2xl overflow-hidden min-w-44 animate-fade-in-up z-50 ${
                  isDark ? 'bg-dark-800 border-dark-500' : 'bg-white border-gray-200'
                }`}>
                  {languageOptions.map((option) => (
                    <button
                      key={option.code}
                      onClick={() => {
                        setLanguage(option.code);
                        setIsLangOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-300 ${
                        language === option.code
                          ? isDark
                            ? 'bg-amber-500/10 text-amber-400 border-l-2 border-amber-500'
                            : 'bg-amber-500/10 text-amber-700 border-l-2 border-amber-500'
                          : isDark
                            ? 'text-silver-400 hover:bg-dark-700 hover:text-silver'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className={`font-medium ${option.code === 'ar' ? 'font-arabic' : ''}`}>
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${isDark ? 'text-silver hover:text-amber-400' : 'text-gray-600 hover:text-amber-600'}`}
            >
              {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={`p-2 transition-colors ${isDark ? 'text-silver hover:text-amber-400' : 'text-gray-600 hover:text-amber-600'}`}
            >
              <Globe className="w-6 h-6" />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 transition-colors ${isDark ? 'text-silver hover:text-amber-400' : 'text-gray-600 hover:text-amber-600'}`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`lg:hidden backdrop-blur-md rounded-b-2xl p-4 animate-fade-in-up ${
            isDark ? 'bg-dark-800/98 border-t border-dark-600' : 'bg-white/98 border-t border-gray-200'
          }`}>
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-3 px-4 rounded-xl transition-all duration-300 ${
                  isDark
                    ? 'text-silver-400 hover:text-amber-400 hover:bg-dark-700'
                    : 'text-gray-600 hover:text-amber-600 hover:bg-gray-50'
                }`}
              >
                {t[item.key as 'home' | 'fleet' | 'about' | 'contact']}
              </a>
            ))}

            {isLangOpen && (
              <div className={`mt-3 pt-3 ${isDark ? 'border-t border-dark-600' : 'border-t border-gray-200'}`}>
                {languageOptions.map((option) => (
                  <button
                    key={option.code}
                    onClick={() => {
                      setLanguage(option.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 ${
                      language === option.code
                        ? isDark
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                          : 'bg-amber-500/10 text-amber-700 border border-amber-500/30'
                        : isDark
                          ? 'text-silver-400 hover:bg-dark-700'
                          : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
