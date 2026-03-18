
export const DRANEF_DPANEF_MAP: Record<string, string[]> = {
  'Béni Mellal-Khénifra': ['AZILAL', 'BENI MELLAL', 'KHENIFRA', 'KHOURIBGA'],
  'Drâa-Tafilalet': ['ER-RACHIDIA', 'MIDELT', 'OUARZAZATE', 'TINGHIR', 'ZAGORA'],
  'Fès-Meknès': ['BOULEMANE', 'FES', 'IFRANE', 'MEKNES-ELHAJEB', 'SEFROU', 'TAOUNATE', 'TAZA'],
  'Grand Casablanca-Settat': ['BENSLIMANE', 'CASABLANCA', 'EL JADIDA', 'SETTAT'],
  'Guelmim-Oued Noun': ['ASSA-ZAG', 'GUELMIM', 'SIDI IFNI', 'TAN-TAN'],
  'Laâyoune-Sakia El Hamra': ['BOUJDOUR', 'ES-SEMARA', 'LAAYOUNE'],
  'Marrakech-Safi': ['CHICHAOUA', 'EL KELAA DES SRAGHNA', 'ESSAOUIRA', 'MARRAKECH', 'RHAMNA', 'SAFI'],
  'Oriental': ['BERKANE', 'DRIOUCH', 'FIGUIG', 'GUERCIF', 'JERADA', 'NADOR', 'Oujda-Angad', 'TAOURIRT'],
  'Rabat-Salé-Kénitra': ['KENITRA', 'KHEMISSET', 'RABAT', 'SIDI SLIMANE'],
  'Souss-Massa': ['AGADIR', 'CHTOUKA-AIT BAHA', 'TAROUDANNT', 'TATA', 'TIZNIT'],
  'Tanger-Tetouan-Al Hoceima': ['AL HOCEIMA', 'CHEFCHAOUEN', 'LARACHE', 'OUEZZANE', 'TANGER', 'TETOUAN']
};

export const DRANEF_ABBR: Record<string, string> = {
  'Béni Mellal-Khénifra': 'BMK',
  'Drâa-Tafilalet': 'DT',
  'Fès-Meknès': 'FM',
  'Grand Casablanca-Settat': 'GCS',
  'Guelmim-Oued Noun': 'GON',
  'Laâyoune-Sakia El Hamra': 'LSH',
  'Marrakech-Safi': 'MS',
  'Oriental': 'O',
  'Rabat-Salé-Kénitra': 'RSK',
  'Souss-Massa': 'SM',
  'Tanger-Tetouan-Al Hoceima': 'TTA'
};

export const DRANEF_OPTIONS = Object.keys(DRANEF_DPANEF_MAP).map(d => ({ id: d, name: d }));
