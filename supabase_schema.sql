-- 1. Tables creation

CREATE TABLE species (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  scientific_name TEXT
);

CREATE TABLE nurseries (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  dranef TEXT NOT NULL,
  dpanef TEXT NOT NULL
);

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password TEXT, -- Optional, for real auth use Supabase Auth
  role TEXT CHECK (role IN ('admin', 'manager')) NOT NULL,
  nursery_id INTEGER REFERENCES nurseries(id)
);

CREATE TABLE stocks (
  id SERIAL PRIMARY KEY,
  nursery_id INTEGER REFERENCES nurseries(id) ON DELETE CASCADE,
  species_id INTEGER REFERENCES species(id) ON DELETE CASCADE,
  market TEXT,
  initial_quantity INTEGER DEFAULT 0
);

CREATE TABLE removal_slips (
  id SERIAL PRIMARY KEY,
  be_number TEXT UNIQUE NOT NULL,
  be_date DATE NOT NULL,
  dranef_dest TEXT NOT NULL,
  dpanef_dest TEXT NOT NULL,
  perimeter TEXT NOT NULL,
  nursery_id INTEGER REFERENCES nurseries(id) ON DELETE CASCADE,
  contractor TEXT NOT NULL,
  plantation_market TEXT,
  container TEXT,
  provenance TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE removal_slip_items (
  id SERIAL PRIMARY KEY,
  be_id INTEGER REFERENCES removal_slips(id) ON DELETE CASCADE,
  species_id INTEGER REFERENCES species(id) ON DELETE CASCADE,
  total_quantity INTEGER NOT NULL,
  supply_market TEXT
);

CREATE TABLE exit_slips (
  id SERIAL PRIMARY KEY,
  bs_number TEXT UNIQUE NOT NULL,
  be_id INTEGER REFERENCES removal_slips(id) ON DELETE CASCADE,
  exit_date DATE NOT NULL,
  responsible TEXT NOT NULL,
  observations TEXT,
  signed_doc_url TEXT
);

CREATE TABLE exit_slip_items (
  id SERIAL PRIMARY KEY,
  bs_id INTEGER REFERENCES exit_slips(id) ON DELETE CASCADE,
  be_item_id INTEGER REFERENCES removal_slip_items(id) ON DELETE CASCADE,
  exit_quantity INTEGER NOT NULL,
  received_quantity INTEGER
);

-- 2. Storage Bucket (Run this in Supabase Dashboard or via API)
-- Create a bucket named 'signed-docs' with public access if needed.

-- 3. Views for easier querying (Optional but recommended)

CREATE VIEW stock_summary AS
SELECT 
  s.id,
  s.nursery_id,
  s.species_id,
  s.market,
  s.initial_quantity,
  n.name as nursery_name,
  sp.name as species_name,
  n.dranef,
  n.dpanef,
  COALESCE((SELECT SUM(rsi.total_quantity) FROM removal_slip_items rsi JOIN removal_slips rs ON rsi.be_id = rs.id WHERE rsi.species_id = s.species_id AND rs.nursery_id = s.nursery_id AND rsi.supply_market = s.market), 0) as total_be,
  COALESCE((SELECT SUM(esi.exit_quantity) FROM exit_slip_items esi JOIN exit_slips es ON esi.bs_id = es.id JOIN removal_slip_items rsi ON esi.be_item_id = rsi.id JOIN removal_slips rs ON rsi.be_id = rs.id WHERE rsi.species_id = s.species_id AND rs.nursery_id = s.nursery_id AND rsi.supply_market = s.market), 0) as total_bs,
  s.initial_quantity - COALESCE((SELECT SUM(esi.exit_quantity) FROM exit_slip_items esi JOIN exit_slips es ON esi.bs_id = es.id JOIN removal_slip_items rsi ON esi.be_item_id = rsi.id JOIN removal_slips rs ON rsi.be_id = rs.id WHERE rsi.species_id = s.species_id AND rs.nursery_id = s.nursery_id AND rsi.supply_market = s.market), 0) as current_stock
FROM stocks s
JOIN nurseries n ON s.nursery_id = n.id
JOIN species sp ON s.species_id = sp.id;
