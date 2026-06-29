export type Language = 'ar' | 'fr' | 'en';

export const translations = {
  ar: {
    // Meta
    siteName: 'Errachidia Car',
    tagline: 'تأجير السيارات',

    // Navigation
    home: 'الرئيسية',
    fleet: 'أسطولنا',
    about: 'من نحن',
    contact: 'اتصل بنا',
    bookNow: 'احجز الآن',
    search: 'ابحث',

    // Hero Section
    heroTitle: 'انطلق في رحلتك الصحراوية',
    heroSubtitle: 'خدمات تأجير سيارات موثوقة في قلب الرشيدية. اكتشف سحر الصحراء المغربية برفقتنا.',
    heroDescription: 'سيارات حديثة، أسعار منافسة، وخدمة على مدار الساعة',

    // Booking Step 1
    step1Title: 'بحث عن سيارة',
    pickupLocation: 'موقع الاستلام',
    dropoffLocation: 'موقع الإرجاع',
    pickupDate: 'تاريخ الاستلام',
    pickupTime: 'وقت الاستلام',
    selectLocation: 'اختر الموقع',

    // Locations
    locations: {
      errachidiaAirport: 'مطار الرشيدية مولاي علي الشريف',
      errachidiaCenter: 'الرشيدية - وسط المدينة',
      merzouga: 'مرزوكة',
      erfoud: 'أرفود',
      busStation: 'محطة الحافلات',
      marrakech: 'مراكش',
      casablanca: 'الدار البيضاء',
      rabat: 'الرباط',
      agadir: 'أكادير',
      fez: 'فاس',
      tangier: 'طنجة',
      oujda: 'وجدة',
      meknes: 'مكناس',
      ouarzazate: 'ورززات',
      dakhla: 'الداخلة',
      laayoune: 'العيون',
      nador: 'الناظور',
      taza: 'تازة',
      kenitra: 'القنيطرة',
      tetouan: 'تطوان',
      safi: 'آسفي',
      eljadida: 'الجديدة',
      benimellal: 'بني ملال',
      guelmim: 'كلميم',
      other: 'موقع آخر / مكان مخصص',
    },
    otherLocation: 'حدد الموقع بدقة',
    otherLocationPlaceholder: 'مثال: الفندق الريف، شارع محمد الخامس...',

    // Booking Modal (Step 2)
    bookingConfirmation: 'تأكيد الحجز',
    clientFullName: 'اسم المستأجر الكامل',
    returnDate: 'تاريخ الإرجاع',
    returnTime: 'وقت الإرجاع',
    confirmBooking: 'تأكيد الحجز عبر الواتساب',
    selectedCar: 'السيارة المختارة',
    enterYourName: 'أدخل اسمك الكامل',
    perDay: 'اليوم',

    // Fleet Section
    fleetTitle: 'اختر سيارتك',
    fleetSubtitle: 'مجموعة متنوعة من السيارات المناسبة لجميع احتياجاتكم',
    carSpecs: {
      fuel: 'الوقود',
      transmission: 'ناقل الحركة',
      seats: 'المقاعد',
      ac: 'التكييف',
      diesel: 'ديزل',
      petrol: 'بنزين',
      manual: 'يدوي',
      automatic: 'أوتوماتيكي',
    },
    specialNote: 'ملاحظة',

    // About Section
    aboutTitle: 'لماذا Errachidia Car',
    aboutSubtitle: 'خبرة محلية وخدمة موثوقة',
    aboutDescription: 'نحن وكالة محلية متخصصة في تأجير السيارات، نقدم لكم أفضل الخدمات لاستكشاف منطقة الرشيدية وصحراء ميزوكة.',

    aboutFeatures: {
      local: {
        title: 'خبرة محلية',
        desc: 'معرفة تامة بالمنطقة وطرق الصحراء',
      },
      quality: {
        title: 'سيارات حديثة',
        desc: 'أسطول متنوع ومجهز بأحدث التقنيات',
      },
      price: {
        title: 'أسعار منافسة',
        desc: 'أفضل الأسعار مع شروط مرونة',
      },
      service: {
        title: 'خدمة 24/7',
        desc: 'دعم مستمر طوال فترة الإيجار',
      },
    },

    // Contact Section
    contactTitle: 'تواصل معنا',
    contactSubtitle: 'نحن هنا للإجابة على استفساراتكم',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    address: 'العنوان',
    addressValue: 'الرشيدية، المغرب',
    workingHours: 'أوقات العمل',
    workingHoursValue: '24 ساعة / 7 أيام',
    whatsappContact: 'تواصل عبر واتساب',
    followUs: 'تابعنا',
    quickLinks: 'روابط سريعة',
    rights: 'جميع الحقوق محفوظة',

    // Admin
    adminLogin: 'لوحة التحكم',
    adminEmail: 'البريد الإلكتروني',
    adminPassword: 'كلمة المرور',
    login: 'دخول',
    invalidCredentials: 'بيانات الدخول غير صحيحة',
    lockoutMessage: 'تم قفل الدخول لمدة 15 دقيقة',
    logout: 'خروج',
    backToSite: 'العودة للموقع',

    // Admin Dashboard
    dashboard: 'لوحة التحكم',
    siteSettings: 'إعدادات الموقع',
    brandName: 'اسم العلامة',
    phoneNumber: 'رقم الهاتف',
    whatsappNumber: 'رقم الواتساب',
    instagramLink: 'رابط Instagram',
    facebookLink: 'رابط Facebook',
    agencyBio: 'وصف الوكالة',
    agencyHours: 'أوقات العمل',
    agencyAddress: 'العنوان',
    saveSettings: 'حفظ الإعدادات',
    settingsSaved: 'تم حفظ الإعدادات بنجاح',

    // Fleet Management
    addCar: 'إضافة سيارة',
    editCar: 'تعديل',
    deleteCar: 'حذف',
    carName: 'اسم السيارة',
    carPrice: 'السعر (درهم/يوم)',
    carImage: 'رابط الصورة',
    carFuel: 'الوقود',
    carTransmission: 'الناقل',
    carSeats: 'المقاعد',
    hasAC: 'تكييف',
    specialNoteInput: 'ملاحظة خاصة',
    actions: 'الإجراءات',
    save: 'حفظ',
    cancel: 'إلغاء',
    confirmDelete: 'هل أنت متأكد من حذف هذه السيارة؟',
    carAdded: 'تمت إضافة السيارة',
    carUpdated: 'تم تحديث السيارة',
    carDeleted: 'تم حذف السيارة',
    totalCars: 'إجمالي السيارات',
    avgPrice: 'متوسط السعر',
    maxSeats: 'أقصى مقاعد',
    manageFleet: 'إدارة الأسطول',

    // Backup & Restore
    dataBackup: 'النسخ الاحتياطي للبيانات',
    exportData: 'تصدير البيانات',
    importData: 'استيراد البيانات',
    backupDescription: 'قم بتصدير بياناتك لحفظها أو استيرادها للاسترجاع',
    dataExported: 'تم تصدير البيانات بنجاح',
    dataImported: 'تم استيراد البيانات بنجاح',
    importError: 'خطأ في استيراد البيانات',

    // Logo Settings
    logoUrl: 'رابط صورة الشعار',
    logoDescription: 'أدخل رابط صورة الشعار الجديد',

    // Language names
    languageArabic: 'العربية',
    languageFrench: 'Français',
    languageEnglish: 'English',
  },

  fr: {
    // Meta
    siteName: 'Errachidia Car',
    tagline: 'Location de Voitures',

    // Navigation
    home: 'Accueil',
    fleet: 'Notre Flotte',
    about: 'À Propos',
    contact: 'Contact',
    bookNow: 'Réserver',
    search: 'Rechercher',

    // Hero Section
    heroTitle: 'Démarrez Votre Aventure Désertique',
    heroSubtitle: 'Services de location de voitures fiables au cœur d\'Errachidia. Découvrez la magie du désert marocain avec nous.',
    heroDescription: 'Véhicules modernes, prix compétitifs, service 24/7',

    // Booking Step 1
    step1Title: 'Rechercher un véhicule',
    pickupLocation: 'Lieu de Prise en Charge',
    dropoffLocation: 'Lieu de Retour',
    pickupDate: 'Date de Prise en Charge',
    pickupTime: 'Heure de Prise en Charge',
    selectLocation: 'Sélectionner le lieu',

    // Locations
    locations: {
      errachidiaAirport: 'Aéroport Moulay Ali Chérif Errachidia',
      errachidiaCenter: 'Errachidia - Centre-Ville',
      merzouga: 'Merzouga',
      erfoud: 'Erfoud',
      busStation: 'Gare Routière',
      marrakech: 'Marrakech',
      casablanca: 'Casablanca',
      rabat: 'Rabat',
      agadir: 'Agadir',
      fez: 'Fès',
      tangier: 'Tanger',
      oujda: 'Oujda',
      meknes: 'Meknès',
      ouarzazate: 'Ouarzazate',
      dakhla: 'Dakhla',
      laayoune: 'Laâyoune',
      nador: 'Nador',
      taza: 'Taza',
      kenitra: 'Kénitra',
      tetouan: 'Tétouan',
      safi: 'Safi',
      eljadida: 'El Jadida',
      benimellal: 'Béni Mellal',
      guelmim: 'Guelmim',
      other: 'Autre / Lieu Personnalisé',
    },
    otherLocation: 'Précisez le lieu',
    otherLocationPlaceholder: 'Ex: Hôtel Rif, Avenue Mohammed V...',

    // Booking Modal (Step 2)
    bookingConfirmation: 'Confirmation de Réservation',
    clientFullName: 'Nom Complet du Client',
    returnDate: 'Date de Retour',
    returnTime: 'Heure de Retour',
    confirmBooking: 'Confirmer via WhatsApp',
    selectedCar: 'Véhicule Selectionné',
    enterYourName: 'Entrez votre nom complet',
    perDay: '/Jour',

    // Fleet Section
    fleetTitle: 'Choisissez Votre Véhicule',
    fleetSubtitle: 'Une gamme variée de véhicules adaptés à tous vos besoins',
    carSpecs: {
      fuel: 'Carburant',
      transmission: 'Transmission',
      seats: 'Sièges',
      ac: 'Climatisation',
      diesel: 'Diesel',
      petrol: 'Essence',
      manual: 'Manuelle',
      automatic: 'Automatique',
    },
    specialNote: 'Note',

    // About Section
    aboutTitle: 'Pourquoi Errachidia Car',
    aboutSubtitle: 'Expertise locale et service fiable',
    aboutDescription: 'Nous sommes une agence locale spécialisée en location de voitures, offrant les meilleurs services pour explorer la région d\'Errachidia et le désert de Merzouga.',

    aboutFeatures: {
      local: {
        title: 'Expertise Locale',
        desc: 'Connaissance approfondie de la région',
      },
      quality: {
        title: 'Véhicules Modernes',
        desc: 'Flotte variée et bien équipée',
      },
      price: {
        title: 'Prix Compétitifs',
        desc: 'Tarifs attractifs et flexibles',
      },
      service: {
        title: 'Service 24/7',
        desc: 'Support continu pendant la location',
      },
    },

    // Contact Section
    contactTitle: 'Contactez-Nous',
    contactSubtitle: 'Nous sommes là pour répondre à vos questions',
    phone: 'Téléphone',
    email: 'E-mail',
    address: 'Adresse',
    addressValue: 'Errachidia, Maroc',
    workingHours: 'Horaires',
    workingHoursValue: '24h/24 - 7j/7',
    whatsappContact: 'Contact WhatsApp',
    followUs: 'Suivez-Nous',
    quickLinks: 'Liens Rapides',
    rights: 'Tous Droits Réservés',

    // Admin
    adminLogin: 'Administration',
    adminEmail: 'E-mail',
    adminPassword: 'Mot de passe',
    login: 'Connexion',
    invalidCredentials: 'Identifiants incorrects',
    lockoutMessage: 'Accès verrouillé pendant 15 minutes',
    logout: 'Déconnexion',
    backToSite: 'Retour au site',

    // Admin Dashboard
    dashboard: 'Tableau de Bord',
    siteSettings: 'Paramètres du Site',
    brandName: 'Nom de la Marque',
    phoneNumber: 'Téléphone',
    whatsappNumber: 'WhatsApp',
    instagramLink: 'Lien Instagram',
    facebookLink: 'Lien Facebook',
    agencyBio: 'Description',
    agencyHours: 'Horaires',
    agencyAddress: 'Adresse',
    saveSettings: 'Enregistrer',
    settingsSaved: 'Paramètres enregistrés',

    // Fleet Management
    addCar: 'Ajouter',
    editCar: 'Modifier',
    deleteCar: 'Supprimer',
    carName: 'Nom du Véhicule',
    carPrice: 'Prix (DH/Jour)',
    carImage: 'URL Image',
    carFuel: 'Carburant',
    carTransmission: 'Transmission',
    carSeats: 'Sièges',
    hasAC: 'Climatisation',
    specialNoteInput: 'Note Spéciale',
    actions: 'Actions',
    save: 'Enregistrer',
    cancel: 'Annuler',
    confirmDelete: 'Êtes-vous sûr de vouloir supprimer ce véhicule ?',
    carAdded: 'Véhicule ajouté',
    carUpdated: 'Véhicule mis à jour',
    carDeleted: 'Véhicule supprimé',
    totalCars: 'Total Véhicules',
    avgPrice: 'Prix Moyen',
    maxSeats: 'Max Sièges',
    manageFleet: 'Gestion Flotte',

    // Backup & Restore
    dataBackup: 'Sauvegarde des Données',
    exportData: 'Exporter les Données',
    importData: 'Importer les Données',
    backupDescription: 'Exportez vos données pour les sauvegarder ou importez pour restaurer',
    dataExported: 'Données exportées avec succès',
    dataImported: 'Données importées avec succès',
    importError: 'Erreur lors de l\'importation',

    // Logo Settings
    logoUrl: 'URL du Logo',
    logoDescription: 'Entrez l\'URL de la nouvelle image du logo',

    // Language names
    languageArabic: 'العربية',
    languageFrench: 'Français',
    languageEnglish: 'English',
  },

  en: {
    // Meta
    siteName: 'Errachidia Car',
    tagline: 'Car Rental',

    // Navigation
    home: 'Home',
    fleet: 'Our Fleet',
    about: 'About',
    contact: 'Contact',
    bookNow: 'Book Now',
    search: 'Search',

    // Hero Section
    heroTitle: 'Start Your Desert Journey',
    heroSubtitle: 'Reliable car rental services in the heart of Errachidia. Discover the magic of the Moroccan desert with us.',
    heroDescription: 'Modern vehicles, competitive prices, 24/7 service',

    // Booking Step 1
    step1Title: 'Find Your Car',
    pickupLocation: 'Pick-up Location',
    dropoffLocation: 'Drop-off Location',
    pickupDate: 'Pick-up Date',
    pickupTime: 'Pick-up Time',
    selectLocation: 'Select location',

    // Locations
    locations: {
      errachidiaAirport: 'Moulay Ali Cherif Errachidia Airport',
      errachidiaCenter: 'Errachidia - City Center',
      merzouga: 'Merzouga',
      erfoud: 'Erfoud',
      busStation: 'Bus Station',
      marrakech: 'Marrakech',
      casablanca: 'Casablanca',
      rabat: 'Rabat',
      agadir: 'Agadir',
      fez: 'Fez',
      tangier: 'Tangier',
      oujda: 'Oujda',
      meknes: 'Meknes',
      ouarzazate: 'Ouarzazate',
      dakhla: 'Dakhla',
      laayoune: 'Laayoune',
      nador: 'Nador',
      taza: 'Taza',
      kenitra: 'Kenitra',
      tetouan: 'Tetouan',
      safi: 'Safi',
      eljadida: 'El Jadida',
      benimellal: 'Beni Mellal',
      guelmim: 'Guelmim',
      other: 'Other / Custom Location',
    },
    otherLocation: 'Specify the location',
    otherLocationPlaceholder: 'e.g., Hotel Rif, Mohammed V Avenue...',

    // Booking Modal (Step 2)
    bookingConfirmation: 'Booking Confirmation',
    clientFullName: 'Client Full Name',
    returnDate: 'Return Date',
    returnTime: 'Return Time',
    confirmBooking: 'Confirm via WhatsApp',
    selectedCar: 'Selected Car',
    enterYourName: 'Enter your full name',
    perDay: '/Day',

    // Fleet Section
    fleetTitle: 'Choose Your Vehicle',
    fleetSubtitle: 'A diverse range of vehicles for all your needs',
    carSpecs: {
      fuel: 'Fuel',
      transmission: 'Transmission',
      seats: 'Seats',
      ac: 'A/C',
      diesel: 'Diesel',
      petrol: 'Petrol',
      manual: 'Manual',
      automatic: 'Automatic',
    },
    specialNote: 'Note',

    // About Section
    aboutTitle: 'Why Errachidia Car',
    aboutSubtitle: 'Local expertise and reliable service',
    aboutDescription: 'We are a local agency specialized in car rental, offering the best services to explore the Errachidia region and Merzouga desert.',

    aboutFeatures: {
      local: {
        title: 'Local Expertise',
        desc: 'Deep knowledge of the region',
      },
      quality: {
        title: 'Modern Fleet',
        desc: 'Well-equipped diverse vehicles',
      },
      price: {
        title: 'Competitive Prices',
        desc: 'Attractive flexible rates',
      },
      service: {
        title: '24/7 Service',
        desc: 'Continuous support during rental',
      },
    },

    // Contact Section
    contactTitle: 'Contact Us',
    contactSubtitle: 'We are here to answer your questions',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    addressValue: 'Errachidia, Morocco',
    workingHours: 'Working Hours',
    workingHoursValue: '24/7',
    whatsappContact: 'WhatsApp Contact',
    followUs: 'Follow Us',
    quickLinks: 'Quick Links',
    rights: 'All Rights Reserved',

    // Admin
    adminLogin: 'Admin Panel',
    adminEmail: 'Email',
    adminPassword: 'Password',
    login: 'Login',
    invalidCredentials: 'Invalid credentials',
    lockoutMessage: 'Access locked for 15 minutes',
    logout: 'Logout',
    backToSite: 'Back to Site',

    // Admin Dashboard
    dashboard: 'Dashboard',
    siteSettings: 'Site Settings',
    brandName: 'Brand Name',
    phoneNumber: 'Phone Number',
    whatsappNumber: 'WhatsApp Number',
    instagramLink: 'Instagram Link',
    facebookLink: 'Facebook Link',
    agencyBio: 'Agency Bio',
    agencyHours: 'Working Hours',
    agencyAddress: 'Address',
    saveSettings: 'Save Settings',
    settingsSaved: 'Settings saved successfully',

    // Fleet Management
    addCar: 'Add Car',
    editCar: 'Edit',
    deleteCar: 'Delete',
    carName: 'Vehicle Name',
    carPrice: 'Price (DH/Day)',
    carImage: 'Image URL',
    carFuel: 'Fuel',
    carTransmission: 'Transmission',
    carSeats: 'Seats',
    hasAC: 'A/C',
    specialNoteInput: 'Special Note',
    actions: 'Actions',
    save: 'Save',
    cancel: 'Cancel',
    confirmDelete: 'Are you sure you want to delete this vehicle?',
    carAdded: 'Vehicle added',
    carUpdated: 'Vehicle updated',
    carDeleted: 'Vehicle deleted',
    totalCars: 'Total Cars',
    avgPrice: 'Avg Price',
    maxSeats: 'Max Seats',
    manageFleet: 'Fleet Management',

    // Backup & Restore
    dataBackup: 'Data Backup',
    exportData: 'Export Data',
    importData: 'Import Data',
    backupDescription: 'Export your data for safekeeping or import to restore',
    dataExported: 'Data exported successfully',
    dataImported: 'Data imported successfully',
    importError: 'Error importing data',

    // Logo Settings
    logoUrl: 'Logo Image URL',
    logoDescription: 'Enter the URL for your new logo image',

    // Language names
    languageArabic: 'العربية',
    languageFrench: 'Français',
    languageEnglish: 'English',
  },
};

export type Translations = typeof translations.ar;
