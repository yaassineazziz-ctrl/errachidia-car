import React, { useState, useCallback } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Fleet from '../components/Fleet';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import { BookingStep1 } from '../types';

interface HomeProps {
  onTripleClick: () => void;
}

const Home: React.FC<HomeProps> = ({ onTripleClick }) => {
  const { isDark } = useTheme();
  const [bookingStep1, setBookingStep1] = useState<BookingStep1>({
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    pickupTime: '09:00',
    customPickupLocation: '',
    customDropoffLocation: '',
  });

  const handleSearch = useCallback((data: BookingStep1) => {
    setBookingStep1(data);
  }, []);

  const bgClass = isDark ? 'bg-dark' : 'bg-gray-50';

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header onTripleClick={onTripleClick} />
      <main>
        <Hero onSearch={handleSearch} />
        <Fleet bookingStep1={bookingStep1} />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
