import React, { useState, useEffect, useMemo } from 'react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  LayoutDashboard, 
  Trees, 
  Warehouse, 
  FileText, 
  LogOut, 
  History,
  Plus,
  Search,
  AlertTriangle,
  Download,
  Printer,
  Database,
  User as UserIcon,
  Sprout,
  TrendingUp,
  Table as TableIcon,
  FileSpreadsheet,
  BarChart3,
  FileUp,
  CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Species, Nursery, Stock, RemovalSlip, ExitSlip, User } from './types';
import { DRANEF_DPANEF_MAP, DRANEF_OPTIONS, DRANEF_ABBR } from './constants';
import { supabase } from './supabase';

import { MOCK_SPECIES, MOCK_NURSERIES, MOCK_USERS, MOCK_STOCKS } from './mockData';

// --- Helpers ---

const formatNumberPDF = (num: number) => {
  return (num || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

const exportToExcel = (data: any[], fileName: string) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  XLSX.writeFile(wb, `${fileName}.xlsx`);
};

const Login = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [users] = useState<User[]>(MOCK_USERS);

  const handleSelectUser = (id: number) => {
    const user = users.find(u => u.id === id);
    if (user) {
      onLogin(user);
    }
  };

  const admin = users.find(u => u.role === 'admin');
  const managers = users.filter(u => u.role === 'manager');

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-50 rounded-2xl mb-4">
            <Trees className="w-8 h-8 text-sky-600" />
          </div>
          <h1 className="text-3xl font-bold text-zinc-900">Gestion des Pépinières</h1>
          <p className="text-zinc-500 mt-2">Sélectionnez un profil pour accéder à la plateforme</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Central Admin */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest px-2">Administration Centrale</h2>
            {admin && (
              <button
                onClick={() => handleSelectUser(admin.id)}
                className="w-full p-6 bg-white border border-zinc-100 rounded-3xl shadow-sm hover:shadow-md hover:border-sky-200 transition-all text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center text-white">
                    <LayoutDashboard className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-zinc-900 group-hover:text-sky-600 transition-colors">Direction Centrale</div>
                    <div className="text-xs text-zinc-400 uppercase font-bold tracking-tighter mt-0.5">Accès Total (ANEF)</div>
                  </div>
                </div>
              </button>
            )}
          </div>

          {/* Nursery Managers */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest px-2">Pépiniéristes (Régional)</h2>
            <div className="grid gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {managers.map(u => (
                <button
                  key={u.id}
                  onClick={() => handleSelectUser(u.id)}
                  className="w-full p-4 bg-white border border-zinc-100 rounded-2xl shadow-sm hover:shadow-md hover:border-sky-200 transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-400 group-hover:bg-sky-50 group-hover:text-sky-600 transition-all">
                      <Trees className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-zinc-900 text-sm group-hover:text-sky-600 transition-colors">
                        {u.username.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                      </div>
                      <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-tighter">Responsable Pépinière</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Card = ({ children, title, icon: Icon, className = "" }: any) => {
  const hasBg = className.includes('bg-');
  return (
    <div className={`${hasBg ? '' : 'bg-white'} rounded-2xl shadow-sm border border-black/5 p-6 ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-lg font-semibold ${className.includes('text-white') ? 'text-white' : 'text-zinc-800'}`}>{title}</h3>
          {Icon && <Icon className={`w-5 h-5 ${className.includes('text-white') ? 'text-white/80' : 'text-sky-600'}`} />}
        </div>
      )}
      {children}
    </div>
  );
};

