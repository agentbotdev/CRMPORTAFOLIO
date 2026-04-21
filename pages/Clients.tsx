
import React, { useState } from 'react';
import { MOCK_CLIENTS } from '../constants';
import { Client, ClientStatus, SalesStage } from '../types';
import { 
  User, Mail, Phone, ExternalLink, Plus, X, List as ListIcon, 
  Search, BarChart3, ArrowRight, LayoutGrid, Clock, Filter, 
  BrainCircuit, History, Home, Edit3, MessageCircle, Ticket, Check, MapPin
} from 'lucide-react';
import { LeadDetailPanel } from './Leads'; // Reusing the powerful detail panel logic, or adapting it

// --- Client Metrics Dashboard (Unchanged) ---
const ClientMetrics = () => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-fade-in">
        <div className="glass-card p-6 rounded-3xl border-l-4 border-indigo-500">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-1">Total Clientes</h3>
            <div className="flex justify-between items-end">
                <span className="text-3xl font-bold text-gray-800">{MOCK_CLIENTS.length}</span>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">+12% este mes</span>
            </div>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-emerald-500">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-1">Ventas Activas</h3>
            <div className="flex justify-between items-end">
                <span className="text-3xl font-bold text-gray-800">{MOCK_CLIENTS.filter(c => c.tipo_operacion_preferida === 'venta').length}</span>
                <span className="text-xs font-bold text-gray-400">En pipeline</span>
            </div>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-purple-500">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-1">Alquileres</h3>
            <div className="flex justify-between items-end">
                <span className="text-3xl font-bold text-gray-800">{MOCK_CLIENTS.filter(c => c.tipo_operacion_preferida === 'alquiler').length}</span>
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">Alta demanda</span>
            </div>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-orange-500">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-1">Lifetime Value</h3>
            <div className="flex justify-between items-end">
                <span className="text-3xl font-bold text-gray-800">$4.5M</span>
                <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">Avg: $350k</span>
            </div>
        </div>
    </div>
);

// --- MAIN COMPONENT ---

