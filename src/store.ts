
import { useState, useEffect } from 'react';

// Initial Seed Data
const INITIAL_SPECIES = [
  { id: 1, name: 'Cèdre de l\'Atlas', scientific_name: 'Cedrus atlantica' },
  { id: 2, name: 'Chêne Vert', scientific_name: 'Quercus ilex' },
  { id: 3, name: 'Arganier', scientific_name: 'Argania spinosa' },
  { id: 4, name: 'Thuya de Berbérie', scientific_name: 'Tetraclinis articulata' },
  { id: 5, name: 'Pin Maritime', scientific_name: 'Pinus pinaster' },
  { id: 6, name: 'Cyprès de l\'Atlas', scientific_name: 'Cupressus atlantica' }
];

const INITIAL_NURSERIES = [
  { id: 1, name: 'Pépinière Azrou', dranef: 'Moyen Atlas', dpanef: 'Ifrane' },
  { id: 2, name: 'Pépinière Khénifra', dranef: 'Moyen Atlas', dpanef: 'Khénifra' },
  { id: 3, name: 'Pépinière Chefchaouen', dranef: 'Rif', dpanef: 'Chefchaouen' },
  { id: 4, name: 'Pépinière Agadir', dranef: 'Souss-Massa', dpanef: 'Agadir' },
  { id: 5, name: 'Pépinière Marrakech', dranef: 'Haut Atlas', dpanef: 'Marrakech' }
];

const INITIAL_USERS = [
  { id: 1, username: 'admin', password: 'admin', role: 'admin', nursery_id: null },
  { id: 2, username: 'chef_azrou', password: 'password', role: 'manager', nursery_id: 1 },
  { id: 3, username: 'chef_khenifra', password: 'password', role: 'manager', nursery_id: 2 },
  { id: 4, username: 'chef_chefchaouen', password: 'password', role: 'manager', nursery_id: 3 },
  { id: 5, username: 'chef_agadir', password: 'password', role: 'manager', nursery_id: 4 }
];

const INITIAL_STOCKS = [
  { id: 1, nursery_id: 1, species_id: 1, market: 'M 40/2023/RSK', initial_quantity: 500000 },
  { id: 2, nursery_id: 1, species_id: 2, market: 'M 40/2023/RSK', initial_quantity: 300000 },
  { id: 3, nursery_id: 2, species_id: 1, market: 'M 41/2023/RSK', initial_quantity: 450000 },
  { id: 4, nursery_id: 3, species_id: 6, market: 'M 42/2023/RSK', initial_quantity: 200000 },
  { id: 5, nursery_id: 4, species_id: 3, market: 'M 43/2023/RSK', initial_quantity: 1000000 }
];

// Helper to load from localStorage
const load = (key: string, defaultValue: any) => {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : defaultValue;
};

