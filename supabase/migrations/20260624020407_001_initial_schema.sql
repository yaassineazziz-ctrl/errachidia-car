/*
# Initial Schema for Errachidia Car Rental

1. New Tables
- `cars` - Stores the rental car fleet with multi-language support
  - id (uuid, primary key)
  - name (text) - English name
  - name_ar (text) - Arabic name
  - name_fr (text) - French name
  - price (integer) - Daily rental price in DH
  - image (text) - URL to car image
  - fuel (text) - 'diesel' or 'petrol'
  - transmission (text) - 'manual' or 'automatic'
  - seats (integer) - Number of seats
  - has_ac (boolean) - Air conditioning availability
  - special_note (text, nullable) - English special note
  - special_note_ar (text, nullable) - Arabic special note
  - special_note_fr (text, nullable) - French special note
  - created_at (timestamp)
  - updated_at (timestamp)

- `settings` - Stores site configuration (singleton row pattern)
  - id (integer, primary key, default 1)
  - brand_name (text)
  - logo_url (text)
  - contact info fields
  - created_at (timestamp)
  - updated_at (timestamp)

2. Security
- RLS enabled on all tables
- Single-tenant app with no auth required - all data is public/shared
- Policies allow full CRUD for anon + authenticated users

3. Seed Data
- 4 Moroccan rental cars pre-populated
- Default site settings row inserted
*/

-- Cars table
CREATE TABLE IF NOT EXISTS cars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_ar text NOT NULL DEFAULT '',
  name_fr text NOT NULL DEFAULT '',
  price integer NOT NULL DEFAULT 0,
  image text NOT NULL DEFAULT '',
  fuel text NOT NULL DEFAULT 'diesel' CHECK (fuel IN ('diesel', 'petrol')),
  transmission text NOT NULL DEFAULT 'manual' CHECK (transmission IN ('manual', 'automatic')),
  seats integer NOT NULL DEFAULT 5,
  has_ac boolean NOT NULL DEFAULT true,
  special_note text DEFAULT NULL,
  special_note_ar text DEFAULT NULL,
  special_note_fr text DEFAULT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE cars ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_cars" ON cars;
CREATE POLICY "anon_select_cars" ON cars FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_cars" ON cars;
CREATE POLICY "anon_insert_cars" ON cars FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_cars" ON cars;
CREATE POLICY "anon_update_cars" ON cars FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_cars" ON cars;
CREATE POLICY "anon_delete_cars" ON cars FOR DELETE
  TO anon, authenticated USING (true);

-- Settings table (singleton pattern - always id=1)
CREATE TABLE IF NOT EXISTS settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  brand_name text NOT NULL DEFAULT 'Errachidia Car',
  brand_name_ar text NOT NULL DEFAULT 'Errachidia Car',
  brand_name_fr text NOT NULL DEFAULT 'Errachidia Car',
  phone text NOT NULL DEFAULT '+212 600 000 000',
  whatsapp text NOT NULL DEFAULT '212600000000',
  instagram text DEFAULT '',
  facebook text DEFAULT '',
  bio text NOT NULL DEFAULT 'Reliable car rental services in the heart of Errachidia.',
  bio_ar text NOT NULL DEFAULT 'خدمات تأجير سيارات موثوقة في قلب الرشيدية.',
  bio_fr text NOT NULL DEFAULT 'Services de location de voitures fiables a Errachidia.',
  hours text NOT NULL DEFAULT '24/7',
  hours_ar text NOT NULL DEFAULT '24 ساعة / 7 أيام',
  hours_fr text NOT NULL DEFAULT '24h/24 - 7j/7',
  address text NOT NULL DEFAULT 'Errachidia, Morocco',
  address_ar text NOT NULL DEFAULT 'الرشيدية، المغرب',
  address_fr text NOT NULL DEFAULT 'Errachidia, Maroc',
  logo_url text DEFAULT 'https://images.unsplash.com/photo-1552519507-da3b142c6ec3?w=200&h=200&fit=crop&auto=format',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_settings" ON settings;
CREATE POLICY "anon_select_settings" ON settings FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_settings" ON settings;
CREATE POLICY "anon_insert_settings" ON settings FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_settings" ON settings;
CREATE POLICY "anon_update_settings" ON settings FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Insert default settings (singleton row)
INSERT INTO settings (id, brand_name, brand_name_ar, brand_name_fr, phone, whatsapp, bio, bio_ar, bio_fr, hours, hours_ar, hours_fr, address, address_ar, address_fr, logo_url)
VALUES (
  1,
  'Errachidia Car',
  'Errachidia Car',
  'Errachidia Car',
  '+212 600 000 000',
  '212600000000',
  'Reliable car rental services in the heart of Errachidia. Discover the magic of the Moroccan desert with us.',
  'خدمات تأجير سيارات موثوقة في قلب الرشيدية. اكتشف سحر الصحراء المغربية برفقتنا.',
  'Services de location de voitures fiables a Errachidia. Decouvrez la magie du desert marocain avec nous.',
  '24/7',
  '24 ساعة / 7 أيام',
  '24h/24 - 7j/7',
  'Errachidia, Morocco',
  'الرشيدية، المغرب',
  'Errachidia, Maroc',
  'https://images.unsplash.com/photo-1552519507-da3b142c6ec3?w=200&h=200&fit=crop&auto=format'
) ON CONFLICT (id) DO NOTHING;

-- Seed cars data (4 popular Moroccan rental cars)
INSERT INTO cars (name, name_ar, name_fr, price, image, fuel, transmission, seats, has_ac, special_note, special_note_ar, special_note_fr) VALUES
(
  'Dacia Logan',
  'داسيا لوغان',
  'Dacia Logan',
  250,
  'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop&q=80',
  'diesel',
  'manual',
  5,
  true,
  NULL, NULL, NULL
),
(
  'Renault Clio',
  'رينو كليو',
  'Renault Clio',
  300,
  'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&auto=format&fit=crop&q=80',
  'diesel',
  'manual',
  5,
  true,
  NULL, NULL, NULL
),
(
  'Volkswagen Golf 8',
  'فولكس واجن غولف 8',
  'Volkswagen Golf 8',
  550,
  'https://images.unsplash.com/photo-1617460753847-d6ecc6d9a7ec?w=800&auto=format&fit=crop&q=80',
  'diesel',
  'automatic',
  5,
  true,
  'Premium',
  'فاخرة',
  'Premium'
),
(
  'Hyundai i20',
  'هيونداي i20',
  'Hyundai i20',
  280,
  'https://images.unsplash.com/photo-1580273939456-5d4a3e9a8a0f?w=800&auto=format&fit=crop&q=80',
  'petrol',
  'manual',
  5,
  true,
  NULL, NULL, NULL
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers
DROP TRIGGER IF EXISTS cars_updated_at ON cars;
CREATE TRIGGER cars_updated_at
  BEFORE UPDATE ON cars
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS settings_updated_at ON settings;
CREATE TRIGGER settings_updated_at
  BEFORE UPDATE ON settings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
