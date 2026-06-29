import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { supabase, carRowToCar } from '../lib/supabase';
import { Car, initialCars } from '../types';

interface CarContextType {
  cars: Car[];
  loading: boolean;
  error: string | null;
  addCar: (car: Omit<Car, 'id'>) => Promise<void>;
  updateCar: (id: string, updates: Partial<Car>) => Promise<void>;
  deleteCar: (id: string) => Promise<void>;
  getCarById: (id: string) => Car | undefined;
  refreshCars: () => Promise<void>;
}

const CarContext = createContext<CarContextType | undefined>(undefined);

const LOADING_TIMEOUT_MS = 2000;

export const CarProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cars, setCars] = useState<Car[]>(initialCars);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);

  const fetchCars = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const fetchPromise = supabase
        .from('cars')
        .select('*')
        .order('created_at', { ascending: true });

      const timeoutPromise = new Promise<{ data: null; error: Error }>((_, reject) => {
        setTimeout(() => reject(new Error('Database connection timeout')), LOADING_TIMEOUT_MS);
      });

      const { data, error: fetchError } = await Promise.race([
        fetchPromise,
        timeoutPromise
      ]) as Awaited<typeof fetchPromise>;

      if (fetchError) {
        throw fetchError;
      }

      if (data && Array.isArray(data) && data.length > 0) {
        const convertedCars = data.map(carRowToCar);
        setCars(convertedCars);
        setUsedFallback(false);
      } else if (!usedFallback) {
        setCars(initialCars);
        setUsedFallback(true);
      }
    } catch (err) {
      console.error('Failed to fetch cars from Supabase, using fallback:', err);
      if (!usedFallback) {
        setCars(initialCars);
        setUsedFallback(true);
      }
      setError(err instanceof Error ? err.message : 'Failed to load cars');
    } finally {
      setLoading(false);
    }
  }, [usedFallback]);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  const addCar = async (carData: Omit<Car, 'id'>) => {
    try {
      setError(null);

      const insertData = {
        name: carData.name || '',
        name_ar: carData.nameAr || carData.name || '',
        name_fr: carData.nameFr || carData.name || '',
        price: carData.price || 0,
        image: carData.image || 'https://images.unsplash.com/photo-1580273939456-5d4a3e9a8a0f?w=800&auto=format&fit=crop&q=80',
        fuel: carData.fuel || 'diesel',
        transmission: carData.transmission || 'manual',
        seats: carData.seats || 5,
        has_ac: carData.hasAC !== undefined ? carData.hasAC : true,
        special_note: carData.specialNote || null,
        special_note_ar: carData.specialNoteAr || null,
        special_note_fr: carData.specialNoteFr || null,
      };

      const { data, error: insertError } = await supabase
        .from('cars')
        .insert(insertData)
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      if (data) {
        const newCar = carRowToCar(data);
        setCars((prev) => [...prev, newCar]);
      }
    } catch (err) {
      console.error('Failed to add car:', err);
      setError(err instanceof Error ? err.message : 'Failed to add car');
      throw err;
    }
  };

  const updateCar = async (id: string, updates: Partial<Car>) => {
    try {
      setError(null);

      const updateData: Record<string, unknown> = {};

      if (updates.name !== undefined) updateData.name = updates.name;
      if (updates.nameAr !== undefined) updateData.name_ar = updates.nameAr;
      if (updates.nameFr !== undefined) updateData.name_fr = updates.nameFr;
      if (updates.price !== undefined) updateData.price = updates.price;
      if (updates.image !== undefined) updateData.image = updates.image;
      if (updates.fuel !== undefined) updateData.fuel = updates.fuel;
      if (updates.transmission !== undefined) updateData.transmission = updates.transmission;
      if (updates.seats !== undefined) updateData.seats = updates.seats;
      if (updates.hasAC !== undefined) updateData.has_ac = updates.hasAC;
      if (updates.specialNote !== undefined) updateData.special_note = updates.specialNote;
      if (updates.specialNoteAr !== undefined) updateData.special_note_ar = updates.specialNoteAr;
      if (updates.specialNoteFr !== undefined) updateData.special_note_fr = updates.specialNoteFr;

      const { error: updateError } = await supabase
        .from('cars')
        .update(updateData)
        .eq('id', id);

      if (updateError) {
        throw updateError;
      }

      setCars((prev) =>
        prev.map((car) => (car.id === id ? { ...car, ...updates } : car))
      );
    } catch (err) {
      console.error('Failed to update car:', err);
      setError(err instanceof Error ? err.message : 'Failed to update car');
      throw err;
    }
  };

  const deleteCar = async (id: string) => {
    try {
      setError(null);

      const { error: deleteError } = await supabase
        .from('cars')
        .delete()
        .eq('id', id);

      if (deleteError) {
        throw deleteError;
      }

      setCars((prev) => prev.filter((car) => car.id !== id));
    } catch (err) {
      console.error('Failed to delete car:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete car');
      throw err;
    }
  };

  const getCarById = useCallback((id: string): Car | undefined => {
    return cars.find((car) => car.id === id);
  }, [cars]);

  const value: CarContextType = {
    cars: cars || initialCars,
    loading,
    error,
    addCar,
    updateCar,
    deleteCar,
    getCarById,
    refreshCars: fetchCars,
  };

  return <CarContext.Provider value={value}>{children}</CarContext.Provider>;
};

export const useCars = (): CarContextType => {
  const context = useContext(CarContext);
  if (!context) {
    throw new Error('useCars must be used within a CarProvider');
  }
  return context;
};