// Helper to save to localStorage
const save = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const useStore = () => {
  const [species, setSpecies] = useState(() => load('species', INITIAL_SPECIES));
  const [nurseries, setNurseries] = useState(() => load('nurseries', INITIAL_NURSERIES));
  const [users, setUsers] = useState(() => load('users', INITIAL_USERS));
  const [stocks, setStocks] = useState(() => load('stocks', INITIAL_STOCKS));
  const [removalSlips, setRemovalSlips] = useState(() => load('removal_slips', []));
  const [exitSlips, setExitSlips] = useState(() => load('exit_slips', []));

  useEffect(() => {
    save('species', species);
    save('nurseries', nurseries);
    save('users', users);
    save('stocks', stocks);
    save('removal_slips', removalSlips);
    save('exit_slips', exitSlips);
  }, [species, nurseries, users, stocks, removalSlips, exitSlips]);

  const addRemovalSlip = (slip: any) => {
    const newSlip = {
      ...slip,
      id: Date.now(),
      nursery_name: nurseries.find((n: any) => n.id.toString() === slip.nursery_id.toString())?.name,
      items: slip.items.map((item: any) => ({
        ...item,
        id: Math.random().toString(36).substr(2, 9),
        species_name: species.find((s: any) => s.id.toString() === item.species_id.toString())?.name
      }))
    };
    setRemovalSlips([...removalSlips, newSlip]);
  };

  const addExitSlip = (slip: any) => {
    const be = removalSlips.find((s: any) => s.id.toString() === slip.be_id.toString());
    const newSlip = {
      ...slip,
      id: Date.now(),
      be_number: be?.be_number,
      nursery_id: be?.nursery_id,
      nursery_name: be?.nursery_name,
      nursery_dranef: nurseries.find((n: any) => n.id.toString() === be?.nursery_id.toString())?.dranef,
      nursery_dpanef: nurseries.find((n: any) => n.id.toString() === be?.nursery_id.toString())?.dpanef,
      dranef_dest: be?.dranef_dest,
      dpanef_dest: be?.dpanef_dest,
      perimeter: be?.perimeter,
      contractor: be?.contractor,
      supply_market: be?.supply_market,
      plantation_market: be?.plantation_market,
      container: be?.container,
      provenance: be?.provenance,
      items: slip.items.map((item: any) => {
        const beItem = be?.items.find((bi: any) => bi.id?.toString() === item.be_item_id.toString() || bi.species_id.toString() === item.be_item_id.toString());
        return {
          ...item,
          id: Math.random().toString(36).substr(2, 9),
          species_name: beItem?.species_name || species.find((s: any) => s.id.toString() === item.species_id?.toString())?.name,
          exit_quantity: Number(item.exit_quantity),
          received_quantity: item.received_quantity ? Number(item.received_quantity) : null
        };
      })
    };
    setExitSlips([...exitSlips, newSlip]);
  };

  const updateExitSlip = (id: number, updates: any) => {
    setExitSlips(exitSlips.map((s: any) => {
      if (s.id === id) {
        return {
          ...s,
          observations: updates.observations,
          items: s.items.map((item: any) => {
            const updateItem = updates.items.find((ui: any) => ui.id === item.id);
            if (updateItem) {
              return { ...item, received_quantity: updateItem.received_quantity ? Number(updateItem.received_quantity) : null };
            }
            return item;
          })
        };
      }
      return s;
    }));
  };

  const getStockSituation = () => {
    // Start with initial stocks
    const situation = stocks.map((s: any) => ({
      ...s,
      nursery_name: nurseries.find((n: any) => n.id === s.nursery_id)?.name,
      species_name: species.find((sp: any) => sp.id === s.species_id)?.name,
      total_be: 0,
      total_bs: 0
    }));

    // Add BE quantities
    removalSlips.forEach((be: any) => {
      be.items.forEach((item: any) => {
        let entry = situation.find(s => 
          s.nursery_id.toString() === be.nursery_id.toString() && 
          s.species_id.toString() === item.species_id.toString() && 
          s.market === be.supply_market
        );
        
        if (!entry) {
          entry = {
            id: Math.random(),
            nursery_id: be.nursery_id,
            nursery_name: be.nursery_name,
            species_id: item.species_id,
            species_name: item.species_name,
            market: be.supply_market,
            initial_quantity: 0,
            total_be: 0,
            total_bs: 0
          };
          situation.push(entry);
        }
        entry.total_be += Number(item.total_quantity);
      });
    });

    // Subtract BS quantities
    exitSlips.forEach((bs: any) => {
      bs.items.forEach((item: any) => {
        const be = removalSlips.find(r => r.id.toString() === bs.be_id.toString());
        if (be) {
          const beItem = be.items.find((bi: any) => bi.id?.toString() === item.be_item_id.toString() || bi.species_id.toString() === item.be_item_id.toString());
          const entry = situation.find(s => 
            s.nursery_id.toString() === be.nursery_id.toString() && 
            s.species_id.toString() === beItem?.species_id.toString() && 
            s.market === be.supply_market
          );
          if (entry) {
            entry.total_bs += Number(item.exit_quantity);
          }
        }
      });
    });

    return situation.map(s => ({
      ...s,
      current_stock: (s.initial_quantity || 0) - s.total_bs // Stock is Initial - BS. BE is just an authorization.
    }));
  };

  return {
    species,
    nurseries,
    users,
    removalSlips,
    exitSlips,
    addRemovalSlip,
    addExitSlip,
    updateExitSlip,
    getStockSituation
  };
};
