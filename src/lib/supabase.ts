import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type definitions for our database tables
export interface CarRow {
  id: string;
  name: string;
  name_ar: string;
  name_fr: string;
  price: number;
  image: string;
  fuel: 'diesel' | 'petrol';
  transmission: 'manual' | 'automatic';
  seats: number;
  has_ac: boolean;
  special_note: string | null;
  special_note_ar: string | null;
  special_note_fr: string | null;
  created_at: string;
  updated_at: string;
}

export interface SettingsRow {
  id: number;
  brand_name: string;
  brand_name_ar: string;
  brand_name_fr: string;
  phone: string;
  whatsapp: string;
  instagram: string | null;
  facebook: string | null;
  bio: string;
  bio_ar: string;
  bio_fr: string;
  hours: string;
  hours_ar: string;
  hours_fr: string;
  address: string;
  address_ar: string;
  address_fr: string;
  logo_url: string | null;
  created_at: string;
  updated_at: string;
}

// Helper to convert database row to frontend Car type
export function carRowToCar(row: CarRow) {
  return {
    id: row.id,
    name: row.name,
    nameAr: row.name_ar,
    nameFr: row.name_fr,
    price: row.price,
    image: row.image,
    fuel: row.fuel,
    transmission: row.transmission,
    seats: row.seats,
    hasAC: row.has_ac,
    specialNote: row.special_note || undefined,
    specialNoteAr: row.special_note_ar || undefined,
    specialNoteFr: row.special_note_fr || undefined,
  };
}

// Helper to convert frontend Car type to database insert
export function carToInsert(car: Omit<CarRow, 'id' | 'created_at' | 'updated_at'>) {
  return {
    name: car.name,
    name_ar: car.name_ar,
    name_fr: car.name_fr,
    price: car.price,
    image: car.image,
    fuel: car.fuel,
    transmission: car.transmission,
    seats: car.seats,
    has_ac: car.has_ac,
    special_note: car.special_note,
    special_note_ar: car.special_note_ar,
    special_note_fr: car.special_note_fr,
  };
}
