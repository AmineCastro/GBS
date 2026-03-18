export const INITIAL_SPECIES = [
  { id: 1, name: 'Acacia cyanophylla' },
  { id: 2, name: 'Acacia gummifera' },
  { id: 3, name: 'Eucalyptus cladocalyx' },
  { id: 4, name: 'Eucalyptus gomphocephalla' },
  { id: 5, name: 'Eucalyptus rudis' },
  { id: 6, name: 'Eucalyptus sideroxylon' },
  { id: 7, name: 'Eucalyptus torquata' },
  { id: 8, name: 'Pin halepensis' },
  { id: 9, name: 'Tetraclinis articulata' },
  { id: 10, name: 'Cedrus atlantica' },
  { id: 11, name: 'Cupressus arizonica' },
  { id: 12, name: 'Cupressus atlantica' },
  { id: 13, name: 'Pinus pinaster var.maghrebiana' },
  { id: 14, name: 'Quercus rotundifolia' },
  { id: 15, name: 'Ceratonia siliqua' },
  { id: 16, name: 'Quercus suber' },
  { id: 17, name: 'Acacia cyclops' },
  { id: 18, name: 'Acacia raddiana' },
  { id: 19, name: 'Balanites aegyptiaca' },
  { id: 20, name: 'Lagunaria patersonii' },
  { id: 21, name: 'Parkinsonia aculata' },
  { id: 22, name: 'Prosopis juliflora' },
  { id: 23, name: 'Schinus terebinthifolius' },
  { id: 24, name: 'Tamarix aphylla' },
  { id: 25, name: 'Cupressus sempervirens' },
  { id: 26, name: 'Acacia horrida' },
  { id: 27, name: 'Schinus molle' },
  { id: 28, name: 'Argania spinosa' },
  { id: 29, name: 'Retama monosperma' },
  { id: 30, name: 'Nitraria retusa' },
  { id: 31, name: 'Acacia mollissima' },
  { id: 32, name: 'Cassia sp.' },
  { id: 33, name: 'Eucalyptus camaldulensis' },
  { id: 34, name: 'Pinus pinaster var atlantica' },
  { id: 35, name: 'Casuarina cunninghamiana' },
  { id: 36, name: 'Cupressus' }
];

export const INITIAL_NURSERIES = [
  { id: 1, name: 'Machraâ Ben Abbou', dranef: 'Grand Casablanca-Settat', dpanef: 'Settat' },
  { id: 2, name: 'OUED ZEM', dranef: 'Béni Mellal-Khénifra', dpanef: 'KHOURIBGA' },
  { id: 3, name: 'Azilal', dranef: 'Béni Mellal-Khénifra', dpanef: 'AZILAL' },
  { id: 4, name: 'Fouarat', dranef: 'Rabat-Salé-Kénitra', dpanef: 'KENITRA' },
  { id: 5, name: 'Azrou', dranef: 'Fès-Meknès', dpanef: 'IFRANE' },
  { id: 6, name: 'Rbieb', dranef: 'Laâyoune-Sakia El Hamra', dpanef: 'ES-SSMARA' },
  { id: 7, name: 'Bab Azhar', dranef: 'Fès-Meknès', dpanef: 'TAZA' },
  { id: 8, name: 'Bouhlou', dranef: 'Fès-Meknès', dpanef: 'TAZA' },
  { id: 9, name: 'Sahel Boutaher', dranef: 'Rabat-Salé-Kénitra', dpanef: 'TAOUANTE' },
  { id: 10, name: 'El Hamri', dranef: 'Oriental', dpanef: 'OUJEDA' },
  { id: 11, name: 'Ait Hammadi', dranef: 'Souss-Massa', dpanef: 'TAROUDANTE' },
  { id: 12, name: 'Foum El Oued', dranef: 'Laâyoune-Sakia El Hamra', dpanef: 'LAAYOUNE' },
  { id: 13, name: 'Chatba', dranef: 'Rabat-Salé-Kénitra', dpanef: 'KHEMISSET' },
  { id: 14, name: 'Guelmim', dranef: 'Guelmim-Oued Noun', dpanef: 'GUELMIM' },
  { id: 15, name: 'Dar Salem', dranef: 'Rabat-Salé-Kénitra', dpanef: 'RABAT' },
  { id: 16, name: 'Sidi Amira', dranef: 'Rabat-Salé-Kénitra', dpanef: 'RABAT' }
];

