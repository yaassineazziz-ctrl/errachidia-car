import React, { useState, useRef, useEffect } from 'react';
import { Fuel, Settings, Users, Snowflake, ArrowRight, Car as CarIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCars } from '../context/CarContext';
import { useTheme } from '../context/ThemeContext';
import { Car, BookingStep1 } from '../types';
import BookingModal from './BookingModal';

interface FleetProps {
  bookingStep1: BookingStep1;
}

const Fleet: React.FC<FleetProps> = ({ bookingStep1 }) => {
  const { t, language, isRTL } = useLanguage();
  const { cars } = useCars();
  const { isDark } = useTheme();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Ensure cars array is always valid
  const safeCars = cars || [];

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

  const getCarName = (car: Car) => {
    if (language === 'ar') return car.nameAr;
    if (language === 'fr') return car.nameFr;
    return car.name;
  };

  const getSpecialNote = (car: Car) => {
    if (language === 'ar') return car.specialNoteAr;
    if (language === 'fr') return car.specialNoteFr;
    return car.specialNote;
  };

  const handleBookClick = (car: Car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  const sectionBgClass = isDark ? 'bg-dark' : 'bg-gray-50';
  const textPrimaryClass = isDark ? 'text-silver' : 'text-gray-900';
  const textSecondaryClass = isDark ? 'text-silver-600' : 'text-gray-500';
  const cardBgClass = isDark ? 'bg-dark-700' : 'bg-white';
  const cardHoverBorderClass = isDark ? 'hover:border-sand/25' : 'hover:border-sand/40';
  const cardBorderClass = isDark ? 'border-sand/10' : 'border-gray-200';
  const overlayClass = isDark ? 'from-dark via-dark/40' : 'from-white/80 via-white/40';
  const btnLuxuryClass = isDark
    ? 'bg-dark-700 text-silver border-sand/40 hover:border-sand hover:text-sand'
    : 'bg-gray-100 text-gray-800 border-sand/30 hover:border-sand-500 hover:text-sand-700';

  return (
    <>
      <section
        id="fleet"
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
              <CarIcon className={`w-5 h-5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
              <span className={`text-sm font-medium ${isDark ? 'text-sand' : 'text-sand-700'}`}>
                {language === 'ar' ? 'اختر سيارتك' : language === 'fr' ? 'Choisissez' : 'Select'}
              </span>
            </div>
            <h2
              className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              } ${textPrimaryClass}`}
            >
              {t.fleetTitle}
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
              {t.fleetSubtitle}
            </p>
          </div>

          {/* Cars Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {safeCars.map((car, index) => (
              <div
                key={car.id}
                className={`group ${cardBgClass} rounded-2xl overflow-hidden transition-all duration-700 border ${cardBorderClass} ${cardHoverBorderClass} hover:shadow-xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={car.image}
                    alt={getCarName(car)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${overlayClass} to-transparent`} />

                  {/* Special Note Badge */}
                  {getSpecialNote(car) && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-sand to-terracotta text-dark px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                      {getSpecialNote(car)}
                    </div>
                  )}

                  {/* Price Tag */}
                  <div className={`absolute bottom-4 left-4 ${isDark ? 'bg-dark-900/90' : 'bg-white/90'} backdrop-blur-sm px-4 py-2 rounded-lg border ${isDark ? 'border-sand/30' : 'border-sand/20'}`}>
                    <div className="flex items-baseline gap-1">
                      <span className={`text-3xl font-bold ${isDark ? 'text-sand' : 'text-sand-600'}`}>{car.price}</span>
                      <span className={`text-sm ${isDark ? 'text-silver-600' : 'text-gray-500'}`}>DH</span>
                      <span className={`text-xs ${isDark ? 'text-silver-500' : 'text-gray-400'}`}>/ {t.perDay}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className={`text-xl font-bold mb-3 group-hover:text-sand transition-colors duration-300 ${textPrimaryClass}`}>
                    {getCarName(car)}
                  </h3>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${isDark ? 'bg-dark-600 text-silver-500' : 'bg-gray-100 text-gray-600'} text-sm`}>
                      <Fuel className={`w-3.5 h-3.5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                      <span>
                        {car.fuel === 'diesel' ? t.carSpecs.diesel : t.carSpecs.petrol}
                      </span>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${isDark ? 'bg-dark-600 text-silver-500' : 'bg-gray-100 text-gray-600'} text-sm`}>
                      <Settings className={`w-3.5 h-3.5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                      <span>
                        {car.transmission === 'manual' ? t.carSpecs.manual : t.carSpecs.automatic}
                      </span>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${isDark ? 'bg-dark-600 text-silver-500' : 'bg-gray-100 text-gray-600'} text-sm`}>
                      <Users className={`w-3.5 h-3.5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                      <span>{car.seats} {t.carSpecs.seats}</span>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${isDark ? 'bg-dark-600 text-silver-500' : 'bg-gray-100 text-gray-600'} text-sm`}>
                      <Snowflake className={`w-3.5 h-3.5 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
                      <span>{car.hasAC ? t.carSpecs.ac : '-'}</span>
                    </div>
                  </div>

                  {/* Book Button */}
                  <button
                    onClick={() => handleBookClick(car)}
                    className={`w-full py-3 rounded-lg font-semibold border transition-all duration-300 group relative overflow-hidden ${btnLuxuryClass}`}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {t.bookNow}
                      <ArrowRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cars Count */}
          <div
            className={`mt-16 text-center transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className={`inline-flex items-center gap-4 px-8 py-4 rounded-2xl ${isDark ? 'bg-dark-700/50 border-dark-500' : 'bg-white border-gray-200'} border`}>
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${isDark ? 'bg-sand/10 border-sand/20' : 'bg-sand/10 border-sand/30'} border`}>
                <CarIcon className={`w-7 h-7 ${isDark ? 'text-sand' : 'text-sand-600'}`} />
              </div>
              <div className="text-left">
                <p className={`text-3xl font-bold ${textPrimaryClass}`}>{cars.length}</p>
                <p className={`text-sm ${textSecondaryClass}`}>
                  {language === 'ar' ? 'سيارة متاحة للحجز' : language === 'fr' ? 'Véhicules disponibles' : 'Vehicles available'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        car={selectedCar}
        bookingStep1={bookingStep1}
      />
    </>
  );
};

export default Fleet;
