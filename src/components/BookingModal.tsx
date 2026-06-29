import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Car as CarIcon, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { useTheme } from '../context/ThemeContext';
import { Car, BookingStep1 } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  car: Car | null;
  bookingStep1: BookingStep1;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, car, bookingStep1 }) => {
  const { t, language } = useLanguage();
  const { settings } = useSettings();
  const { isDark } = useTheme();
  const [step2, setStep2] = useState({
    clientName: '',
    returnDate: '',
    returnTime: '18:00',
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !car) return null;

  const getCarName = () => {
    if (language === 'ar') return car.nameAr;
    if (language === 'fr') return car.nameFr;
    return car.name;
  };

  const getLocationName = (key: string, customLocation?: string) => {
    if (!key) return '';
    if (key === 'other' && customLocation) {
      return customLocation;
    }
    return t.locations[key as keyof typeof t.locations];
  };

  const handleConfirm = () => {
    if (!step2.clientName || !step2.returnDate) {
      return;
    }

    let message = '';
    const brandName = language === 'ar' ? settings.brandNameAr : language === 'fr' ? settings.brandNameFr : settings.brandName;

    if (language === 'ar') {
      message = `🚗 *طلب حجز سيارة* - ${brandName}

━━━━━━━━━━━━━━━━━━━━━━

📋 *معلومات السيارة:*
• السيارة: ${getCarName()}
• السعر: ${car.price} درهم / اليوم

━━━━━━━━━━━━━━━━━━━━━━

📍 *موقع الاستلام:* ${getLocationName(bookingStep1.pickupLocation, bookingStep1.customPickupLocation)}
📍 *موقع الإرجاع:* ${getLocationName(bookingStep1.dropoffLocation, bookingStep1.customDropoffLocation)}
📅 *تاريخ الاستلام:* ${bookingStep1.pickupDate}
🕐 *وقت الاستلام:* ${bookingStep1.pickupTime}

━━━━━━━━━━━━━━━━━━━━━━

👤 *معلومات المستأجر:*
• الاسم: ${step2.clientName}
📅 *تاريخ الإرجاع:* ${step2.returnDate}
🕐 *وقت الإرجاع:* ${step2.returnTime}

━━━━━━━━━━━━━━━━━━━━━━

🔔 أرجو تأكيد الحجز وتزويدي بالتفاصيل.`;
    } else if (language === 'fr') {
      message = `🚗 *Demande de Réservation* - ${brandName}

━━━━━━━━━━━━━━━━━━━━━━

📋 *Véhicule:*
• Modèle: ${getCarName()}
• Prix: ${car.price} DH / Jour

━━━━━━━━━━━━━━━━━━━━━━

📍 *Lieu de prise en charge:* ${getLocationName(bookingStep1.pickupLocation, bookingStep1.customPickupLocation)}
📍 *Lieu de retour:* ${getLocationName(bookingStep1.dropoffLocation, bookingStep1.customDropoffLocation)}
📅 *Date de prise en charge:* ${bookingStep1.pickupDate}
🕐 *Heure de prise en charge:* ${bookingStep1.pickupTime}

━━━━━━━━━━━━━━━━━━━━━━

👤 *Informations du Client:*
• Nom: ${step2.clientName}
📅 *Date de retour:* ${step2.returnDate}
🕐 *Heure de retour:* ${step2.returnTime}

━━━━━━━━━━━━━━━━━━━━━━

🔔 Merci de confirmer la réservation.`;
    } else {
      message = `🚗 *Car Rental Request* - ${brandName}

━━━━━━━━━━━━━━━━━━━━━━

📋 *Vehicle Details:*
• Model: ${getCarName()}
• Price: ${car.price} DH / Day

━━━━━━━━━━━━━━━━━━━━━━

📍 *Pick-up Location:* ${getLocationName(bookingStep1.pickupLocation, bookingStep1.customPickupLocation)}
📍 *Drop-off Location:* ${getLocationName(bookingStep1.dropoffLocation, bookingStep1.customDropoffLocation)}
📅 *Pick-up Date:* ${bookingStep1.pickupDate}
🕐 *Pick-up Time:* ${bookingStep1.pickupTime}

━━━━━━━━━━━━━━━━━━━━━━

👤 *Client Information:*
• Name: ${step2.clientName}
📅 *Return Date:* ${step2.returnDate}
🕐 *Return Time:* ${step2.returnTime}

━━━━━━━━━━━━━━━━━━━━━━

🔔 Please confirm this booking.`;
    }

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${settings.whatsapp}?text=${encodedMessage}`, '_blank');
    onClose();
  };

  const backdropClass = isDark
    ? isVisible ? 'bg-dark/95 backdrop-blur-sm' : 'bg-transparent'
    : isVisible ? 'bg-gray-900/50 backdrop-blur-sm' : 'bg-transparent';

  const modalBgClass = isDark ? 'bg-dark-700' : 'bg-white';
  const modalBorderClass = isDark ? 'border-sand/20' : 'border-gray-200';
  const headerBgClass = isDark ? 'bg-dark-600' : 'bg-gray-50';
  const headerBorderClass = isDark ? 'border-sand/20' : 'border-gray-200';
  const footerBgClass = isDark ? 'bg-dark-800' : 'bg-gray-50';
  const footerBorderClass = isDark ? 'border-dark-600' : 'border-gray-200';
  const textPrimaryClass = isDark ? 'text-silver' : 'text-gray-900';
  const textSecondaryClass = isDark ? 'text-silver-600' : 'text-gray-500';
  const textMutedClass = isDark ? 'text-silver-700' : 'text-gray-400';
  const cardBgClass = isDark ? 'bg-dark-800' : 'bg-gray-50';
  const cardBorderClass = isDark ? 'border-dark-500' : 'border-gray-200';
  const summaryBgClass = isDark ? 'bg-dark-800/50' : 'bg-gray-100';
  const summaryBorderClass = isDark ? 'border-dark-600' : 'border-gray-200';
  const iconBoxClass = isDark ? 'bg-sand/10 border-sand/30' : 'bg-sand/10 border-sand/30';
  const inputBgClass = isDark ? 'bg-dark-800' : 'bg-gray-50';
  const inputBorderClass = isDark ? 'border-dark-500' : 'border-gray-300';
  const inputTextClass = isDark ? 'text-silver' : 'text-gray-900';
  const labelClass = isDark ? 'text-silver-600' : 'text-gray-600';
  const closeBtnClass = isDark ? 'text-silver-500 hover:text-silver' : 'text-gray-400 hover:text-gray-600';
  const disabledBtnClass = isDark ? 'bg-dark-600 text-silver-600' : 'bg-gray-200 text-gray-400';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${backdropClass}`}
      onClick={onClose}
    >
      <div
        className={`max-w-lg w-full transition-all duration-500 ${modalBgClass} rounded-2xl border ${modalBorderClass} shadow-2xl overflow-hidden ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`relative ${headerBgClass} p-6 border-b ${headerBorderClass}`}>
          <button
            onClick={onClose}
            className={`absolute top-4 right-4 p-2 transition-colors ${closeBtnClass}`}
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-lg ${iconBoxClass} border flex items-center justify-center`}>
              <CarIcon className={`w-6 h-6 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
            </div>
            <div>
              <h2 className={`text-xl font-bold ${textPrimaryClass}`}>{t.bookingConfirmation}</h2>
              <p className={`text-sm ${textSecondaryClass}`}>{t.step1Title}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={`${modalBgClass} p-6 space-y-6`}>
          {/* Selected Car */}
          <div className={`flex items-center gap-4 p-4 ${cardBgClass} rounded-xl border ${cardBorderClass}`}>
            <img
              src={car.image}
              alt={getCarName()}
              className="w-20 h-16 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className={`font-semibold ${textPrimaryClass}`}>{getCarName()}</h3>
              <div className="flex items-baseline gap-1 mt-1">
                <span className={`text-2xl font-bold ${isDark ? 'text-sand' : 'text-sand-600'}`}>{car.price}</span>
                <span className={textSecondaryClass}>DH</span>
                <span className={`text-sm ${textMutedClass}`}>/ {t.perDay}</span>
              </div>
            </div>
          </div>

          {/* Step 1 Summary */}
          <div className={`p-4 ${summaryBgClass} rounded-xl border ${summaryBorderClass} space-y-2`}>
            <p className={`text-xs uppercase tracking-wider ${textMutedClass}`}>{language === 'ar' ? 'ملخص الخطوة 1' : language === 'fr' ? 'Résumé Étape 1' : 'Step 1 Summary'}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className={textSecondaryClass}>{t.pickupLocation}:</div>
              <div className={textPrimaryClass}>{getLocationName(bookingStep1.pickupLocation, bookingStep1.customPickupLocation) || '-'}</div>
              <div className={textSecondaryClass}>{t.dropoffLocation}:</div>
              <div className={textPrimaryClass}>{getLocationName(bookingStep1.dropoffLocation, bookingStep1.customDropoffLocation) || '-'}</div>
              <div className={textSecondaryClass}>{t.pickupDate}:</div>
              <div className={textPrimaryClass}>{bookingStep1.pickupDate} - {bookingStep1.pickupTime}</div>
            </div>
          </div>

          {/* Step 2 Form */}
          <div className="space-y-4">
            <p className={`text-xs uppercase tracking-wider border-b ${summaryBorderClass} pb-2 ${textMutedClass}`}>
              {language === 'ar' ? 'معلومات إضافية' : language === 'fr' ? 'Informations Supplémentaires' : 'Additional Information'}
            </p>

            {/* Client Name */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-medium mb-2 ${labelClass}`}>
                <User className={`w-4 h-4 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                {t.clientFullName}
              </label>
              <input
                type="text"
                value={step2.clientName}
                onChange={(e) => setStep2({ ...step2, clientName: e.target.value })}
                className={`w-full px-4 py-3 ${inputBgClass} border ${inputBorderClass} rounded-lg ${inputTextClass} placeholder-gray-400 transition-all focus:outline-none focus:border-sand/50 focus:ring-1 focus:ring-sand/30`}
                placeholder={t.enterYourName}
                dir={language === 'ar' ? 'rtl' : 'ltr'}
              />
            </div>

            {/* Return Date */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`flex items-center gap-2 text-sm font-medium mb-2 ${labelClass}`}>
                  <Calendar className={`w-4 h-4 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                  {t.returnDate}
                </label>
                <input
                  type="date"
                  value={step2.returnDate}
                  onChange={(e) => setStep2({ ...step2, returnDate: e.target.value })}
                  className={`w-full px-4 py-3 ${inputBgClass} border ${inputBorderClass} rounded-lg ${inputTextClass} transition-all focus:outline-none focus:border-sand/50 focus:ring-1 focus:ring-sand/30`}
                />
              </div>
              <div>
                <label className={`flex items-center gap-2 text-sm font-medium mb-2 ${labelClass}`}>
                  <Clock className={`w-4 h-4 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                  {t.returnTime}
                </label>
                <input
                  type="time"
                  value={step2.returnTime}
                  onChange={(e) => setStep2({ ...step2, returnTime: e.target.value })}
                  className={`w-full px-4 py-3 ${inputBgClass} border ${inputBorderClass} rounded-lg ${inputTextClass} transition-all focus:outline-none focus:border-sand/50 focus:ring-1 focus:ring-sand/30`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-6 ${footerBgClass} border-t ${footerBorderClass}`}>
          <button
            onClick={handleConfirm}
            disabled={!step2.clientName || !step2.returnDate}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
              step2.clientName && step2.returnDate
                ? 'bg-gradient-to-r from-sand-500 to-terracotta-600 text-dark hover:from-sand-400 hover:to-terracotta-500'
                : `${disabledBtnClass} cursor-not-allowed`
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            {t.confirmBooking}
          </button>
          <p className={`text-xs text-center mt-3 ${textMutedClass}`}>
            {language === 'ar' ? 'سيتم فتح الواتساب في نافذة جديدة' : language === 'fr' ? 'WhatsApp s\'ouvrira dans une nouvelle fenêtre' : 'WhatsApp will open in a new window'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