export const INITIAL_STOCKS = [
  // 01/ANEF/2023
  { nursery_id: 1, species_id: 1, market: '01/ANEF/2023', initial_quantity: 42000 },
  { nursery_id: 1, species_id: 2, market: '01/ANEF/2023', initial_quantity: 73450 },
  { nursery_id: 1, species_id: 3, market: '01/ANEF/2023', initial_quantity: 5000 },
  { nursery_id: 1, species_id: 4, market: '01/ANEF/2023', initial_quantity: 200000 },
  { nursery_id: 2, species_id: 5, market: '01/ANEF/2023', initial_quantity: 175000 },
  { nursery_id: 2, species_id: 6, market: '01/ANEF/2023', initial_quantity: 175051 },
  { nursery_id: 2, species_id: 7, market: '01/ANEF/2023', initial_quantity: 300000 },
  { nursery_id: 1, species_id: 8, market: '01/ANEF/2023', initial_quantity: 21000 },
  { nursery_id: 1, species_id: 9, market: '01/ANEF/2023', initial_quantity: 24000 },

  // 01/DRANEF-BMK/2024
  { nursery_id: 3, species_id: 1, market: '01/DRANEF-BMK/2024', initial_quantity: 19170 },
  { nursery_id: 3, species_id: 10, market: '01/DRANEF-BMK/2024', initial_quantity: 18380 },
  { nursery_id: 3, species_id: 11, market: '01/DRANEF-BMK/2024', initial_quantity: 500000 },
  { nursery_id: 3, species_id: 12, market: '01/DRANEF-BMK/2024', initial_quantity: 50000 },
  { nursery_id: 3, species_id: 8, market: '01/DRANEF-BMK/2024', initial_quantity: 204170 },
  { nursery_id: 3, species_id: 13, market: '01/DRANEF-BMK/2024', initial_quantity: 90000 },
  { nursery_id: 3, species_id: 14, market: '01/DRANEF-BMK/2024', initial_quantity: 36600 },
  { nursery_id: 3, species_id: 9, market: '01/DRANEF-BMK/2024', initial_quantity: 86310 },

  // 02/ANEF/2023
  { nursery_id: 4, species_id: 15, market: '02/ANEF/2023', initial_quantity: 150000 },
  { nursery_id: 4, species_id: 16, market: '02/ANEF/2023', initial_quantity: 350000 },
  { nursery_id: 4, species_id: 9, market: '02/ANEF/2023', initial_quantity: 350000 },

  // 05/ANEF/2023
  { nursery_id: 5, species_id: 10, market: '05/ANEF/2023', initial_quantity: 200000 },
  { nursery_id: 5, species_id: 11, market: '05/ANEF/2023', initial_quantity: 200000 },
  { nursery_id: 5, species_id: 8, market: '05/ANEF/2023', initial_quantity: 200000 },
  { nursery_id: 5, species_id: 14, market: '05/ANEF/2023', initial_quantity: 125000 },
  { nursery_id: 5, species_id: 9, market: '05/ANEF/2023', initial_quantity: 200000 },

  // 06/2025/DRANEF-LSH
  { nursery_id: 6, species_id: 18, market: '06/2025/DRANEF-LSH', initial_quantity: 5000 },
  { nursery_id: 6, species_id: 19, market: '06/2025/DRANEF-LSH', initial_quantity: 500 },
  { nursery_id: 6, species_id: 22, market: '06/2025/DRANEF-LSH', initial_quantity: 1500 },
  { nursery_id: 6, species_id: 24, market: '06/2025/DRANEF-LSH', initial_quantity: 3000 },

  // 06/ANEF/2023
  { nursery_id: 7, species_id: 10, market: '06/ANEF/2023', initial_quantity: 150200 },
  { nursery_id: 7, species_id: 11, market: '06/ANEF/2023', initial_quantity: 14500 },
  { nursery_id: 7, species_id: 25, market: '06/ANEF/2023', initial_quantity: 10000 },
  { nursery_id: 7, species_id: 8, market: '06/ANEF/2023', initial_quantity: 400000 },
  { nursery_id: 7, species_id: 13, market: '06/ANEF/2023', initial_quantity: 78800 },
  { nursery_id: 7, species_id: 14, market: '06/ANEF/2023', initial_quantity: 400000 },
  { nursery_id: 7, species_id: 16, market: '06/ANEF/2023', initial_quantity: 31500 },
  { nursery_id: 7, species_id: 9, market: '06/ANEF/2023', initial_quantity: 120000 },

  // 07/ANEF/2023
  { nursery_id: 8, species_id: 1, market: '07/ANEF/2023', initial_quantity: 80000 },
  { nursery_id: 8, species_id: 15, market: '07/ANEF/2023', initial_quantity: 5300 },
  { nursery_id: 8, species_id: 7, market: '07/ANEF/2023', initial_quantity: 300000 },
  { nursery_id: 8, species_id: 8, market: '07/ANEF/2023', initial_quantity: 399700 },
  { nursery_id: 8, species_id: 13, market: '07/ANEF/2023', initial_quantity: 115000 },

  // 08/ANEF/2023
  { nursery_id: 9, species_id: 8, market: '08/ANEF/2023', initial_quantity: 300000 },
  { nursery_id: 9, species_id: 13, market: '08/ANEF/2023', initial_quantity: 300000 },
  { nursery_id: 9, species_id: 14, market: '08/ANEF/2023', initial_quantity: 248000 },

  // 09/ANEF/2023
  { nursery_id: 10, species_id: 1, market: '09/ANEF/2023', initial_quantity: 49500 },
  { nursery_id: 10, species_id: 26, market: '09/ANEF/2023', initial_quantity: 5405 },
  { nursery_id: 10, species_id: 15, market: '09/ANEF/2023', initial_quantity: 2400 },
  { nursery_id: 10, species_id: 7, market: '09/ANEF/2023', initial_quantity: 55000 },
  { nursery_id: 10, species_id: 8, market: '09/ANEF/2023', initial_quantity: 330000 },
  { nursery_id: 10, species_id: 27, market: '09/ANEF/2023', initial_quantity: 40600 },
  { nursery_id: 10, species_id: 9, market: '09/ANEF/2023', initial_quantity: 400000 },

  // 11/ANEF/2023
  { nursery_id: 11, species_id: 1, market: '11/ANEF/2023', initial_quantity: 191300 },
  { nursery_id: 11, species_id: 17, market: '11/ANEF/2023', initial_quantity: 152000 },
  { nursery_id: 11, species_id: 2, market: '11/ANEF/2023', initial_quantity: 34420 },
  { nursery_id: 11, species_id: 18, market: '11/ANEF/2023', initial_quantity: 203100 },
  { nursery_id: 11, species_id: 28, market: '11/ANEF/2023', initial_quantity: 700000 },
  { nursery_id: 11, species_id: 15, market: '11/ANEF/2023', initial_quantity: 32760 },
  { nursery_id: 11, species_id: 8, market: '11/ANEF/2023', initial_quantity: 200000 },
  { nursery_id: 11, species_id: 29, market: '11/ANEF/2023', initial_quantity: 32820 },
  { nursery_id: 11, species_id: 9, market: '11/ANEF/2023', initial_quantity: 33600 },

  // 12/ANEF/2023
  { nursery_id: 12, species_id: 17, market: '12/ANEF/2023', initial_quantity: 10000 },
  { nursery_id: 12, species_id: 18, market: '12/ANEF/2023', initial_quantity: 182000 },
  { nursery_id: 12, species_id: 20, market: '12/ANEF/2023', initial_quantity: 10000 },
  { nursery_id: 12, species_id: 30, market: '12/ANEF/2023', initial_quantity: 18000 },
  { nursery_id: 12, species_id: 21, market: '12/ANEF/2023', initial_quantity: 5000 },
  { nursery_id: 12, species_id: 22, market: '12/ANEF/2023', initial_quantity: 30000 },
  { nursery_id: 12, species_id: 27, market: '12/ANEF/2023', initial_quantity: 5000 },
  { nursery_id: 12, species_id: 23, market: '12/ANEF/2023', initial_quantity: 10000 },
  { nursery_id: 12, species_id: 24, market: '12/ANEF/2023', initial_quantity: 30000 },

  // M 01/2021/Khémi
  { nursery_id: 13, species_id: 6, market: 'M 01/2021/Khémi', initial_quantity: 85000 },
  { nursery_id: 13, species_id: 8, market: 'M 01/2021/Khémi', initial_quantity: 412000 },

  // M 19/2025/DRANEF-GON
  { nursery_id: 14, species_id: 18, market: 'M 19/2025/DRANEF-GON', initial_quantity: 130000 },
  { nursery_id: 14, species_id: 28, market: 'M 19/2025/DRANEF-GON', initial_quantity: 130000 },
  { nursery_id: 14, species_id: 32, market: 'M 19/2025/DRANEF-GON', initial_quantity: 2500 },
  { nursery_id: 14, species_id: 15, market: 'M 19/2025/DRANEF-GON', initial_quantity: 3500 },
  { nursery_id: 14, species_id: 22, market: 'M 19/2025/DRANEF-GON', initial_quantity: 10000 },
  { nursery_id: 14, species_id: 24, market: 'M 19/2025/DRANEF-GON', initial_quantity: 24000 },

  // M 39/2023/DRANEF-RSK
  { nursery_id: 15, species_id: 31, market: 'M 39/2023/DRANEF-RSK', initial_quantity: 130000 },
  { nursery_id: 15, species_id: 33, market: 'M 39/2023/DRANEF-RSK', initial_quantity: 200000 },
  { nursery_id: 15, species_id: 8, market: 'M 39/2023/DRANEF-RSK', initial_quantity: 130000 },
  { nursery_id: 15, species_id: 34, market: 'M 39/2023/DRANEF-RSK', initial_quantity: 150000 },

  // M 40/2023/DRANEF-RSK
  { nursery_id: 13, species_id: 1, market: 'M 40/2023/DRANEF-RSK', initial_quantity: 5700 },
  { nursery_id: 13, species_id: 17, market: 'M 40/2023/DRANEF-RSK', initial_quantity: 4800 },
  { nursery_id: 13, species_id: 26, market: 'M 40/2023/DRANEF-RSK', initial_quantity: 6300 },
  { nursery_id: 13, species_id: 31, market: 'M 40/2023/DRANEF-RSK', initial_quantity: 230000 },
  { nursery_id: 13, species_id: 33, market: 'M 40/2023/DRANEF-RSK', initial_quantity: 236000 },
  { nursery_id: 13, species_id: 4, market: 'M 40/2023/DRANEF-RSK', initial_quantity: 77200 },
  { nursery_id: 13, species_id: 6, market: 'M 40/2023/DRANEF-RSK', initial_quantity: 400000 },
  { nursery_id: 13, species_id: 8, market: 'M 40/2023/DRANEF-RSK', initial_quantity: 300000 },

  // M 41/2023/DRANEF-RSK
  { nursery_id: 16, species_id: 1, market: 'M 41/2023/DRANEF-RSK', initial_quantity: 18747 },
  { nursery_id: 16, species_id: 31, market: 'M 41/2023/DRANEF-RSK', initial_quantity: 10000 },
  { nursery_id: 16, species_id: 35, market: 'M 41/2023/DRANEF-RSK', initial_quantity: 80000 },
  { nursery_id: 16, species_id: 25, market: 'M 41/2023/DRANEF-RSK', initial_quantity: 50000 },
  { nursery_id: 16, species_id: 33, market: 'M 41/2023/DRANEF-RSK', initial_quantity: 60000 },
  { nursery_id: 16, species_id: 4, market: 'M 41/2023/DRANEF-RSK', initial_quantity: 220000 },

  // STOCK RESIDUEL
  { nursery_id: 1, species_id: 26, market: 'Remp 01/ANEF/2023 STOCK RESIDUEL', initial_quantity: 12000 },
  { nursery_id: 1, species_id: 8, market: 'Remp 01/ANEF/2023 STOCK RESIDUEL', initial_quantity: 30000 },
  { nursery_id: 4, species_id: 9, market: 'Remp 02/ANEF/2023 STOCK RESIDUEL', initial_quantity: 60000 },
  { nursery_id: 10, species_id: 15, market: 'Remp 09/ANEF/2023 STOCK RESIDUEL', initial_quantity: 30000 },
  { nursery_id: 11, species_id: 2, market: 'Remp 11/ANEF/2023 STOCK RESIDUEL', initial_quantity: 11100 },
  { nursery_id: 11, species_id: 28, market: 'Remp 11/ANEF/2023 STOCK RESIDUEL', initial_quantity: 70000 },
  { nursery_id: 11, species_id: 15, market: 'Remp 11/ANEF/2023 STOCK RESIDUEL', initial_quantity: 25000 },
  { nursery_id: 11, species_id: 29, market: 'Remp 11/ANEF/2023 STOCK RESIDUEL', initial_quantity: 25000 },
  { nursery_id: 15, species_id: 8, market: 'Remp M 39/2023/DRANEF-RSK STOCK RESIDUEL', initial_quantity: 300000 },
  { nursery_id: 15, species_id: 34, market: 'Remp M 39/2023/DRANEF-RSK STOCK RESIDUEL', initial_quantity: 50000 },
  { nursery_id: 3, species_id: 11, market: 'Remp_01/BMK/2024 STOCK RESIDUEL', initial_quantity: 150000 },
  { nursery_id: 3, species_id: 13, market: 'Remp_01/BMK/2024 STOCK RESIDUEL', initial_quantity: 80000 },
  { nursery_id: 3, species_id: 9, market: 'Remp_01/BMK/2024 STOCK RESIDUEL', initial_quantity: 12000 },
  { nursery_id: 5, species_id: 10, market: 'Remp_05/ANEF/2023 STOCK RESIDUEL', initial_quantity: 196000 },
  { nursery_id: 5, species_id: 11, market: 'Remp_05/ANEF/2023 STOCK RESIDUEL', initial_quantity: 85000 },
  { nursery_id: 5, species_id: 8, market: 'Remp_05/ANEF/2023 STOCK RESIDUEL', initial_quantity: 46000 },
  { nursery_id: 5, species_id: 14, market: 'Remp_05/ANEF/2023 STOCK RESIDUEL', initial_quantity: 43000 },
  { nursery_id: 5, species_id: 9, market: 'Remp_05/ANEF/2023 STOCK RESIDUEL', initial_quantity: 120000 },
  { nursery_id: 13, species_id: 8, market: 'Remp 40/DRANEF-RSK/2023 STOCK RESIDUEL', initial_quantity: 203000 },
  { nursery_id: 9, species_id: 15, market: 'Remp 08/ANEF/2023 STOCK RESIDUEL', initial_quantity: 147476 },
  { nursery_id: 9, species_id: 8, market: 'Remp 08/ANEF/2023 STOCK RESIDUEL', initial_quantity: 100000 }
];
