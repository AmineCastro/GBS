export interface User {
  id: number;
  username: string;
  password?: string;
  role: 'admin' | 'manager';
  nursery_id: number | null;
}

export interface Species {
  id: number;
  name: string;
  scientific_name?: string;
}

export interface Nursery {
  id: number;
  name: string;
  dranef: string;
  dpanef: string;
}

export interface Stock {
  id: number;
  nursery_id: number;
  species_id: number;
  market?: string;
  initial_quantity: number;
  total_be: number;
  total_bs: number;
  current_stock: number;
  nursery_name?: string;
  species_name?: string;
  dranef?: string;
  dpanef?: string;
}

export interface RemovalSlipItem {
  id: number;
  be_id: number;
  species_id: number;
  total_quantity: number;
  remaining_quantity: number;
  species_name?: string;
  supply_market?: string;
}

export interface RemovalSlip {
  id: number;
  be_number: string;
  be_date: string;
  dranef_dest: string;
  dpanef_dest: string;
  perimeter: string;
  nursery_id: number;
  contractor: string;
  supply_market?: string;
  plantation_market?: string;
  container?: string;
  provenance?: string;
  created_at: string;
  nursery_name?: string;
  items?: RemovalSlipItem[];
}

export interface ExitSlipItem {
  id: number;
  bs_id: number;
  be_item_id: number;
  exit_quantity: number;
  received_quantity?: number | null;
  species_name?: string;
  species_id?: number;
  supply_market?: string;
}

export interface ExitSlip {
  id: number;
  bs_number: string;
  be_id: number;
  exit_date: string;
  responsible: string;
  observations?: string;
  be_number?: string;
  nursery_name?: string;
  nursery_dranef?: string;
  nursery_dpanef?: string;
  dranef_dest?: string;
  dpanef_dest?: string;
  perimeter?: string;
  contractor?: string;
  supply_market?: string;
  plantation_market?: string;
  container?: string;
  provenance?: string;
  signed_doc?: string;
  items?: ExitSlipItem[];
}
