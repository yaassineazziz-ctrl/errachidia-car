import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface SiteSettings {
  brandName: string;
  brandNameAr: string;
  brandNameFr: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  bio: string;
  bioAr: string;
  bioFr: string;
  hours: string;
  hoursAr: string;
  hoursFr: string;
  address: string;
  addressAr: string;
  addressFr: string;
  logoUrl: string;
}

interface SettingsContextType {
  settings: SiteSettings;
  loading: boolean;
  error: string | null;
  updateSettings: (updates: Partial<SiteSettings>) => Promise<void>;
  getBrandName: (lang: 'ar' | 'fr' | 'en') => string;
  getBio: (lang: 'ar' | 'fr' | 'en') => string;
  getHours: (lang: 'ar' | 'fr' | 'en') => string;
  getAddress: (lang: 'ar' | 'fr' | 'en') => string;
  refreshSettings: () => Promise<void>;
}

const defaultSettings: SiteSettings = {
  brandName: 'Errachidia Car',
  brandNameAr: 'Errachidia Car',
  brandNameFr: 'Errachidia Car',
  phone: '+212 600 000 000',
  whatsapp: '212600000000',
  instagram: '',
  facebook: '',
  bio: 'Reliable car rental services in the heart of Errachidia. Discover the magic of the Moroccan desert with us.',
  bioAr: 'خدمات تأجير سيارات موثوقة في قلب الرشيدية. اكتشف سحر الصحراء المغربية برفقتنا.',
  bioFr: 'Services de location de voitures fiables a Errachidia. Decouvrez la magie du desert marocain avec nous.',
  hours: '24/7',
  hoursAr: '24 ساعة / 7 أيام',
  hoursFr: '24h/24 - 7j/7',
  address: 'Errachidia, Morocco',
  addressAr: 'الرشيدية، المغرب',
  addressFr: 'Errachidia, Maroc',
  logoUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6ec3?w=200&h=200&fit=crop&auto=format',
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const LOADING_TIMEOUT_MS = 2000;

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const fetchPromise = supabase
        .from('settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();

      const timeoutPromise = new Promise<{ data: null; error: Error }>((_, reject) => {
        setTimeout(() => reject(new Error('Settings connection timeout')), LOADING_TIMEOUT_MS);
      });

      const { data, error: fetchError } = await Promise.race([
        fetchPromise,
        timeoutPromise
      ]) as Awaited<typeof fetchPromise>;

      if (fetchError) {
        throw fetchError;
      }

      if (data) {
        const convertedSettings: SiteSettings = {
          brandName: data.brand_name || defaultSettings.brandName,
          brandNameAr: data.brand_name_ar || defaultSettings.brandNameAr,
          brandNameFr: data.brand_name_fr || defaultSettings.brandNameFr,
          phone: data.phone || defaultSettings.phone,
          whatsapp: data.whatsapp || defaultSettings.whatsapp,
          instagram: data.instagram || '',
          facebook: data.facebook || '',
          bio: data.bio || defaultSettings.bio,
          bioAr: data.bio_ar || defaultSettings.bioAr,
          bioFr: data.bio_fr || defaultSettings.bioFr,
          hours: data.hours || defaultSettings.hours,
          hoursAr: data.hours_ar || defaultSettings.hoursAr,
          hoursFr: data.hours_fr || defaultSettings.hoursFr,
          address: data.address || defaultSettings.address,
          addressAr: data.address_ar || defaultSettings.addressAr,
          addressFr: data.address_fr || defaultSettings.addressFr,
          logoUrl: data.logo_url || defaultSettings.logoUrl,
        };
        setSettings(convertedSettings);
      }
    } catch (err) {
      console.error('Failed to fetch settings from Supabase, using defaults:', err);
      setSettings(defaultSettings);
      setError(err instanceof Error ? err.message : 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (updates: Partial<SiteSettings>) => {
    try {
      setError(null);

      const updateData: Record<string, unknown> = {};

      if (updates.brandName !== undefined) updateData.brand_name = updates.brandName;
      if (updates.brandNameAr !== undefined) updateData.brand_name_ar = updates.brandNameAr;
      if (updates.brandNameFr !== undefined) updateData.brand_name_fr = updates.brandNameFr;
      if (updates.phone !== undefined) updateData.phone = updates.phone;
      if (updates.whatsapp !== undefined) updateData.whatsapp = updates.whatsapp;
      if (updates.instagram !== undefined) updateData.instagram = updates.instagram;
      if (updates.facebook !== undefined) updateData.facebook = updates.facebook;
      if (updates.bio !== undefined) updateData.bio = updates.bio;
      if (updates.bioAr !== undefined) updateData.bio_ar = updates.bioAr;
      if (updates.bioFr !== undefined) updateData.bio_fr = updates.bioFr;
      if (updates.hours !== undefined) updateData.hours = updates.hours;
      if (updates.hoursAr !== undefined) updateData.hours_ar = updates.hoursAr;
      if (updates.hoursFr !== undefined) updateData.hours_fr = updates.hoursFr;
      if (updates.address !== undefined) updateData.address = updates.address;
      if (updates.addressAr !== undefined) updateData.address_ar = updates.addressAr;
      if (updates.addressFr !== undefined) updateData.address_fr = updates.addressFr;
      if (updates.logoUrl !== undefined) updateData.logo_url = updates.logoUrl;

      const { error: updateError } = await supabase
        .from('settings')
        .update(updateData)
        .eq('id', 1);

      if (updateError) {
        throw updateError;
      }

      setSettings((prev) => ({ ...prev, ...updates }));
    } catch (err) {
      console.error('Failed to update settings:', err);
      setError(err instanceof Error ? err.message : 'Failed to update settings');
      throw err;
    }
  };

  const getBrandName = (lang: 'ar' | 'fr' | 'en'): string => {
    if (lang === 'ar') return settings.brandNameAr || settings.brandName;
    if (lang === 'fr') return settings.brandNameFr || settings.brandName;
    return settings.brandName;
  };

  const getBio = (lang: 'ar' | 'fr' | 'en'): string => {
    if (lang === 'ar') return settings.bioAr || settings.bio;
    if (lang === 'fr') return settings.bioFr || settings.bio;
    return settings.bio;
  };

  const getHours = (lang: 'ar' | 'fr' | 'en'): string => {
    if (lang === 'ar') return settings.hoursAr || settings.hours;
    if (lang === 'fr') return settings.hoursFr || settings.hours;
    return settings.hours;
  };

  const getAddress = (lang: 'ar' | 'fr' | 'en'): string => {
    if (lang === 'ar') return settings.addressAr || settings.address;
    if (lang === 'fr') return settings.addressFr || settings.address;
    return settings.address;
  };

  const value: SettingsContextType = {
    settings,
    loading,
    error,
    updateSettings,
    getBrandName,
    getBio,
    getHours,
    getAddress,
    refreshSettings: fetchSettings,
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