const Clients: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'metrics'>('metrics');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  
  // MAIN TABS
  // 1: Todos, 2: Ventas, 3: Alquileres, 4: Por Estado, 5: Por Etapa
  const [mainTab, setMainTab] = useState<'todos' | 'ventas' | 'alquileres' | 'por_estado' | 'por_etapa'>('todos');

  // SUB TABS
  const [statusSubTab, setStatusSubTab] = useState<ClientStatus>('interesado');
  const [stageSubTab, setStageSubTab] = useState<SalesStage>('indagacion');

  // Helper to filter clients based on active tabs
  const getFilteredClients = () => {
    let clients = MOCK_CLIENTS;

    // Search filter
    if (searchTerm) {
      clients = clients.filter(c => c.nombre.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    switch (mainTab) {
      case 'todos':
        return clients;
      case 'ventas':
        return clients.filter(c => c.tipo_operacion_preferida === 'venta');
      case 'alquileres':
        return clients.filter(c => c.tipo_operacion_preferida === 'alquiler');
      case 'por_estado':
        return clients.filter(c => c.estado_lead === statusSubTab);
      case 'por_etapa':
        return clients.filter(c => c.etapa_venta === stageSubTab);
      default:
        return clients;
    }
  };

  const displayedClients = getFilteredClients();

  // STYLES FOR TABS
  const tabBaseClass = "px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2";
  const activeTabClass = "bg-white text-indigo-600 shadow-md transform scale-105 ring-1 ring-black/5";
  const inactiveTabClass = "text-gray-500 hover:text-gray-700 hover:bg-white/50";

  return (
    <div className="max-w-[1600px] mx-auto animate-fade-in pb-10">
      
      {/* Detail Panel Modal */}
      {selectedClient && (
        <>
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity animate-fade-in" onClick={() => setSelectedClient(null)} />
            {/* Reuse LeadDetailPanel logic since Clients extend Lead in types */}
            <LeadDetailPanel lead={selectedClient} onClose={() => setSelectedClient(null)} />
        </>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Cartera de Clientes</h1>
          <p className="text-gray-500 mt-1">Gestión avanzada de relaciones y pipeline.</p>
        </div>
        <div className="flex items-center gap-3">
             <div className="bg-white/50 p-1 rounded-xl border border-white/60 flex">
                 <button onClick={() => setViewMode('list')} className={`p-2.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}><ListIcon size={18}/></button>
                 <button onClick={() => setViewMode('metrics')} className={`p-2.5 rounded-lg transition-all ${viewMode === 'metrics' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}><BarChart3 size={18}/></button>
             </div>
             <button className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-6 py-3 rounded-2xl font-bold hover:shadow-xl hover:shadow-indigo-200 transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-95">
                <Plus size={18} /> Nuevo Cliente
            </button>
        </div>
      </div>

      {viewMode === 'metrics' && <ClientMetrics />}

      {/* Main Content Card */}
      <div className="glass-card rounded-3xl overflow-hidden shadow-sm border border-white/60 flex flex-col min-h-[600px]">
          
          {/* 1. TOP BAR: MAIN SECTIONS */}
          <div className="p-4 border-b border-gray-100 flex flex-wrap gap-2 bg-gray-50/50 backdrop-blur-md sticky top-0 z-20">
             <button onClick={() => setMainTab('todos')} className={`${tabBaseClass} ${mainTab === 'todos' ? activeTabClass : inactiveTabClass}`}>Todos</button>
             <button onClick={() => setMainTab('ventas')} className={`${tabBaseClass} ${mainTab === 'ventas' ? activeTabClass : inactiveTabClass}`}>Ventas</button>
             <button onClick={() => setMainTab('alquileres')} className={`${tabBaseClass} ${mainTab === 'alquileres' ? activeTabClass : inactiveTabClass}`}>Alquileres</button>
             <div className="w-px h-8 bg-gray-200 mx-2 self-center"></div>
             <button onClick={() => setMainTab('por_estado')} className={`${tabBaseClass} ${mainTab === 'por_estado' ? activeTabClass : inactiveTabClass}`}>Por Estado</button>
             <button onClick={() => setMainTab('por_etapa')} className={`${tabBaseClass} ${mainTab === 'por_etapa' ? activeTabClass : inactiveTabClass}`}>Por Etapa</button>
             
             <div className="ml-auto relative w-full md:w-auto mt-2 md:mt-0">
                  <Search size={16} className="absolute left-3 top-3 text-gray-400"/>
                  <input 
                    type="text" 
                    placeholder="Buscar cliente..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:ring-2 focus:ring-indigo-100 outline-none w-full md:w-64 transition-shadow shadow-sm focus:shadow-md"
                  />
              </div>
          </div>

          {/* 2. SUB-SECTIONS (Conditional) */}
          
          {/* Sub-tabs for "Por Estado" */}
          {mainTab === 'por_estado' && (
            <div className="p-3 bg-indigo-50/50 border-b border-indigo-100 flex gap-2 overflow-x-auto no-scrollbar animate-slide-up">
               {(['frio', 'interesado', 'en_seguimiento', 'cerrado', 'derivacion_humano', 'rechazado'] as ClientStatus[]).map((status) => (
                  <button 
                    key={status}
                    onClick={() => setStatusSubTab(status)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-all whitespace-nowrap 
                    ${statusSubTab === status 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'bg-white text-indigo-400 hover:bg-indigo-100'}`}
                  >
                    {status.replace('_', ' ')}
                  </button>
               ))}
            </div>
          )}

          {/* Sub-tabs for "Por Etapa" */}
          {mainTab === 'por_etapa' && (
            <div className="p-3 bg-purple-50/50 border-b border-purple-100 flex gap-2 overflow-x-auto no-scrollbar animate-slide-up">
               {(['inicio', 'indagacion', 'bajada_producto', 'pre_cierre', 'cierre', 'derivacion_humano', 'visita_agendada'] as SalesStage[]).map((stage) => (
                  <button 
                    key={stage}
                    onClick={() => setStageSubTab(stage)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-all whitespace-nowrap 
                    ${stageSubTab === stage 
                      ? 'bg-purple-600 text-white shadow-md' 
                      : 'bg-white text-purple-400 hover:bg-purple-100'}`}
                  >
                    {stage.replace('_', ' ')}
                  </button>
               ))}
            </div>
          )}

          {/* 3. TABLE CONTENT */}
          <div className="flex-1 overflow-auto bg-white/40">
            <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50/80 text-[10px] uppercase text-gray-500 font-bold tracking-wider border-b border-gray-100 sticky top-0 backdrop-blur-sm z-10">
                    <tr>
                    <th className="p-5">Cliente</th>
                    <th className="p-5">Preferencia</th>
                    <th className="p-5">Estado</th>
                    <th className="p-5">Etapa Venta</th>
                    <th className="p-5">Contacto</th>
                    <th className="p-5 text-right">Acción</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {displayedClients.length > 0 ? displayedClients.map(client => (
                    <tr 
                        key={client.id} 
                        onClick={() => setSelectedClient(client)}
                        className="hover:bg-indigo-50/30 transition-colors cursor-pointer group"
                    >
                        <td className="p-5">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-white border border-indigo-50 flex items-center justify-center text-indigo-600 font-bold shadow-sm">
                                    {client.nombre.charAt(0)}
                                </div>
                                <div>
                                    <span className="font-bold text-gray-800 text-sm block group-hover:text-indigo-600 transition-colors">{client.nombre}</span>
                                    <span className="text-[10px] text-gray-400 uppercase tracking-wider">{client.id}</span>
                                </div>
                            </div>
                        </td>
                        <td className="p-5">
                            <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border 
                                ${client.tipo_operacion_preferida === 'venta' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                                {client.tipo_operacion_preferida}
                            </span>
                        </td>
                        <td className="p-5">
                            <span className="text-[10px] font-bold uppercase tracking-wide text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                                {client.estado_lead.replace('_', ' ')}
                            </span>
                        </td>
                        <td className="p-5">
                            <div className="flex items-center gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-indigo-500"></div>
                                <span className="text-xs font-medium text-gray-700 capitalize">{client.etapa_venta.replace('_', ' ')}</span>
                            </div>
                        </td>
                        <td className="p-5 text-sm text-gray-500">
                             <div className="flex flex-col gap-1">
                                 <span className="flex items-center gap-1"><Phone size={12}/> {client.telefono}</span>
                                 <span className="flex items-center gap-1 text-[10px] text-gray-400"><Clock size={10}/> 2d ago</span>
                             </div>
                        </td>
                        <td className="p-5 text-right">
                            <button className="p-2 rounded-full hover:bg-indigo-50 text-gray-300 hover:text-indigo-600 transition-colors">
                                <ArrowRight size={18} />
                            </button>
                        </td>
                    </tr>
                    )) : (
                        <tr>
                            <td colSpan={6} className="p-10 text-center text-gray-400 italic">
                                No se encontraron clientes en esta sección.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
          </div>
      </div>
    </div>
  );
};

export default Clients;