const Button = ({ children, onClick, variant = "primary", className = "", icon: Icon, type = "submit", title }: any) => {
  const variants: any = {
    primary: "bg-sky-600 text-white hover:bg-sky-700",
    secondary: "bg-zinc-100 text-zinc-900 hover:bg-zinc-200",
    outline: "border border-zinc-200 text-zinc-600 hover:bg-zinc-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100"
  };
  return (
    <button 
      type={type}
      onClick={onClick}
      title={title}
      className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${variants[variant]} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
};

const Input = ({ label, ...props }: any) => (
  <div className="space-y-1.5">
    <label className="text-sm font-medium text-zinc-600">{label}</label>
    <input 
      {...props}
      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all text-sm"
    />
  </div>
);

const Select = ({ label, options, ...props }: any) => (
  <div className="space-y-1.5">
    <label className="text-sm font-medium text-zinc-600">{label}</label>
    <select 
      {...props}
      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all text-sm"
    >
      <option value="">Sélectionner...</option>
      {options.map((opt: any) => (
        <option key={opt.id} value={opt.id}>{opt.name}</option>
      ))}
    </select>
  </div>
);

const NavItem = ({ active, onClick, icon: Icon, label }: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
      active 
        ? 'bg-sky-50 text-sky-700 shadow-sm shadow-sky-100/50' 
        : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
    }`}
  >
    <Icon className={`w-5 h-5 ${active ? 'text-sky-600' : 'text-zinc-400'}`} />
    {label}
  </button>
);

const Dashboard = ({ data, user }: any) => {
  const [viewMode, setViewMode] = useState<'stats' | 'evolution'>('stats');
  const stock = data.stocks || [];
  const removalSlips = data.removalSlips || [];
  const exitSlips = data.exitSlips || [];

  const filteredStock = user.role === 'manager' 
    ? stock.filter((s: any) => s.nursery_id === user.nursery_id)
    : stock;

  const filteredBE = user.role === 'manager'
    ? removalSlips.filter((s: any) => s.nursery_id === user.nursery_id)
    : removalSlips;

  const filteredBS = user.role === 'manager'
    ? exitSlips.filter((s: any) => s.nursery_id === user.nursery_id)
    : exitSlips;

  const totalPlants = filteredStock.reduce((sum: number, s: any) => sum + s.current_stock, 0);
  
  const totalBEPlants = filteredBE.reduce((sum: number, s: any) => {
    return sum + (s.items?.reduce((iSum: number, i: any) => iSum + i.total_quantity, 0) || 0);
  }, 0);

  const totalBSPlants = filteredBS.reduce((sum: number, s: any) => {
    return sum + (s.items?.reduce((iSum: number, i: any) => iSum + i.exit_quantity, 0) || 0);
  }, 0);

  const evolutionData = useMemo(() => {
    const dates: string[] = [];
    const allEvents = [
      ...filteredBE.map((s: any) => ({ date: s.be_date.split('T')[0], type: 'BE', qty: s.items?.reduce((sum: number, i: any) => sum + i.total_quantity, 0) || 0 })),
      ...filteredBS.map((s: any) => ({ date: s.exit_date.split('T')[0], type: 'BS', qty: s.items?.reduce((sum: number, i: any) => sum + i.exit_quantity, 0) || 0 }))
    ];

    allEvents.forEach(e => {
      if (!dates.includes(e.date)) dates.push(e.date);
    });

    return dates.sort().map(date => {
      const beQty = allEvents.filter(e => e.date === date && e.type === 'BE').reduce((sum, e) => sum + e.qty, 0);
      const bsQty = allEvents.filter(e => e.date === date && e.type === 'BS').reduce((sum, e) => sum + e.qty, 0);
      return { date, be: beQty, bs: bsQty };
    });
  }, [filteredBE, filteredBS]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-zinc-900">Tableau de Bord</h2>
        <div className="flex bg-zinc-100 p-1 rounded-xl border border-black/5">
          <button 
            onClick={() => setViewMode('stats')}
            className={`px-4 py-2 rounded-lg text-xs font-black transition-all flex items-center gap-2 ${viewMode === 'stats' ? 'bg-white text-sky-600 shadow-sm' : 'text-zinc-500 hover:text-zinc-900'}`}
          >
            <TableIcon className="w-3.5 h-3.5" />
            Statistiques
          </button>
          <button 
            onClick={() => setViewMode('evolution')}
            className={`px-4 py-2 rounded-lg text-xs font-black transition-all flex items-center gap-2 ${viewMode === 'evolution' ? 'bg-white text-sky-600 shadow-sm' : 'text-zinc-500 hover:text-zinc-900'}`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Évolution
          </button>
        </div>
      </div>

      {viewMode === 'stats' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Total Plants en Stock" icon={Trees} className="bg-sky-50 border-sky-100">
              <div className="text-4xl font-black text-sky-900 mt-2">{totalPlants.toLocaleString()}</div>
              <div className="text-xs font-bold text-sky-600 mt-1 uppercase tracking-widest">Plants disponibles</div>
            </Card>
            <Card title="Total Plants (BE)" icon={FileText}>
              <div className="text-4xl font-black text-zinc-900 mt-2">{totalBEPlants.toLocaleString()}</div>
              <div className="text-xs font-bold text-zinc-400 mt-1 uppercase tracking-widest">Plants autorisés (Enlèvement)</div>
            </Card>
            <Card title="Total Plants (BS)" icon={History}>
              <div className="text-4xl font-black text-zinc-900 mt-2">{totalBSPlants.toLocaleString()}</div>
              <div className="text-xs font-bold text-zinc-400 mt-1 uppercase tracking-widest">Plants expédiés (Sortie)</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card title="Derniers Mouvements" className="!p-0 overflow-hidden">
              <div className="divide-y divide-black/5">
                {filteredBS.slice(-5).reverse().map((s: any) => (
                  <div key={s.id} className="p-4 flex items-center justify-between hover:bg-zinc-50 transition-colors font-black">
                    <div>
                      <div className="font-black text-zinc-900">BS {s.bs_number}</div>
                      <div className="text-[10px] text-zinc-400 font-black uppercase">{s.nursery_name} → {s.perimeter}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-sky-600">
                        {s.items?.reduce((sum: number, i: any) => sum + i.exit_quantity, 0).toLocaleString()} plants
                      </div>
                      <div className="text-[10px] text-zinc-400 font-black">{new Date(s.exit_date).toLocaleDateString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Alertes Stock Bas" icon={AlertTriangle}>
              <div className="space-y-4">
                {filteredStock.filter((s: any) => s.current_stock < 1000).map((s: any, idx: number) => (
                  <div key={idx} className="flex items-center gap-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600">
                      <Warehouse className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-zinc-900">{s.species_name}</div>
                      <div className="text-[10px] text-amber-700 font-black uppercase">{s.nursery_name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-amber-600">{s.current_stock.toLocaleString()}</div>
                      <div className="text-[10px] text-amber-700 font-bold uppercase">Restants</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      ) : (
        <Card title="Évolution des Enlèvements et Sorties" className="h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={evolutionData}>
              <defs>
                <linearGradient id="colorBe" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorBs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
              <Area 
                type="monotone" 
                dataKey="be" 
                name="Enlèvements (BE)" 
                stroke="#0284c7" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorBe)" 
              />
              <Area 
                type="monotone" 
                dataKey="bs" 
                name="Sorties (BS)" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorBs)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      )}
    </div>
  );
};

const StockSituation = ({ data, user }: any) => {
  const [filters, setFilters] = useState({ nurseryId: '', speciesId: '', market: '' });
  const stock = data.stocks || [];
  const nurseries = data.nurseries || [];
  const species = data.species || [];

  const filteredStock = useMemo(() => {
    let result = stock;
    if (user.role === 'manager') {
      result = result.filter((s: any) => s.nursery_id === user.nursery_id);
    } else if (filters.nurseryId) {
      result = result.filter((s: any) => s.nursery_id.toString() === filters.nurseryId);
    }
    if (filters.speciesId) result = result.filter((s: any) => s.species_id.toString() === filters.speciesId);
    if (filters.market) result = result.filter((s: any) => s.market === filters.market);
    return result;
  }, [stock, filters, user]);

  const markets = useMemo(() => Array.from(new Set(stock.map((s: any) => s.market))).filter(Boolean), [stock]);

  const handleExportExcel = () => {
    const exportData = filteredStock.map(s => ({
      'Pépinière': s.nursery_name,
      'Espèce': s.species_name,
      'Marché': s.market,
      'Initial': s.initial_quantity,
      'BE (Autorisé)': s.total_be,
      'BS (Sorti)': s.total_bs,
      'Reste (Init - BE)': Math.max(0, s.initial_quantity - s.total_be),
      'Stock Réel (Init - BS)': Math.max(0, s.initial_quantity - s.total_bs)
    }));
    exportToExcel(exportData, 'Situation_Stock');
  };

  const groupedStock = filteredStock.reduce((acc: any, curr: any) => {
    const market = curr.market || 'Sans Marché';
    if (!acc[market]) acc[market] = [];
    acc[market].push(curr);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
        {user.role === 'admin' && (
          <Select 
            label="Pépinière" 
            options={nurseries} 
            value={filters.nurseryId} 
            onChange={(e: any) => setFilters({...filters, nurseryId: e.target.value})} 
          />
        )}
        <Select 
          label="Espèce" 
          options={species} 
          value={filters.speciesId} 
          onChange={(e: any) => setFilters({...filters, speciesId: e.target.value})} 
        />
        <Select 
          label="Marché" 
          options={markets.map(m => ({ id: m, name: m }))} 
          value={filters.market} 
          onChange={(e: any) => setFilters({...filters, market: e.target.value})} 
        />
        <div className="flex items-end">
          <Button onClick={handleExportExcel} variant="secondary" icon={FileSpreadsheet} className="w-full">Exporter Excel</Button>
        </div>
      </div>

      {Object.entries(groupedStock).map(([market, items]: [string, any]) => (
        <Card key={market} title={`Marché: ${market}`} className="overflow-hidden !p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[1000px]">
              <thead>
                <tr className="text-xs font-black text-zinc-900 uppercase border-b border-black/5 bg-zinc-50/50">
                  <th className="px-6 py-4">Pépinière / Espèce</th>
                  <th className="px-6 py-4">Initial</th>
                  <th className="px-6 py-4">BE (Autorisé)</th>
                  <th className="px-6 py-4">BS (Sorti)</th>
                  <th className="px-6 py-4">Reste (Init - BE)</th>
                  <th className="px-6 py-4">Stock Réel (Init - BS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {items.map((s: any, idx: number) => {
                  const resteInitBE = Math.max(0, s.initial_quantity - s.total_be);
                  const resteInitBS = Math.max(0, s.initial_quantity - s.total_bs);
                  
                  return (
                    <tr key={idx} className="text-sm hover:bg-zinc-50/50 transition-colors font-black">
                      <td className="px-6 py-4">
                        <div className="font-black text-zinc-900">{s.species_name}</div>
                        <div className="text-[10px] text-zinc-400 font-black uppercase">{s.nursery_name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-black text-zinc-600">{(s.initial_quantity || 0).toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-black text-zinc-600">{s.total_be.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-black text-zinc-900">{s.total_bs.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-black text-amber-600">
                          {resteInitBE.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-black ${
                          resteInitBS > 1000 ? 'bg-sky-50 text-sky-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {resteInitBS.toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-zinc-50/80 font-black text-zinc-900">
                  <td className="px-6 py-4 text-right uppercase text-[10px] tracking-widest text-zinc-400">Total Marché</td>
                  <td className="px-6 py-4 text-zinc-600">
                    {items.reduce((sum: number, i: any) => sum + (i.initial_quantity || 0), 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-zinc-600">
                    {items.reduce((sum: number, i: any) => sum + i.total_be, 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-zinc-900">
                    {items.reduce((sum: number, i: any) => sum + i.total_bs, 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-amber-600">
                    {items.reduce((sum: number, i: any) => sum + Math.max(0, i.initial_quantity - i.total_be), 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sky-600">
                    {items.reduce((sum: number, i: any) => sum + Math.max(0, i.initial_quantity - i.total_bs), 0).toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Card>
      ))}
    </div>
  );
};

const RemovalSlipManager = ({ slips, stocks, nurseries, species, onRefresh, user }: any) => {
  const [showAdd, setShowAdd] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ be_number: '', nurseryId: '', startDate: '', endDate: '' });
  
  const filteredSlips = useMemo(() => {
    let result = slips;
    if (user.role === 'manager') {
      result = result.filter((s: any) => Number(s.nursery_id) === Number(user.nursery_id));
    } else if (filters.nurseryId) {
      result = result.filter((s: any) => Number(s.nursery_id) === Number(filters.nurseryId));
    }
    if (filters.be_number) result = result.filter((s: any) => s.be_number.toLowerCase().includes(filters.be_number.toLowerCase()));
    if (filters.startDate) result = result.filter((s: any) => new Date(s.be_date) >= new Date(filters.startDate));
    if (filters.endDate) result = result.filter((s: any) => new Date(s.be_date) <= new Date(filters.endDate));
    return result;
  }, [slips, filters, user]);

  const [form, setForm] = useState({
    be_number: '',
    be_date: new Date().toISOString().split('T')[0],
    dranef_dest: '',
    dpanef_dest: '',
    perimeter: '',
    nursery_id: user.role === 'manager' ? user.nursery_id : '',
    contractor: '',
    supply_market: '',
    plantation_market: '',
    market_num: '',
    market_year: new Date().getFullYear().toString(),
    container: 'Sachet 12x18',
    provenance: 'Pépinière',
    items: [] as any[]
  });

  useEffect(() => {
    if (form.market_num && form.market_year && form.dranef_dest) {
      const abbr = DRANEF_ABBR[form.dranef_dest] || '';
      setForm(prev => ({
        ...prev,
        plantation_market: `${prev.market_num}/DRANEF-${abbr}/${prev.market_year}`
      }));
    }
  }, [form.market_num, form.market_year, form.dranef_dest]);

  const availableSpecies = useMemo(() => {
    const targetNurseryId = parseInt(form.nursery_id);
    if (!targetNurseryId) return [];
    const nurseryStocks = stocks.filter((s: any) => s.nursery_id === targetNurseryId);
    const speciesIds = Array.from(new Set(nurseryStocks.map((s: any) => s.species_id)));
    return species.filter((s: any) => speciesIds.includes(s.id));
  }, [stocks, form.nursery_id, species]);

  const getAvailableMarketsForItem = (speciesId: string) => {
    const targetNurseryId = parseInt(form.nursery_id);
    if (!targetNurseryId || !speciesId) return [];
    const nurseryStocks = stocks.filter((s: any) => s.nursery_id === targetNurseryId && s.species_id.toString() === speciesId.toString());
    return Array.from(new Set(nurseryStocks.map((s: any) => s.market))).filter(Boolean);
  };

  const handleExportExcel = () => {
    const exportData = filteredSlips.flatMap((s: any) => 
      (s.items || []).map((item: any) => ({
        'N° BE': s.be_number,
        'Date': new Date(s.be_date).toLocaleDateString(),
        'Pépinière': s.nursery_name,
        'Destination': s.dranef_dest + ' / ' + s.dpanef_dest,
        'Périmètre': s.perimeter,
        'Entrepreneur': s.contractor,
        'Marché Plantation': s.plantation_market,
        'Espèce': item.species_name,
        'Marché Fourniture': item.supply_market,
        'Quantité': item.total_quantity
      }))
    );
    exportToExcel(exportData, 'Historique_BE');
  };

  const exportBE = (s: RemovalSlip) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Bon d'Enlèvement", 105, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.text(`N° BE: ${s.be_number}`, 20, 35);
    doc.text(`Date: ${new Date(s.be_date).toLocaleDateString()}`, 20, 40);
    
    autoTable(doc, {
      startY: 55,
      body: [
        ["Date d'enlèvement :", new Date(s.be_date).toLocaleDateString()],
        ["Pépinière d'origine :", s.nursery_name || '-'],
        ["DRANEF Destination :", s.dranef_dest],
        ["DPANEF Destination :", s.dpanef_dest],
        ["Périmètre :", s.perimeter],
        ["Entrepreneur :", s.contractor],
        ["Marché Plantation :", s.plantation_market || '-'],
        ["Conteneur :", s.container || '-'],
        ["Provenance :", s.provenance || '-']
      ],
      theme: 'plain',
      styles: { fontSize: 9, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } }
    });

    const tableBody = s.items?.map(item => [
      item.species_name || '-',
      item.supply_market || '-',
      formatNumberPDF(item.total_quantity),
      ''
    ]) || [];

    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 10,
      head: [['Espèce', 'Marché Fourniture', 'Quantité autorisée', 'Observations']],
      body: tableBody,
      theme: 'grid',
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0] },
      styles: { fontSize: 9 }
    });

    doc.save(`BE_${s.be_number}.pdf`);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setError('');
    if (form.items.length === 0) {
      setError('Veuillez ajouter au moins une espèce');
      return;
    }

    // Stock validation
    for (const item of form.items) {
      const stockItem = stocks.find((s: any) => 
        Number(s.nursery_id) === Number(form.nursery_id) && 
        Number(s.species_id) === Number(item.species_id) && 
        s.market === item.supply_market
      );
      
      if (!stockItem) {
        setError(`L'espèce sélectionnée n'est pas disponible dans cette pépinière pour ce marché.`);
        return;
      }
      
      if (Number(item.total_quantity) > stockItem.current_stock) {
        setError(`Quantité insuffisante pour ${stockItem.species_name}. Stock disponible: ${stockItem.current_stock.toLocaleString()}`);
        return;
      }
    }
    
    onRefresh(form); // Using onRefresh as the local handler
    
    setForm({
      be_number: '',
      be_date: new Date().toISOString().split('T')[0],
      dranef_dest: '',
      dpanef_dest: '',
      perimeter: '',
      nursery_id: user.role === 'manager' ? user.nursery_id : '',
      contractor: '',
      supply_market: '',
      plantation_market: '',
      market_num: '',
      market_year: new Date().getFullYear().toString(),
      container: 'Sachet 12x18',
      provenance: 'Pépinière',
      items: []
    });
    setShowAdd(false);
  };

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { species_id: '', total_quantity: '', supply_market: '' }] });
  };

  const removeItem = (index: number) => {
    setForm({ ...form, items: form.items.filter((_, i) => i !== index) });
  };

  const updateItem = (index: number, field: string, value: string) => {
    const newItems = [...form.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setForm({ ...form, items: newItems });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
        <Input label="N° BE" value={filters.be_number} onChange={(e: any) => setFilters({...filters, be_number: e.target.value})} placeholder="Rechercher..." />
        {user.role === 'admin' && (
          <Select 
            label="Pépinière" 
            options={nurseries} 
            value={filters.nurseryId} 
            onChange={(e: any) => setFilters({...filters, nurseryId: e.target.value})} 
          />
        )}
        <div className="flex gap-2 col-span-full md:col-span-2">
          <Input label="Du" type="date" value={filters.startDate} onChange={(e: any) => setFilters({...filters, startDate: e.target.value})} />
          <Input label="Au" type="date" value={filters.endDate} onChange={(e: any) => setFilters({...filters, endDate: e.target.value})} />
        </div>
        <div className="flex items-end">
          <Button onClick={handleExportExcel} variant="secondary" icon={FileSpreadsheet} className="w-full">Exporter Excel</Button>
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => { setError(''); setShowAdd(true); }} icon={Plus} className="bg-sky-600 hover:bg-sky-700">Nouveau Bon d'Enlèvement</Button>
      </div>

      <Card title="Historique des BE" className="overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-black text-zinc-900 uppercase border-b border-black/5 bg-zinc-50/50">
                <th className="px-6 py-4">N° BE / Date</th>
                <th className="px-6 py-4">Destination / Périmètre</th>
                <th className="px-6 py-4">Pépinière</th>
                <th className="px-6 py-4">Espèces & Quantités</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {filteredSlips.map((s: RemovalSlip) => (
                <tr key={s.id} className="text-sm hover:bg-sky-50/30 transition-colors font-black">
                  <td className="px-6 py-4">
                    <div className="font-black text-sky-700 text-base">{s.be_number}</div>
                    <div className="text-[10px] text-zinc-400 font-black">{new Date(s.be_date).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4">
                    {s.plantation_market && <div className="text-[10px] text-sky-600 font-black uppercase mb-1">Marché: {s.plantation_market}</div>}
                    <div className="text-zinc-900 font-black">{s.perimeter}</div>
                    <div className="text-[10px] text-zinc-400 uppercase font-black">{s.dranef_dest} / {s.dpanef_dest}</div>
                    {s.supply_market && <div className="text-[10px] text-blue-600 font-black mt-1">Fourniture: {s.supply_market}</div>}
                  </td>
                  <td className="px-6 py-4 text-zinc-600 font-black">{s.nursery_name}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {s.items?.map((item, idx) => (
                        <div key={idx} className="px-2 py-1 bg-sky-50 rounded-lg flex items-center gap-2 border border-sky-100">
                          <span className="text-[10px] font-black text-zinc-600">{item.species_name}</span>
                          <span className="text-[10px] font-black text-sky-600">{item.total_quantity.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Button variant="outline" icon={Printer} className="!p-2 text-sky-600 border-sky-200" onClick={() => exportBE(s)}></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {showAdd && (
        <Modal title="Nouveau Bon d'Enlèvement" onClose={() => setShowAdd(false)}>
          <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
            {error && <div className="p-4 bg-red-50 text-red-600 text-xs font-bold rounded-2xl border border-red-100">{error}</div>}
            
            <div className="grid grid-cols-2 gap-4">
              <Input label="N° Bon d'Enlèvement" value={form.be_number} onChange={(e: any) => setForm({...form, be_number: e.target.value})} required />
              <Input label="Date" type="date" value={form.be_date} onChange={(e: any) => setForm({...form, be_date: e.target.value})} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select 
                label="DRANEF Destination" 
                options={DRANEF_OPTIONS} 
                value={form.dranef_dest} 
                onChange={(e: any) => setForm({...form, dranef_dest: e.target.value, dpanef_dest: ''})} 
                required 
              />
              <Select 
                label="DPANEF Destination" 
                options={(DRANEF_DPANEF_MAP[form.dranef_dest] || []).map(d => ({ id: d, name: d }))} 
                value={form.dpanef_dest} 
                onChange={(e: any) => setForm({...form, dpanef_dest: e.target.value})} 
                required 
                disabled={!form.dranef_dest}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Input 
                label="N° Marché" 
                value={form.market_num} 
                onChange={(e: any) => setForm({...form, market_num: e.target.value})} 
                placeholder="Ex: 01"
                required 
              />
              <Input 
                label="Année" 
                value={form.market_year} 
                onChange={(e: any) => setForm({...form, market_year: e.target.value})} 
                placeholder="Ex: 2025"
                required 
              />
              <Input 
                label="Périmètre" 
                value={form.perimeter} 
                onChange={(e: any) => setForm({...form, perimeter: e.target.value})} 
                required 
              />
            </div>

            {form.plantation_market && (
              <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 flex items-center justify-between">
                <span className="text-[10px] font-black text-sky-400 uppercase">Marché Généré</span>
                <span className="text-xs font-black text-sky-700">{form.plantation_market}</span>
              </div>
            )}
            
            {user.role === 'admin' ? (
              <Select 
                label="Pépinière d'origine" 
                options={nurseries} 
                value={form.nursery_id} 
                onChange={(e: any) => setForm({...form, nursery_id: e.target.value, items: []})} 
                required 
              />
            ) : (
              <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100 text-sm font-bold text-zinc-700">
                Pépinière: {nurseries.find((n: any) => n.id === user.nursery_id)?.name}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4">
              <Input label="Entrepreneur" value={form.contractor} onChange={(e: any) => setForm({...form, contractor: e.target.value})} required />
            </div>

            <div className="space-y-4 pt-4 border-t border-black/5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest">Espèces à enlever</h4>
                <Button type="button" variant="outline" size="sm" onClick={addItem} icon={Plus}>Ajouter</Button>
              </div>
              
              {form.items.map((item, idx) => (
                <div key={idx} className="space-y-4 bg-zinc-50 p-4 rounded-2xl border border-black/5">
                  <div className="grid grid-cols-2 gap-4">
                    <Select 
                      label="Espèce" 
                      options={availableSpecies} 
                      value={item.species_id} 
                      onChange={(e: any) => updateItem(idx, 'species_id', e.target.value)} 
                      required 
                    />
                    <Select 
                      label="Marché Fourniture" 
                      options={getAvailableMarketsForItem(item.species_id).map(m => ({ id: m, name: m }))} 
                      value={item.supply_market} 
                      onChange={(e: any) => updateItem(idx, 'supply_market', e.target.value)} 
                      required 
                      disabled={!item.species_id}
                    />
                  </div>
                  <div className="flex gap-4 items-end">
                    <div className="flex-1">
                      <Input label="Quantité" type="number" value={item.total_quantity} onChange={(e: any) => updateItem(idx, 'total_quantity', e.target.value)} required />
                    </div>
                    <button type="button" onClick={() => removeItem(idx)} className="p-3 text-red-400 hover:text-red-600 transition-colors">
                      <AlertTriangle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Button className="w-full py-4">Valider le Bon d'Enlèvement</Button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const ExitSlipManager = ({ slips, history, stocks, nurseries, onAdd, onUpdate, user }: any) => {
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState<ExitSlip | null>(null);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ bs_number: '', nurseryId: '', dranef: '', startDate: '', endDate: '' });
  
  const [form, setForm] = useState({
    bs_number: '',
    be_id: '',
    exit_date: new Date().toISOString().split('T')[0],
    responsible: user.username,
    observations: '',
    items: [] as any[]
  });

  const filteredHistory = useMemo(() => {
    let result = history || [];
    if (user.role === 'manager') {
      result = result.filter((h: any) => Number(h.nursery_id) === Number(user.nursery_id));
    }
    if (filters.bs_number) result = result.filter((h: any) => h.bs_number.toLowerCase().includes(filters.bs_number.toLowerCase()));
    if (filters.nurseryId) result = result.filter((h: any) => Number(h.nursery_id) === Number(filters.nurseryId));
    if (filters.dranef) result = result.filter((h: any) => h.nursery_dranef === filters.dranef);
    if (filters.startDate) result = result.filter((h: any) => new Date(h.exit_date) >= new Date(filters.startDate));
    if (filters.endDate) result = result.filter((h: any) => new Date(h.exit_date) <= new Date(filters.endDate));
    return result;
  }, [history, filters, user]);

  const activeSlips = useMemo(() => {
    let result = (slips || []).filter((s: any) => s.items?.some((i: any) => i.remaining_quantity > 0));
    if (user.role === 'manager') {
      result = result.filter((s: any) => Number(s.nursery_id) === Number(user.nursery_id));
    }
    return result;
  }, [slips, user]);

  const dranefs = Array.from(new Set(nurseries.map((n: any) => n.dranef)));

  const totalExitQty = filteredHistory.reduce((sum: number, h: any) => sum + (h.items?.reduce((s: number, i: any) => s + (Number(i.exit_quantity) || 0), 0) || 0), 0);
  const totalReceivedQty = filteredHistory.reduce((sum: number, h: any) => sum + (h.items?.reduce((s: number, i: any) => s + (Number(i.received_quantity) || 0), 0) || 0), 0);
  const exitPercentage = totalExitQty > 0 ? (totalReceivedQty / totalExitQty) * 100 : 0;

  const handleExportExcel = () => {
    const exportData = filteredHistory.flatMap((h: any) => 
      (h.items || []).map((item: any) => ({
        'N° BS': h.bs_number,
        'Date Sortie': new Date(h.exit_date).toLocaleDateString(),
        'N° BE': h.be_number,
        'Pépinière': h.nursery_name,
        'Destination': h.dranef_dest + ' / ' + h.dpanef_dest,
        'Périmètre': h.perimeter,
        'Entrepreneur': h.contractor,
        'Marché Plantation': h.plantation_market,
        'Espèce': item.species_name,
        'Marché Fourniture': item.supply_market,
        'Qté Sortie': item.exit_quantity,
        'Qté Reçue': item.received_quantity || 0,
        'Responsable': h.responsible
      }))
    );
    exportToExcel(exportData, 'Historique_BS');
  };

  const selectedBE = (slips || []).find((s: any) => Number(s.id) === Number(form.be_id));

  const exportBS = (h: any) => {
    const doc = new jsPDF();
    
    // Logo & Header
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("ANEF", 105, 15, { align: 'center' });
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("AGENCE NATIONALE DES EAUX ET FORETS", 105, 20, { align: 'center' });
    
    doc.setLineWidth(0.5);
    doc.line(20, 25, 190, 25);

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Bon de Sortie", 105, 35, { align: 'center' });
    
    // Origin - Destination Table
    autoTable(doc, {
      startY: 45,
      head: [['Origine - Pépinière', 'Destination - Périmètre']],
      body: [
        [`DRANEF: ${h.nursery_dranef || '-'}`, `DRANEF: ${h.dranef_dest || '-'}`],
        [`DPANEF: ${h.nursery_dpanef || '-'}`, `DPANEF: ${h.dpanef_dest || '-'}`],
        [`Pépinière: ${h.nursery_name || '-'}`, `Périmètre: ${h.perimeter || '-'}`],
        [`N° Bon Sortie: ${h.bs_number}`, `N° Bon Enlèvement: ${h.be_number || '-'}`],
        [`Marché Plantation: ${h.plantation_market || '-'}`, `Date Livraison: ${new Date(h.exit_date).toLocaleDateString()}`],
        [`Responsable: ${h.responsible}`, `Titulaire Marché: ${h.contractor || '-'}`],
      ],
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' },
      columnStyles: { 0: { cellWidth: 85 }, 1: { cellWidth: 85 } }
    });

    // Observations
    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY,
      body: [[`Observations : ${h.observations || ''}`]],
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 2, minCellHeight: 10 }
    });

    // Items Table
    const tableBody = h.items?.map((item: any) => [
      h.perimeter || '-',
      item.species_name || '-',
      item.supply_market || '-',
      h.container || '-',
      h.provenance || '-',
      formatNumberPDF(Number(item.exit_quantity)),
      item.received_quantity != null ? formatNumberPDF(Number(item.received_quantity)) : ''
    ]) || [];

    const totalQty = h.items?.reduce((sum: number, i: any) => sum + (Number(i.exit_quantity) || 0), 0) || 0;

    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 5,
      head: [['Périmètre', 'Espèce', 'Marché Fourn.', 'Conteneur', 'Provenance', 'Qté sortie', 'Nbr de plants reçu']],
      body: [
        ...tableBody,
        [{ content: 'Total', colSpan: 5, styles: { halign: 'right', fontStyle: 'bold' } }, { content: formatNumberPDF(totalQty), styles: { fontStyle: 'bold' } }, '']
      ],
      theme: 'grid',
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontSize: 7 },
      styles: { fontSize: 8 }
    });

    // Signatures
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("Signatures", 105, finalY, { align: 'center' });
    
    doc.setFontSize(8);
    doc.text("Responsable de la pépinière", 40, finalY + 10, { align: 'center' });
    doc.text("Chauffeur", 105, finalY + 10, { align: 'center' });
    doc.text("Responsable de chantier", 170, finalY + 10, { align: 'center' });

    doc.save(`BS_${h.bs_number}.pdf`);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setError('');
    if (!form.be_id) {
      setError('Veuillez sélectionner un Bon d\'Enlèvement');
      return;
    }
    if (form.items.length === 0) {
      setError('Veuillez sélectionner au moins une espèce');
      return;
    }
    
    onAdd(form);
    
    setForm({ bs_number: '', be_id: '', exit_date: new Date().toISOString().split('T')[0], responsible: user.username, observations: '', items: [] });
    setShowAdd(false);
  };

  const handleUpdateBS = (e: any) => {
    e.preventDefault();
    if (!showEdit) return;
    
    onUpdate(showEdit.id, showEdit);
    
    setShowEdit(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, bsId: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileExt = file.name.split('.').pop();
    const fileName = `${bsId}_${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
      const { error: uploadError } = await supabase.storage
        .from('signed-docs')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('signed-docs')
        .getPublicUrl(filePath);

      const bs = history.find((h: any) => h.id === bsId);
      if (bs) {
        onUpdate(bsId, { ...bs, signed_doc_url: publicUrl });
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Erreur lors de l\'importation du document');
    }
  };

  const toggleItemSelection = (beItemId: number) => {
    const exists = form.items.find(i => i.be_item_id === beItemId.toString());
    if (exists) {
      setForm({ ...form, items: form.items.filter(i => i.be_item_id !== beItemId.toString()) });
    } else {
      setForm({ ...form, items: [...form.items, { be_item_id: beItemId.toString(), exit_quantity: '' }] });
    }
  };

  const updateItemQty = (beItemId: number, qty: string) => {
    const newItems = form.items.map(i => i.be_item_id === beItemId.toString() ? { ...i, exit_quantity: qty } : i);
    setForm({ ...form, items: newItems });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 bg-white p-6 rounded-3xl border border-black/5 shadow-sm items-end">
        <Input label="N° BS" value={filters.bs_number} onChange={(e: any) => setFilters({...filters, bs_number: e.target.value})} placeholder="Rechercher..." />
        {user.role === 'admin' && (
          <Select 
            label="Pépinière" 
            options={nurseries} 
            value={filters.nurseryId} 
            onChange={(e: any) => setFilters({...filters, nurseryId: e.target.value})} 
          />
        )}
        <Input label="Du" type="date" value={filters.startDate} onChange={(e: any) => setFilters({...filters, startDate: e.target.value})} />
        <Input label="Au" type="date" value={filters.endDate} onChange={(e: any) => setFilters({...filters, endDate: e.target.value})} />
        <div className="flex gap-2 h-[42px]">
          <Button 
            variant="outline" 
            onClick={() => setFilters({ bs_number: '', nurseryId: '', dranef: '', startDate: '', endDate: '' })}
            className="flex-1"
          >
            Réinitialiser
          </Button>
          <Button 
            variant="outline" 
            onClick={handleExportExcel}
            icon={FileSpreadsheet}
            className="flex-1 border-sky-200 text-sky-600 hover:bg-sky-50"
          >
            Exporter Excel
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-sky-50 border-sky-100">
          <div className="text-[10px] font-black uppercase tracking-widest text-sky-600">Total Sortie</div>
          <div className="text-4xl font-black mt-1 text-sky-900">{totalExitQty.toLocaleString()} <span className="text-sm font-normal opacity-60">plants</span></div>
        </Card>
        <Card className="bg-zinc-50 border-zinc-200">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Total Reçu</div>
              <div className="text-4xl font-black mt-1 text-zinc-900">{totalReceivedQty.toLocaleString()} <span className="text-sm font-normal opacity-60">plants</span></div>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-black ${exitPercentage >= 100 ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700'}`}>
              {exitPercentage.toFixed(1)}%
            </div>
          </div>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => { setError(''); setShowAdd(true); }} icon={Plus}>Nouveau Bon de Sortie</Button>
      </div>

      <Card title="Historique des BS" className="overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-black text-zinc-900 uppercase border-b border-black/5 bg-zinc-50/50">
                <th className="px-6 py-4">N° BS / Date</th>
                <th className="px-6 py-4">Réf BE</th>
                <th className="px-6 py-4">Pépinière / Destination</th>
                <th className="px-6 py-4">Espèces & Quantités</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {filteredHistory.map((h: any) => {
                const isPendingReceipt = h.items?.some((i: any) => i.received_quantity === null);
                return (
                  <tr key={h.id} className="text-sm hover:bg-zinc-50/50 transition-colors font-black">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="font-black text-zinc-900 text-base">{h.bs_number}</div>
                        {isPendingReceipt && (
                          <div title="Réception non confirmée" className="w-5 h-5 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                            <AlertTriangle className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      <div className="text-[10px] text-zinc-400 font-black">{new Date(h.exit_date).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-sky-50 text-sky-700 rounded-lg text-[10px] font-black">{h.be_number}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-zinc-900 font-black">{h.nursery_name}</div>
                      <div className="text-[10px] text-zinc-400 uppercase font-black">{h.dranef_dest} / {h.dpanef_dest}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        {h.items?.map((item: any, idx: number) => (
                          <div key={idx} className="px-2 py-1 bg-zinc-100 rounded-lg flex items-center gap-2 border border-black/5">
                            <span className="text-[10px] font-black text-zinc-600">{item.species_name}</span>
                            <span className="text-[10px] font-black text-sky-600">{(Number(item.exit_quantity) || 0).toLocaleString()}</span>
                            {item.received_quantity != null && (
                              <span className="text-[10px] font-black text-zinc-500">({Number(item.received_quantity).toLocaleString()} reçus)</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button variant="outline" icon={Printer} className="!p-2" onClick={() => exportBS(h)} title="Imprimer"></Button>
                        <Button variant="outline" icon={FileText} className="!p-2" onClick={() => setShowEdit(h)} title="Confirmer Réception"></Button>
                        
                        {!isPendingReceipt && (
                          <div className="relative">
                            <input 
                              type="file" 
                              id={`upload-${h.id}`} 
                              className="hidden" 
                              accept=".pdf,image/*"
                              onChange={(e) => handleFileUpload(e, h.id)}
                            />
                            <Button 
                              variant="outline" 
                              icon={h.signed_doc_url ? CheckCircle : FileUp} 
                              className={`!p-2 ${h.signed_doc_url ? 'text-sky-600 border-sky-200 bg-sky-50' : ''}`} 
                              onClick={() => document.getElementById(`upload-${h.id}`)?.click()}
                              title={h.signed_doc_url ? "Document signé importé" : "Importer BS signé"}
                            ></Button>
                          </div>
                        )}

                        {h.signed_doc_url && (
                          <Button 
                            variant="outline" 
                            icon={Download} 
                            className="!p-2 text-blue-600 border-blue-200 bg-blue-50" 
                            onClick={() => {
                              const link = document.createElement('a');
                              link.href = h.signed_doc_url;
                              link.target = "_blank";
                              link.download = `BS_Signe_${h.bs_number}`;
                              link.click();
                            }} 
                            title="Télécharger BS signé"
                          ></Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {showAdd && (
        <Modal title="Nouveau Bon de Sortie" onClose={() => setShowAdd(false)}>
          <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
            {error && <div className="p-4 bg-red-50 text-red-600 text-xs font-bold rounded-2xl border border-red-100">{error}</div>}
            
            <div className="grid grid-cols-2 gap-4">
              <Input label="N° Bon de Sortie" value={form.bs_number} onChange={(e: any) => setForm({...form, bs_number: e.target.value})} required />
              <Input label="Date" type="date" value={form.exit_date} onChange={(e: any) => setForm({...form, exit_date: e.target.value})} required />
            </div>

            <Select 
              label="Bon d'Enlèvement (BE)" 
              options={activeSlips.map((s: any) => ({ id: s.id, name: `${s.be_number} - ${s.perimeter}` }))} 
              value={form.be_id} 
              onChange={(e: any) => setForm({...form, be_id: e.target.value, items: []})} 
              required 
            />
            
            {selectedBE && (
              <div className="space-y-4 pt-4 border-t border-black/5">
                <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Espèces à sortir</h4>
                <div className="space-y-3">
                  {selectedBE.items?.filter((i: any) => i.remaining_quantity > 0).map((item: any) => {
                    const isSelected = form.items.find(i => i.be_item_id === item.id.toString());
                    return (
                      <div key={item.id} className={`p-4 rounded-2xl border transition-all ${isSelected ? 'bg-sky-50 border-sky-200' : 'bg-zinc-50 border-zinc-100'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={!!isSelected} 
                              onChange={() => toggleItemSelection(item.id)}
                              className="w-5 h-5 rounded-lg border-zinc-300 text-sky-600 focus:ring-sky-500"
                            />
                            <span className="text-sm font-bold text-zinc-700">{item.species_name}</span>
                          </label>
                          <span className="text-[10px] font-black text-zinc-400 uppercase">{item.remaining_quantity.toLocaleString()} dispos</span>
                        </div>
                        {isSelected && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 grid grid-cols-2 gap-4">
                            <Input 
                              label="Qté Sortie" 
                              type="number" 
                              value={isSelected.exit_quantity} 
                              onChange={(e: any) => updateItemQty(item.id, e.target.value)} 
                              required 
                            />
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-black/5">
              <Input 
                label="Observations" 
                value={form.observations} 
                onChange={(e: any) => setForm({...form, observations: e.target.value})} 
                placeholder="Ex: Chauffeur, état des plants..."
              />
            </div>

            <Button className="w-full py-4">Enregistrer le Bon de Sortie</Button>
          </form>
        </Modal>
      )}

      {showEdit && (
        <Modal title={`Confirmation Réception - ${showEdit.bs_number}`} onClose={() => setShowEdit(null)}>
          <form onSubmit={handleUpdateBS} className="space-y-6">
            <div className="space-y-4">
              {showEdit.items?.map((item: any, idx: number) => (
                <div key={idx} className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-bold text-zinc-700">{item.species_name}</span>
                    <span className="text-[10px] font-black text-zinc-400 uppercase">Sortie: {item.exit_quantity.toLocaleString()}</span>
                  </div>
                  <Input 
                    label="Nombre de plants reçu" 
                    type="number" 
                    value={item.received_quantity || ''} 
                    onChange={(e: any) => {
                      const newItems = showEdit.items?.map((it: any, i: number) => i === idx ? { ...it, received_quantity: e.target.value } : it);
                      setShowEdit({ ...showEdit, items: newItems });
                    }}
                    required
                  />
                </div>
              ))}
            </div>
            <Input 
              label="Observations" 
              value={showEdit.observations || ''} 
              onChange={(e: any) => setShowEdit({...showEdit, observations: e.target.value})} 
            />
            <Button className="w-full py-4">Mettre à jour la réception</Button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const EtatReport = ({ data, user }: any) => {
  const removalSlips = data.removalSlips || [];
  const exitSlips = data.exitSlips || [];

  const reportData = useMemo(() => {
    const groups: { [key: string]: { dranef: string, be_qty: number, bs_qty: number } } = {};

    removalSlips.forEach((rs: any) => {
      const key = rs.dranef_dest;
      if (!groups[key]) {
        groups[key] = { dranef: rs.dranef_dest, be_qty: 0, bs_qty: 0 };
      }
      const beTotal = rs.items?.reduce((sum: number, i: any) => sum + Number(i.total_quantity), 0) || 0;
      groups[key].be_qty += beTotal;
    });

    exitSlips.forEach((es: any) => {
      const key = es.dranef_dest;
      if (!groups[key]) {
        groups[key] = { dranef: es.dranef_dest, be_qty: 0, bs_qty: 0 };
      }
      const bsTotal = es.items?.reduce((sum: number, i: any) => sum + Number(i.exit_quantity), 0) || 0;
      groups[key].bs_qty += bsTotal;
    });

    return Object.values(groups).sort((a, b) => a.dranef.localeCompare(b.dranef));
  }, [removalSlips, exitSlips]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-zinc-900">État Récapitulatif par Destination</h2>
      </div>

      <Card className="overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-black text-zinc-900 uppercase border-b border-black/5 bg-zinc-50/50">
                <th className="px-6 py-4">DRANEF Destination</th>
                <th className="px-6 py-4 text-right">Total Enlèvement (BE)</th>
                <th className="px-6 py-4 text-right">Total Sortie (BS)</th>
                <th className="px-6 py-4 text-right">Taux de Réalisation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {reportData.map((row, idx) => {
                const ratio = row.be_qty > 0 ? (row.bs_qty / row.be_qty) * 100 : 0;
                return (
                  <tr key={idx} className="text-sm hover:bg-zinc-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-zinc-900">{row.dranef}</td>
                    <td className="px-6 py-4 text-right font-black text-sky-600">{row.be_qty.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right font-black text-blue-600">{row.bs_qty.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-black ${
                        ratio >= 100 ? 'bg-sky-50 text-sky-700' : 
                        ratio > 50 ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {ratio.toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
              {reportData.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-zinc-400 font-bold">Aucune donnée disponible</td>
                </tr>
              )}
            </tbody>
            {reportData.length > 0 && (
              <tfoot className="bg-zinc-50/50 border-t border-black/5">
                <tr className="text-sm font-black text-zinc-900">
                  <td className="px-6 py-4 text-right uppercase tracking-widest text-[10px]">Total Général</td>
                  <td className="px-6 py-4 text-right text-sky-600">
                    {reportData.reduce((sum, r) => sum + r.be_qty, 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right text-blue-600">
                    {reportData.reduce((sum, r) => sum + r.bs_qty, 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {(() => {
                      const totalBe = reportData.reduce((sum, r) => sum + r.be_qty, 0);
                      const totalBs = reportData.reduce((sum, r) => sum + r.bs_qty, 0);
                      return totalBe > 0 ? ((totalBs / totalBe) * 100).toFixed(1) + '%' : '0%';
                    })()}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </Card>
    </div>
  );
};

const NurseryManager = ({ nurseries }: any) => {
  const [search, setSearch] = useState('');
  const filtered = nurseries.filter((n: any) => 
    n.name.toLowerCase().includes(search.toLowerCase()) || 
    n.dranef.toLowerCase().includes(search.toLowerCase()) || 
    n.dpanef.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
        <Input 
          label="Rechercher une pépinière" 
          icon={Search} 
          value={search} 
          onChange={(e: any) => setSearch(e.target.value)} 
          placeholder="Nom, DRANEF, DPANEF..." 
        />
      </div>
      <Card title="Liste des Pépinières" className="overflow-hidden !p-0">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs font-black text-zinc-900 uppercase border-b border-black/5 bg-zinc-50/50">
              <th className="px-6 py-4">Nom</th>
              <th className="px-6 py-4">DRANEF</th>
              <th className="px-6 py-4">DPANEF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {filtered.map((n: any) => (
              <tr key={n.id} className="text-sm hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-zinc-900">{n.name}</td>
                <td className="px-6 py-4 text-zinc-600">{n.dranef}</td>
                <td className="px-6 py-4 text-zinc-600">{n.dpanef}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const SpeciesManager = ({ species }: any) => {
  const [search, setSearch] = useState('');
  const filtered = species.filter((s: any) => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.scientific_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
        <Input 
          label="Rechercher une espèce" 
          icon={Search} 
          value={search} 
          onChange={(e: any) => setSearch(e.target.value)} 
          placeholder="Nom commun ou scientifique..." 
        />
      </div>
      <Card title="Liste des Espèces" className="overflow-hidden !p-0">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs font-black text-zinc-900 uppercase border-b border-black/5 bg-zinc-50/50">
              <th className="px-6 py-4">Nom Commun</th>
              <th className="px-6 py-4">Nom Scientifique</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {filtered.map((s: any) => (
              <tr key={s.id} className="text-sm hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-zinc-900">{s.name}</td>
                <td className="px-6 py-4 italic text-zinc-500">{s.scientific_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const Modal = ({ children, title, onClose }: any) => (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
    >
      <div className="px-8 py-6 border-b border-black/5 flex items-center justify-between">
        <h3 className="text-xl font-bold text-zinc-900">{title}</h3>
        <button onClick={onClose} className="text-zinc-400 hover:text-zinc-900 transition-colors">
          <History className="w-6 h-6 rotate-45" />
        </button>
      </div>
      <div className="p-8">
        {children}
      </div>
    </motion.div>
  </div>
);

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [species, setSpecies] = useState<Species[]>(MOCK_SPECIES);
  const [nurseries, setNurseries] = useState<Nursery[]>(MOCK_NURSERIES);
  const [stocks, setStocks] = useState<Stock[]>(MOCK_STOCKS);
  const [removalSlips, setRemovalSlips] = useState<RemovalSlip[]>([]);
  const [exitSlips, setExitSlips] = useState<ExitSlip[]>([]);
  const [loading, setLoading] = useState(true);
  const [supabaseStatus, setSupabaseStatus] = useState<'connected' | 'error' | 'missing'>('connected');

  const fetchData = async () => {
    if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
      setSupabaseStatus('missing');
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const [
        { data: beData, error: beError },
        { data: bsData, error: bsError },
        { data: speciesData, error: speciesError },
        { data: nurseriesData, error: nurseriesError },
        { data: stocksData, error: stocksError }
      ] = await Promise.all([
        supabase.from('removal_slips').select('*, items:removal_slip_items(*)'),
        supabase.from('exit_slips').select('*, items:exit_slip_items(*)'),
        supabase.from('species').select('*'),
        supabase.from('nurseries').select('*'),
        supabase.from('stocks').select('*')
      ]);

      if (beError || bsError || speciesError || nurseriesError || stocksError) {
        console.error('Supabase fetch error:', { beError, bsError, speciesError, nurseriesError, stocksError });
        setSupabaseStatus('error');
      } else {
        setSupabaseStatus('connected');
      }

      if (beData) setRemovalSlips(beData);
      if (bsData) setExitSlips(bsData);
      if (speciesData && speciesData.length > 0) setSpecies(speciesData);
      if (nurseriesData && nurseriesData.length > 0) setNurseries(nurseriesData);
      if (stocksData && stocksData.length > 0) setStocks(stocksData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setSupabaseStatus('error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const data = useMemo(() => {
    const enrichedStocks = stocks.map(s => {
      const nursery = nurseries.find(n => n.id === s.nursery_id);
      const sp = species.find(sp => sp.id === s.species_id);
      
      const total_be = removalSlips
        .filter(rs => Number(rs.nursery_id) === Number(s.nursery_id))
        .reduce((sum, rs) => {
          const item = rs.items?.find(i => Number(i.species_id) === Number(s.species_id) && i.supply_market === s.market);
          return sum + (item ? Number(item.total_quantity) : 0);
        }, 0);

      const total_bs = exitSlips
        .filter(es => {
          const be = removalSlips.find(rs => Number(rs.id) === Number(es.be_id));
          return be && Number(be.nursery_id) === Number(s.nursery_id);
        })
        .reduce((sum, es) => {
          const items = es.items || [];
          return sum + items.reduce((iSum, i) => {
            const be = removalSlips.find(rs => Number(rs.id) === Number(es.be_id));
            const beItem = be?.items?.find(bi => Number(bi.id) === Number(i.be_item_id));
            if (beItem && Number(beItem.species_id) === Number(s.species_id) && beItem.supply_market === s.market) {
              return iSum + Number(i.exit_quantity);
            }
            return iSum;
          }, 0);
        }, 0);

      return {
        ...s,
        nursery_name: nursery?.name,
        dranef: nursery?.dranef,
        dpanef: nursery?.dpanef,
        species_name: sp?.name,
        total_be,
        total_bs,
        current_stock: s.initial_quantity - total_bs
      };
    });

    const enrichedRemovalSlips = removalSlips.map(rs => {
      const nursery = nurseries.find(n => Number(n.id) === Number(rs.nursery_id));
      const items = (rs.items || []).map(item => {
        const sp = species.find(sp => Number(sp.id) === Number(item.species_id));
        const exitQty = exitSlips
          .filter(es => Number(es.be_id) === Number(rs.id))
          .reduce((sum, es) => {
            const esItem = es.items?.find(i => Number(i.be_item_id) === Number(item.id));
            return sum + (esItem ? Number(esItem.exit_quantity) : 0);
          }, 0);
        return {
          ...item,
          species_name: sp?.name,
          remaining_quantity: Number(item.total_quantity) - exitQty
        };
      });
      return {
        ...rs,
        nursery_name: nursery?.name,
        items
      };
    }).sort((a, b) => new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime());

    const enrichedExitSlips = exitSlips.map(es => {
      const be = removalSlips.find(rs => Number(rs.id) === Number(es.be_id));
      const nursery = nurseries.find(n => Number(n.id) === Number(be?.nursery_id));
      const items = (es.items || []).map(item => {
        const beItem = be?.items?.find(bi => Number(bi.id) === Number(item.be_item_id));
        const sp = species.find(sp => Number(sp.id) === Number(beItem?.species_id));
        return {
          ...item,
          species_name: sp?.name,
          supply_market: beItem?.supply_market
        };
      });
      return {
        ...es,
        nursery_id: be?.nursery_id,
        be_number: be?.be_number,
        dranef_dest: be?.dranef_dest,
        dpanef_dest: be?.dpanef_dest,
        perimeter: be?.perimeter,
        contractor: be?.contractor,
        supply_market: be?.supply_market,
        plantation_market: be?.plantation_market,
        container: be?.container,
        provenance: be?.provenance,
        nursery_name: nursery?.name,
        nursery_dranef: nursery?.dranef,
        nursery_dpanef: nursery?.dpanef,
        items
      };
    }).sort((a, b) => new Date(b.exit_date).getTime() - new Date(a.exit_date).getTime());

    return {
      species,
      nurseries,
      removalSlips: enrichedRemovalSlips,
      exitSlips: enrichedExitSlips,
      stocks: enrichedStocks
    };
  }, [species, nurseries, removalSlips, exitSlips, stocks]);

  const handleAddRemovalSlip = async (newSlip: any) => {
    try {
      const { data: slipData, error: slipError } = await supabase
        .from('removal_slips')
        .insert([{
          be_number: newSlip.be_number,
          be_date: newSlip.be_date,
          dranef_dest: newSlip.dranef_dest,
          dpanef_dest: newSlip.dpanef_dest,
          perimeter: newSlip.perimeter,
          nursery_id: Number(newSlip.nursery_id),
          contractor: newSlip.contractor,
          plantation_market: newSlip.plantation_market,
          container: newSlip.container,
          provenance: newSlip.provenance
        }])
        .select()
        .single();

      if (slipError) throw slipError;

      const itemsToInsert = newSlip.items.map((item: any) => ({
        be_id: slipData.id,
        species_id: Number(item.species_id),
        total_quantity: Number(item.total_quantity),
        supply_market: item.supply_market
      }));

      const { data: itemsData, error: itemsError } = await supabase
        .from('removal_slip_items')
        .insert(itemsToInsert)
        .select();

      if (itemsError) throw itemsError;

      const slipWithItems = { ...slipData, items: itemsData };
      setRemovalSlips([...removalSlips, slipWithItems]);
      fetchData(); // Refresh all data to ensure consistency
    } catch (error) {
      console.error('Error adding removal slip:', error);
      alert('Erreur lors de l\'ajout du BE');
    }
  };

  const handleAddExitSlip = async (newSlip: any) => {
    try {
      const { data: slipData, error: slipError } = await supabase
        .from('exit_slips')
        .insert([{
          bs_number: newSlip.bs_number,
          be_id: Number(newSlip.be_id),
          exit_date: newSlip.exit_date,
          responsible: newSlip.responsible,
          observations: newSlip.observations
        }])
        .select()
        .single();

      if (slipError) throw slipError;

      const itemsToInsert = newSlip.items.map((item: any) => ({
        bs_id: slipData.id,
        be_item_id: Number(item.be_item_id),
        exit_quantity: Number(item.exit_quantity)
      }));

      const { data: itemsData, error: itemsError } = await supabase
        .from('exit_slip_items')
        .insert(itemsToInsert)
        .select();

      if (itemsError) throw itemsError;

      const slipWithItems = { ...slipData, items: itemsData };
      setExitSlips([...exitSlips, slipWithItems]);
      fetchData(); // Refresh all data to ensure consistency
    } catch (error: any) {
      console.error('Error adding exit slip:', error);
      alert(`Erreur lors de l'ajout du BS: ${error.message || 'Erreur inconnue'}`);
    }
  };

  const handleUpdateExitSlip = async (id: number, updates: any) => {
    try {
      const { error: slipError } = await supabase
        .from('exit_slips')
        .update({
          bs_number: updates.bs_number,
          exit_date: updates.exit_date,
          responsible: updates.responsible,
          observations: updates.observations,
          signed_doc_url: updates.signed_doc_url
        })
        .eq('id', id);

      if (slipError) throw slipError;

      if (updates.items) {
        const itemUpdates = updates.items.map((item: any) => 
          supabase
            .from('exit_slip_items')
            .update({ received_quantity: item.received_quantity })
            .eq('id', item.id)
        );
        await Promise.all(itemUpdates);
      }

      // Refresh local state
      const { data: updatedBS } = await supabase
        .from('exit_slips')
        .select('*, items:exit_slip_items(*)')
        .eq('id', id)
        .single();

      if (updatedBS) {
        setExitSlips(prev => prev.map(es => es.id === id ? updatedBS : es));
        fetchData(); // Refresh all data to ensure consistency
      }
    } catch (error) {
      console.error('Error updating exit slip:', error);
      alert('Erreur lors de la mise à jour du BS');
    }
  };

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-black/5 flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-200">
              <Sprout className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black text-zinc-900 leading-tight">ANEF</h1>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Stock Manager</p>
            </div>
          </div>

          <nav className="space-y-1">
            <NavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={LayoutDashboard} label="Tableau de bord" />
            <NavItem active={activeTab === 'stock'} onClick={() => setActiveTab('stock')} icon={Database} label="Situation des Stocks" />
            <NavItem active={activeTab === 'removal'} onClick={() => setActiveTab('removal')} icon={FileText} label="Bons d'Enlèvement" />
            <NavItem active={activeTab === 'exit'} onClick={() => setActiveTab('exit')} icon={History} label="Bons de Sortie" />
            <NavItem active={activeTab === 'etat'} onClick={() => setActiveTab('etat')} icon={BarChart3} label="État Récapitulatif" />
          </nav>

          {user.role === 'admin' && (
            <div className="mt-8">
              <h3 className="px-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">Administration</h3>
              <nav className="space-y-1">
                <NavItem active={activeTab === 'nurseries'} onClick={() => setActiveTab('nurseries')} icon={Warehouse} label="Pépinières" />
                <NavItem active={activeTab === 'species'} onClick={() => setActiveTab('species')} icon={Trees} label="Espèces" />
              </nav>
            </div>
          )}
        </div>

        <div className="mt-auto p-8 border-t border-black/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center border border-black/5">
              <UserIcon className="text-zinc-400 w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-zinc-900 truncate">{user.username}</p>
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={() => setUser(null)}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px] z-[60] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
          </div>
        )}
        <header className="h-20 bg-white border-b border-black/5 flex items-center justify-between px-12 shrink-0">
          <h2 className="text-xl font-black text-zinc-900">
            {activeTab === 'dashboard' && 'Tableau de bord'}
            {activeTab === 'stock' && 'Situation des Stocks'}
            {activeTab === 'removal' && "Bons d'Enlèvement"}
            {activeTab === 'exit' && 'Bons de Sortie'}
            {activeTab === 'etat' && 'État Récapitulatif'}
            {activeTab === 'nurseries' && 'Gestion des Pépinières'}
            {activeTab === 'species' && 'Gestion des Espèces'}
          </h2>

          <div className="flex items-center gap-4">
            {supabaseStatus === 'error' && (
              <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-bold border border-amber-100">
                <AlertTriangle className="w-3 h-3" />
                Erreur de connexion Supabase
              </div>
            )}
            {supabaseStatus === 'missing' && (
              <div className="flex items-center gap-2 px-3 py-1 bg-zinc-50 text-zinc-500 rounded-full text-xs font-bold border border-zinc-100">
                <Database className="w-3 h-3" />
                Mode Mock (Config manquante)
              </div>
            )}
            {supabaseStatus === 'connected' && (
              <div className="flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-xs font-bold border border-sky-100">
                <CheckCircle className="w-3 h-3" />
                Connecté à Supabase
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-12">
          {activeTab === 'dashboard' && <Dashboard data={data} user={user} />}
          {activeTab === 'stock' && <StockSituation data={data} user={user} />}
          {activeTab === 'nurseries' && <NurseryManager nurseries={data.nurseries} />}
          {activeTab === 'species' && <SpeciesManager species={data.species} />}
          {activeTab === 'removal' && (
            <RemovalSlipManager 
              slips={data.removalSlips} 
              stocks={data.stocks}
              nurseries={data.nurseries} 
              species={data.species} 
              onRefresh={handleAddRemovalSlip} 
              user={user} 
            />
          )}
          {activeTab === 'exit' && (
            <ExitSlipManager 
              slips={data.removalSlips} 
              history={data.exitSlips} 
              stocks={data.stocks}
              nurseries={data.nurseries} 
              onAdd={handleAddExitSlip}
              onUpdate={handleUpdateExitSlip}
              user={user} 
            />
          )}
          {activeTab === 'etat' && <EtatReport data={data} user={user} />}
        </main>
      </div>
    </div>
  );
};

export default App;
