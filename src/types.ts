export interface Car {
  id: string;
  name: string;
  nameAr: string;
  nameFr: string;
  price: number;
  image: string;
  fuel: 'diesel' | 'petrol';
  transmission: 'manual' | 'automatic';
  seats: number;
  hasAC: boolean;
  specialNote?: string;
  specialNoteAr?: string;
  specialNoteFr?: string;
}

export interface BookingStep1 {
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  customPickupLocation?: string;
  customDropoffLocation?: string;
}

export interface BookingStep2 {
  carId: string;
  clientName: string;
  returnDate: string;
  returnTime: string;
}

// Pre-populated with 4 popular Moroccan rental cars with high-quality Unsplash images
// This serves as permanent fallback data
export const initialCars: Car[] = [
  {
    id: '1',
    name: 'Dacia Logan',
    nameAr: 'داسيا لوغان',
    nameFr: 'Dacia Logan',
    price: 250,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop&q=80',
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    hasAC: true,
  },
  {
    id: '2',
    name: 'Renault Clio',
    nameAr: 'رينو كليو',
    nameFr: 'Renault Clio',
    price: 300,
    image: 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&auto=format&fit=crop&q=80',
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    hasAC: true,
  },
  {
    id: '3',
    name: 'Dacia Duster',
    nameAr: 'داسيا داستر',
    nameFr: 'Dacia Duster',
    price: 450,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&auto=format&fit=crop&q=80',
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    hasAC: true,
    specialNote: 'Best for Desert',
    specialNoteAr: 'مثالي للصحراء',
    specialNoteFr: 'Idéal pour le Désert',
  },
  {
    id: '4',
    name: 'Volkswagen Golf',
    nameAr: 'فولكس واجن غولف',
    nameFr: 'Volkswagen Golf',
    price: 550,
    image: 'https://images.unsplash.com/photo-1617460753847-d6ecc6d9a7ec?w=800&auto=format&fit=crop&q=80',
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 5,
    hasAC: true,
    specialNote: 'Premium',
    specialNoteAr: 'فاخرة',
    specialNoteFr: 'Premium',
  },
];
