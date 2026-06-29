import React, { useState, useEffect, useRef } from 'react';
import {
  Lock, LogOut, Plus, Edit2, Trash2, Save, X, Car, DollarSign, Users, AlertCircle, Check,
  Settings, Phone, Globe, Instagram, Facebook, FileText, MapPin, Clock, ArrowLeft, Eye, EyeOff, Mail,
  Download, Upload, Image
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCars } from '../context/CarContext';
import { useSettings } from '../context/SettingsContext';
import { Car as CarType } from '../types';

interface AdminDashboardProps {
  onClose: () => void;
}

const VALID_EMAIL = 'admin@agency-control.com';
const VALID_PASSWORD = 'super_secure_access_2026';
const LOCKOUT_DURATION = 15 * 60 * 1000;
const MAX_ATTEMPTS = 3;

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const { t, language } = useLanguage();
  const { cars, addCar, updateCar, deleteCar } = useCars();
  const { settings, updateSettings } = useSettings();
  const emailInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [lockoutEndTime, setLockoutEndTime] = useState<number | null>(null);
  const [remainingTime, setRemainingTime] = useState<string>('');

  const [activeTab, setActiveTab] = useState<'fleet' | 'settings' | 'backup'>('fleet');
  const [editingCar, setEditingCar] = useState<CarType | null>(null);
  const [isAddingCar, setIsAddingCar] = useState(false);
  const [newCar, setNewCar] = useState({
    name: '', nameAr: '', nameFr: '', price: '', image: '',
    fuel: 'diesel' as 'diesel' | 'petrol', transmission: 'manual' as 'manual' | 'automatic',
    seats: 5, hasAC: true, specialNote: '', specialNoteAr: '', specialNoteFr: '',
  });

  const [editSettings, setEditSettings] = useState(settings);

  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    try {
      const storedLockout = localStorage.getItem('errachidia-car-lockout');
      if (storedLockout) {
        const lockoutEnd = parseInt(storedLockout);
        if (Date.now() < lockoutEnd) {
          setIsLockedOut(true);
          setLockoutEndTime(lockoutEnd);
        } else {
          localStorage.removeItem('errachidia-car-lockout');
        }
      }
    } catch {
      // Ignore errors
    }
  }, []);

  useEffect(() => {
    if (!isLockedOut || !lockoutEndTime) return;

    const interval = setInterval(() => {
      const remaining = lockoutEndTime - Date.now();
      if (remaining <= 0) {
        setIsLockedOut(false);
        setLockoutEndTime(null);
        setRemainingTime('');
        setFailedAttempts(0);
        localStorage.removeItem('errachidia-car-lockout');
      } else {
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        setRemainingTime(`${minutes}:${seconds.toString().padStart(2, '0')}`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isLockedOut, lockoutEndTime]);

  useEffect(() => {
    if (emailInputRef.current && !isAuthenticated && !isLockedOut) {
      emailInputRef.current.focus();
    }
  }, [isAuthenticated, isLockedOut]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (isLockedOut) return;

    if (loginForm.email === VALID_EMAIL && loginForm.password === VALID_PASSWORD) {
      setIsAuthenticated(true);
      setLoginError('');
      setFailedAttempts(0);
      setLoginForm({ email: '', password: '' });
    } else {
      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);

      if (newAttempts >= MAX_ATTEMPTS) {
        const lockoutEnd = Date.now() + LOCKOUT_DURATION;
        setIsLockedOut(true);
        setLockoutEndTime(lockoutEnd);
        setLoginError('');
        try {
          localStorage.setItem('errachidia-car-lockout', lockoutEnd.toString());
        } catch {
          // Ignore errors
        }
      } else {
        setLoginError(t.invalidCredentials);
      }

      setLoginForm({ email: '', password: '' });
      if (emailInputRef.current) {
        emailInputRef.current.focus();
      }
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    onClose();
  };

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddCar = async () => {
    if (!newCar.name || !newCar.price) {
      showNotification('error', language === 'ar' ? 'جميع الحقول مطلوبة' : 'Please fill required fields');
      return;
    }

    try {
      await addCar({
        name: newCar.name,
        nameAr: newCar.nameAr || newCar.name,
        nameFr: newCar.nameFr || newCar.name,
        price: parseInt(newCar.price) || 0,
        image: newCar.image || 'https://images.unsplash.com/photo-1580273939456-5d4a3e9a8a0f?w=800&auto=format&fit=crop&q=80',
        fuel: newCar.fuel,
        transmission: newCar.transmission,
        seats: newCar.seats || 5,
        hasAC: newCar.hasAC,
        specialNote: newCar.specialNote || undefined,
        specialNoteAr: newCar.specialNoteAr || undefined,
        specialNoteFr: newCar.specialNoteFr || undefined,
      });

      setNewCar({
        name: '', nameAr: '', nameFr: '', price: '', image: '',
        fuel: 'diesel', transmission: 'manual', seats: 5, hasAC: true,
        specialNote: '', specialNoteAr: '', specialNoteFr: '',
      });
      setIsAddingCar(false);
      showNotification('success', t.carAdded);
    } catch {
      showNotification('error', language === 'ar' ? 'خطأ في الإضافة' : 'Error adding car');
    }
  };

  const handleUpdateCar = async () => {
    if (!editingCar) return;
    try {
      await updateCar(editingCar.id, editingCar);
      setEditingCar(null);
      showNotification('success', t.carUpdated);
    } catch {
      showNotification('error', language === 'ar' ? 'خطأ في التحديث' : 'Error updating car');
    }
  };

  const handleDeleteCar = async (id: string) => {
    if (window.confirm(t.confirmDelete)) {
      try {
        await deleteCar(id);
        showNotification('success', t.carDeleted);
      } catch {
        showNotification('error', language === 'ar' ? 'خطأ في الحذف' : 'Error deleting car');
      }
    }
  };

  const handleSaveSettings = async () => {
    try {
      await updateSettings(editSettings);
      showNotification('success', t.settingsSaved);
    } catch {
      showNotification('error', language === 'ar' ? 'خطأ في الحفظ' : 'Error saving settings');
    }
  };

  // Export data as JSON file
  const handleExportData = () => {
    try {
      const data = {
        cars: cars || [],
        settings: settings || {},
        exportDate: new Date().toISOString(),
        version: '1.0'
      };
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'rih_rental_backup.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showNotification('success', t.dataExported);
    } catch {
      showNotification('error', language === 'ar' ? 'خطأ في التصدير' : 'Export error');
    }
  };

  // Import data from JSON file
  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        // Validate and import cars
        if (data.cars && Array.isArray(data.cars)) {
          const validCars = data.cars.filter((car: Record<string, unknown>) =>
            car && typeof car === 'object' && 'id' in car && 'name' in car && 'price' in car
          );
          if (validCars.length > 0) {
            localStorage.setItem('errachidia-car-fleet', JSON.stringify(validCars));
          }
        }

        // Validate and import settings
        if (data.settings && typeof data.settings === 'object') {
          const currentSettings = localStorage.getItem('errachidia-car-settings');
          const parsedCurrent = currentSettings ? JSON.parse(currentSettings) : {};
          const mergedSettings = { ...parsedCurrent, ...data.settings };
          localStorage.setItem('errachidia-car-settings', JSON.stringify(mergedSettings));
        }

        showNotification('success', t.dataImported);
        // Reload to apply imported data
        setTimeout(() => window.location.reload(), 1000);
      } catch {
        showNotification('error', t.importError);
      }
    };
    reader.readAsText(file);
    // Reset file input
    event.target.value = '';
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-dark flex items-center justify-center p-4 z-50">
        <div className="bg-dark-700 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-dark-500">
          <div className="bg-dark-600 p-8 text-center border-b border-dark-500">
            <div className="w-20 h-20 bg-dark-700 border-2 border-amber-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-10 h-10 text-amber-500" />
            </div>
            <h1 className="text-2xl font-bold text-silver">{t.adminLogin}</h1>
            <div className="flex items-center justify-center gap-2 mt-2">
              <Settings className="w-4 h-4 text-amber-500" />
              <span className="text-amber-500 text-sm">{t.siteName}</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-8">
            {isLockedOut ? (
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                  <Lock className="w-8 h-8 text-red-400" />
                </div>
                <p className="text-red-400 font-semibold mb-2">{t.lockoutMessage}</p>
                <p className="text-3xl font-bold text-silver mb-4">{remainingTime}</p>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-xl bg-dark-600 text-silver-600 hover:text-silver transition-colors"
                >
                  {t.backToSite}
                </button>
              </div>
            ) : (
              <>
                {loginError && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 text-red-400">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm">{loginError}</p>
                  </div>
                )}

                {failedAttempts > 0 && failedAttempts < MAX_ATTEMPTS && (
                  <div className="mb-6 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 text-sm text-center">
                    {language === 'ar'
                      ? `${MAX_ATTEMPTS - failedAttempts} محاولات متبقية`
                      : language === 'fr'
                      ? `${MAX_ATTEMPTS - failedAttempts} tentatives restantes`
                      : `${MAX_ATTEMPTS - failedAttempts} attempts remaining`}
                  </div>
                )}

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-silver-600 mb-2">{t.adminEmail}</label>
                    <div className="relative">
                      <Mail className="absolute top-1/2 left-4 -translate-y-1/2 w-5 h-5 text-amber-500" />
                      <input
                        ref={emailInputRef}
                        type="email"
                        value={loginForm.email}
                        onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                        className="input-sahara pl-12"
                        placeholder="admin@example.com"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-silver-600 mb-2">{t.adminPassword}</label>
                    <div className="relative">
                      <Lock className="absolute top-1/2 left-4 -translate-y-1/2 w-5 h-5 text-amber-500" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        className="input-sahara pl-12 pr-12"
                        placeholder="••••••••"
                        required
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute top-1/2 right-4 -translate-y-1/2 text-silver-600 hover:text-silver"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-8 btn-primary py-4 text-lg"
                >
                  {t.login}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full mt-4 py-3 text-silver-600 hover:text-silver transition-colors flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                  {t.backToSite}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="fixed inset-0 bg-dark flex flex-col z-50">
      {/* Top Navigation */}
      <nav className="bg-dark-700 border-b border-dark-500">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-dark-600 border border-amber-500/20 rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-silver">{t.dashboard}</h1>
                <p className="text-xs text-amber-500">{settings.brandName}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Tabs */}
              <div className="hidden md:flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('fleet')}
                  className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'fleet' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'text-silver-600 hover:text-silver'}`}
                >
                  <Car className="w-4 h-4 inline mr-2" />
                  {t.manageFleet}
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'settings' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'text-silver-600 hover:text-silver'}`}
                >
                  <Settings className="w-4 h-4 inline mr-2" />
                  {t.siteSettings}
                </button>
                <button
                  onClick={() => setActiveTab('backup')}
                  className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'backup' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'text-silver-600 hover:text-silver'}`}
                >
                  <Download className="w-4 h-4 inline mr-2" />
                  {t.dataBackup}
                </button>
              </div>

              <button
                onClick={onClose}
                className="text-silver-600 hover:text-silver text-sm transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">{t.backToSite}</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-dark-600 border border-dark-500 rounded-lg text-silver hover:border-amber-500/30 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">{t.logout}</span>
              </button>
            </div>
          </div>

          {/* Mobile Tabs */}
          <div className="flex md:hidden items-center gap-2 mt-4">
            <button
              onClick={() => setActiveTab('fleet')}
              className={`flex-1 px-4 py-2 rounded-lg transition-all text-center ${activeTab === 'fleet' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'text-silver-600'}`}
            >
              {t.manageFleet}
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex-1 px-4 py-2 rounded-lg transition-all text-center ${activeTab === 'settings' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'text-silver-600'}`}
            >
              {t.siteSettings}
            </button>
            <button
              onClick={() => setActiveTab('backup')}
              className={`flex-1 px-4 py-2 rounded-lg transition-all text-center ${activeTab === 'backup' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'text-silver-600'}`}
            >
              {t.dataBackup}
            </button>
          </div>
        </div>
      </nav>

      {/* Notification */}
      {notification && (
        <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-fade-in-up ${notification.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-500 text-white'}`}>
          {notification.type === 'success' ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <p className="font-medium">{notification.message}</p>
        </div>
      )}

      <div className="flex-1 overflow-auto">
        <div className="container mx-auto px-4 py-8">
          {/* Fleet Management Tab */}
          {activeTab === 'fleet' && (
            <>
              {/* Stats */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-dark-700 rounded-2xl p-6 border border-dark-500">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-dark-600 border border-amber-500/10 rounded-xl flex items-center justify-center">
                      <Car className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-sm text-silver-600">{t.totalCars}</p>
                      <p className="text-2xl font-bold text-silver">{cars.length}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-dark-700 rounded-2xl p-6 border border-dark-500">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-dark-600 border border-amber-500/10 rounded-xl flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-sm text-silver-600">{t.avgPrice}</p>
                      <p className="text-2xl font-bold text-silver">
                        {cars.length > 0 ? Math.round(cars.reduce((acc, car) => acc + car.price, 0) / cars.length) : 0} DH
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-dark-700 rounded-2xl p-6 border border-dark-500">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-dark-600 border border-amber-500/10 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-sm text-silver-600">{t.maxSeats}</p>
                      <p className="text-2xl font-bold text-silver">
                        {cars.length > 0 ? Math.max(...cars.map(car => car.seats)) : 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Add Car Button */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-silver">{t.manageFleet}</h2>
                <button onClick={() => setIsAddingCar(true)} className="btn-primary flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  {t.addCar}
                </button>
              </div>

              {/* Add Car Form */}
              {isAddingCar && (
                <div className="bg-dark-700 rounded-2xl border border-dark-500 p-6 mb-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-silver">{t.addCar}</h3>
                    <button onClick={() => setIsAddingCar(false)} className="text-silver-600 hover:text-silver transition-colors">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-silver-500 mb-1">{t.carName} (EN) *</label>
                      <input type="text" value={newCar.name} onChange={(e) => setNewCar({ ...newCar, name: e.target.value })} className="input-sahara" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-silver-500 mb-1">{t.carName} (AR)</label>
                      <input type="text" value={newCar.nameAr} onChange={(e) => setNewCar({ ...newCar, nameAr: e.target.value })} className="input-sahara" dir="rtl" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-silver-500 mb-1">{t.carName} (FR)</label>
                      <input type="text" value={newCar.nameFr} onChange={(e) => setNewCar({ ...newCar, nameFr: e.target.value })} className="input-sahara" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-silver-500 mb-1">{t.carPrice} *</label>
                      <input type="number" value={newCar.price} onChange={(e) => setNewCar({ ...newCar, price: e.target.value })} className="input-sahara" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-silver-500 mb-1">{t.carImage}</label>
                      <input type="url" value={newCar.image} onChange={(e) => setNewCar({ ...newCar, image: e.target.value })} className="input-sahara" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-silver-500 mb-1">{t.carFuel}</label>
                      <select value={newCar.fuel} onChange={(e) => setNewCar({ ...newCar, fuel: e.target.value as 'diesel' | 'petrol' })} className="input-sahara">
                        <option value="diesel">{t.carSpecs.diesel}</option>
                        <option value="petrol">{t.carSpecs.petrol}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-silver-500 mb-1">{t.carTransmission}</label>
                      <select value={newCar.transmission} onChange={(e) => setNewCar({ ...newCar, transmission: e.target.value as 'manual' | 'automatic' })} className="input-sahara">
                        <option value="manual">{t.carSpecs.manual}</option>
                        <option value="automatic">{t.carSpecs.automatic}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-silver-500 mb-1">{t.carSeats}</label>
                      <input type="number" min="2" max="9" value={newCar.seats} onChange={(e) => setNewCar({ ...newCar, seats: parseInt(e.target.value) || 5 })} className="input-sahara" />
                    </div>
                    <div className="flex items-center gap-3 pt-6">
                      <input type="checkbox" id="hasACNew" checked={newCar.hasAC} onChange={(e) => setNewCar({ ...newCar, hasAC: e.target.checked })} className="w-5 h-5" />
                      <label htmlFor="hasACNew" className="text-sm text-silver-400">{t.hasAC}</label>
                    </div>
                  </div>
                  <div className="flex justify-end gap-4 mt-6 pt-6 border-t border-dark-500">
                    <button onClick={() => setIsAddingCar(false)} className="px-6 py-2 text-silver-600 hover:text-silver transition-colors">{t.cancel}</button>
                    <button onClick={handleAddCar} className="btn-primary flex items-center gap-2">
                      <Save className="w-5 h-5" />
                      {t.save}
                    </button>
                  </div>
                </div>
              )}

              {/* Cars List */}
              <div className="bg-dark-700 rounded-2xl border border-dark-500 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-dark-600 border-b border-dark-500">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-silver-400">{t.carImage}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-silver-400">{t.carName}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-silver-400">{t.carPrice}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-silver-400">{t.carFuel}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-silver-400">{t.carTransmission}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-silver-400">{t.carSeats}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-silver-400">{t.actions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-500">
                      {(cars || []).map((car) => (
                        <tr key={car.id} className="hover:bg-dark-600/50 transition-colors">
                          {editingCar?.id === car.id ? (
                            <>
                              <td className="px-6 py-4"><input type="url" value={editingCar.image} onChange={(e) => setEditingCar({ ...editingCar, image: e.target.value })} className="input-sahara text-sm w-32" /></td>
                              <td className="px-6 py-4"><input type="text" value={editingCar.name} onChange={(e) => setEditingCar({ ...editingCar, name: e.target.value })} className="input-sahara text-sm" /></td>
                              <td className="px-6 py-4"><input type="number" value={editingCar.price} onChange={(e) => setEditingCar({ ...editingCar, price: parseInt(e.target.value) || 0 })} className="input-sahara text-sm w-20" /></td>
                              <td className="px-6 py-4">
                                <select value={editingCar.fuel} onChange={(e) => setEditingCar({ ...editingCar, fuel: e.target.value as 'diesel' | 'petrol' })} className="input-sahara text-sm">
                                  <option value="diesel">{t.carSpecs.diesel}</option>
                                  <option value="petrol">{t.carSpecs.petrol}</option>
                                </select>
                              </td>
                              <td className="px-6 py-4">
                                <select value={editingCar.transmission} onChange={(e) => setEditingCar({ ...editingCar, transmission: e.target.value as 'manual' | 'automatic' })} className="input-sahara text-sm">
                                  <option value="manual">{t.carSpecs.manual}</option>
                                  <option value="automatic">{t.carSpecs.automatic}</option>
                                </select>
                              </td>
                              <td className="px-6 py-4"><input type="number" value={editingCar.seats} onChange={(e) => setEditingCar({ ...editingCar, seats: parseInt(e.target.value) || 5 })} className="input-sahara text-sm w-16" /></td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <button onClick={handleUpdateCar} className="p-2 bg-green-600/20 hover:bg-green-600/30 rounded-lg text-green-500 transition-colors"><Check className="w-5 h-5" /></button>
                                  <button onClick={() => setEditingCar(null)} className="p-2 bg-dark-600 hover:bg-dark-500 rounded-lg text-silver-400 transition-colors"><X className="w-5 h-5" /></button>
                                </div>
                              </td>
                            </>
                          ) : (
                            <>
                              <td className="px-6 py-4"><img src={car.image} alt={car.name} className="w-16 h-12 object-cover rounded-lg" /></td>
                              <td className="px-6 py-4">
                                <div className="font-medium text-silver">{car.name}</div>
                                <div className="text-xs text-silver-600">{car.nameAr}</div>
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-baseline gap-1">
                                  <span className="font-bold text-amber-400">{car.price}</span>
                                  <span className="text-sm text-silver-600">DH</span>
                                </div>
                              </td>
                              <td className="px-6 py-4"><span className="spec-badge">{car.fuel === 'diesel' ? t.carSpecs.diesel : t.carSpecs.petrol}</span></td>
                              <td className="px-6 py-4"><span className="spec-badge">{car.transmission === 'manual' ? t.carSpecs.manual : t.carSpecs.automatic}</span></td>
                              <td className="px-6 py-4"><div className="flex items-center gap-1 text-silver"><Users className="w-4 h-4" /><span>{car.seats}</span></div></td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <button onClick={() => setEditingCar(car)} className="p-2 bg-amber-500/10 hover:bg-amber-500/20 rounded-lg text-amber-400 transition-colors"><Edit2 className="w-5 h-5" /></button>
                                  <button onClick={() => handleDeleteCar(car.id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-red-400 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                </div>
                              </td>
                            </>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {cars.length === 0 && (
                  <div className="text-center py-12 text-silver-600">
                    <Car className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <p>{language === 'ar' ? 'لا توجد سيارات' : 'No cars found'}</p>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Site Settings Tab */}
          {activeTab === 'settings' && (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-xl font-bold text-silver mb-6">{t.siteSettings}</h2>
              <div className="bg-dark-700 rounded-2xl border border-dark-500 p-6 space-y-6">
                {/* Logo URL */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                    <Image className="w-4 h-4 text-amber-500" />
                    {t.logoUrl}
                  </label>
                  <input
                    type="url"
                    value={editSettings.logoUrl || ''}
                    onChange={(e) => setEditSettings({ ...editSettings, logoUrl: e.target.value })}
                    className="input-sahara"
                    placeholder="https://example.com/logo.png"
                  />
                  <p className="text-xs text-silver-700 mt-1">{t.logoDescription}</p>
                </div>

                {/* Brand Name */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                    <Globe className="w-4 h-4 text-amber-500" />
                    {t.brandName}
                  </label>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-silver-700 mb-1 block">English</label>
                      <input type="text" value={editSettings.brandName} onChange={(e) => setEditSettings({ ...editSettings, brandName: e.target.value })} className="input-sahara" />
                    </div>
                    <div>
                      <label className="text-xs text-silver-700 mb-1 block">العربية</label>
                      <input type="text" value={editSettings.brandNameAr} onChange={(e) => setEditSettings({ ...editSettings, brandNameAr: e.target.value })} className="input-sahara" dir="rtl" />
                    </div>
                    <div>
                      <label className="text-xs text-silver-700 mb-1 block">Français</label>
                      <input type="text" value={editSettings.brandNameFr} onChange={(e) => setEditSettings({ ...editSettings, brandNameFr: e.target.value })} className="input-sahara" />
                    </div>
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                      <Phone className="w-4 h-4 text-amber-500" />
                      {t.phoneNumber}
                    </label>
                    <input type="tel" value={editSettings.phone} onChange={(e) => setEditSettings({ ...editSettings, phone: e.target.value })} className="input-sahara" />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                      <Phone className="w-4 h-4 text-amber-500" />
                      {t.whatsappNumber}
                    </label>
                    <input type="text" value={editSettings.whatsapp} onChange={(e) => setEditSettings({ ...editSettings, whatsapp: e.target.value })} className="input-sahara" placeholder="212600000000" />
                  </div>
                </div>

                {/* Social Links */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                      <Instagram className="w-4 h-4 text-amber-500" />
                      {t.instagramLink}
                    </label>
                    <input type="url" value={editSettings.instagram} onChange={(e) => setEditSettings({ ...editSettings, instagram: e.target.value })} className="input-sahara" placeholder="https://instagram.com/..." />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                      <Facebook className="w-4 h-4 text-amber-500" />
                      {t.facebookLink}
                    </label>
                    <input type="url" value={editSettings.facebook} onChange={(e) => setEditSettings({ ...editSettings, facebook: e.target.value })} className="input-sahara" placeholder="https://facebook.com/..." />
                  </div>
                </div>

                {/* Agency Bio */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                    <FileText className="w-4 h-4 text-amber-500" />
                    {t.agencyBio}
                  </label>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-silver-700 mb-1 block">English</label>
                      <textarea value={editSettings.bio} onChange={(e) => setEditSettings({ ...editSettings, bio: e.target.value })} rows={3} className="input-sahara" />
                    </div>
                    <div>
                      <label className="text-xs text-silver-700 mb-1 block">العربية</label>
                      <textarea value={editSettings.bioAr} onChange={(e) => setEditSettings({ ...editSettings, bioAr: e.target.value })} rows={3} className="input-sahara" dir="rtl" />
                    </div>
                    <div>
                      <label className="text-xs text-silver-700 mb-1 block">Français</label>
                      <textarea value={editSettings.bioFr} onChange={(e) => setEditSettings({ ...editSettings, bioFr: e.target.value })} rows={3} className="input-sahara" />
                    </div>
                  </div>
                </div>

                {/* Hours & Address */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                      <Clock className="w-4 h-4 text-amber-500" />
                      {t.agencyHours}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <input type="text" value={editSettings.hours} onChange={(e) => setEditSettings({ ...editSettings, hours: e.target.value })} className="input-sahara" placeholder="EN" />
                      <input type="text" value={editSettings.hoursAr} onChange={(e) => setEditSettings({ ...editSettings, hoursAr: e.target.value })} className="input-sahara" placeholder="AR" dir="rtl" />
                      <input type="text" value={editSettings.hoursFr} onChange={(e) => setEditSettings({ ...editSettings, hoursFr: e.target.value })} className="input-sahara" placeholder="FR" />
                    </div>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-silver-600 mb-2">
                      <MapPin className="w-4 h-4 text-amber-500" />
                      {t.agencyAddress}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <input type="text" value={editSettings.address} onChange={(e) => setEditSettings({ ...editSettings, address: e.target.value })} className="input-sahara" placeholder="EN" />
                      <input type="text" value={editSettings.addressAr} onChange={(e) => setEditSettings({ ...editSettings, addressAr: e.target.value })} className="input-sahara" placeholder="AR" dir="rtl" />
                      <input type="text" value={editSettings.addressFr} onChange={(e) => setEditSettings({ ...editSettings, addressFr: e.target.value })} className="input-sahara" placeholder="FR" />
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end pt-6 border-t border-dark-500">
                  <button onClick={handleSaveSettings} className="btn-primary flex items-center gap-2">
                    <Save className="w-5 h-5" />
                    {t.saveSettings}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Backup & Restore Tab */}
          {activeTab === 'backup' && (
            <div className="max-w-2xl mx-auto">
              <h2 className="text-xl font-bold text-silver mb-6">{t.dataBackup}</h2>
              <div className="bg-dark-700 rounded-2xl border border-dark-500 p-6">
                <p className="text-silver-600 mb-6">{t.backupDescription}</p>

                {/* Export Section */}
                <div className="bg-dark-600 rounded-xl p-6 mb-6 border border-dark-500">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center">
                      <Download className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-silver">{t.exportData}</h3>
                      <p className="text-xs text-silver-600">rih_rental_backup.json</p>
                    </div>
                  </div>
                  <button onClick={handleExportData} className="btn-primary w-full flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    {t.exportData}
                  </button>
                </div>

                {/* Import Section */}
                <div className="bg-dark-600 rounded-xl p-6 border border-dark-500">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center">
                      <Upload className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-silver">{t.importData}</h3>
                      <p className="text-xs text-silver-600">Upload .json file</p>
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleImportData}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-3 bg-green-600/20 border border-green-500/30 text-green-400 rounded-xl hover:bg-green-600/30 transition-all flex items-center justify-center gap-2"
                  >
                    <Upload className="w-5 h-5" />
                    {t.importData}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
