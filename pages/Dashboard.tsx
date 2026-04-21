import React from 'react';
import { Users, CheckCircle2, Calendar, DollarSign, TrendingUp, ArrowUpRight, Sparkles, Zap, Star } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';
import { MOCK_STATS, MOCK_LEADS } from '../constants';

// ---- Data Preparation for Charts ----
const leadStatusData = [
  { name: 'Nuevo', value: 15, color: '#60A5FA' },
  { name: 'Contactado', value: 25, color: '#34D399' },
  { name: 'En Visita', value: 10, color: '#FBBF24' },
  { name: 'Negociación', value: 5, color: '#F87171' },
  { name: 'Cerrado', value: 8, color: '#A78BFA' },
];

const leadsBySourceData = [
  { name: 'Portales', value: 45 },
  { name: 'WhatsApp', value: 30 },
  { name: 'Redes', value: 15 },
  { name: 'Referidos', value: 10 },
];

const activityData = Array.from({ length: 15 }, (_, i) => ({
  day: `Dia ${i + 1}`,
  leads: Math.floor(Math.random() * 10) + 2,
}));

// ---- Components ----

const KpiCard = ({ title, value, subtext, icon: Icon, colorFrom, colorTo }: any) => (
  <div className="bg-white/60 backdrop-blur-xl border border-white/50 p-6 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-indigo-500/10">
    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${colorFrom} ${colorTo} opacity-10 rounded-bl-[80px] -mr-4 -mt-4 transition-all group-hover:scale-110 group-hover:opacity-20`}></div>
    <div className="relative z-10">
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${colorFrom} ${colorTo} flex items-center justify-center mb-4 shadow-sm text-white`}>
        <Icon size={24} />
      </div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{value}</h3>
      {subtext && <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 mt-2 bg-emerald-50 w-fit px-2 py-1 rounded-full"><TrendingUp size={12}/> {subtext}</div>}
    </div>
  </div>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
    <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
    {children}
  </h3>
);

const QuickActionCard = ({ icon: Icon, label, desc }: any) => (
  <div className="group bg-white/40 hover:bg-white border border-white/50 hover:border-indigo-100 p-4 rounded-2xl transition-all duration-300 cursor-pointer flex items-center gap-4">
    <div className="w-10 h-10 rounded-full bg-indigo-50 group-hover:bg-indigo-600 transition-colors flex items-center justify-center text-indigo-600 group-hover:text-white">
      <Icon size={20} />
    </div>
    <div>
      <h4 className="font-bold text-slate-700 text-sm group-hover:text-indigo-700">{label}</h4>
      <p className="text-xs text-slate-400">{desc}</p>
    </div>
  </div>
)

const Dashboard: React.FC = () => {
  const hotLeads = MOCK_LEADS.filter(l => l.temperatura === 'caliente');

  return (
    <div className="max-w-[1600px] mx-auto space-y-8 animate-fade-in">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          title="Total Leads" 
          value={MOCK_STATS.totalLeads} 
          subtext="+12% vs mes" 
          icon={Users} 
          colorFrom="from-blue-500"
          colorTo="to-indigo-500"
        />
        <KpiCard 
          title="Leads Calificados" 
          value={MOCK_STATS.qualifiedLeads} 
          subtext="Tasa 28%" 
          icon={CheckCircle2} 
          colorFrom="from-emerald-500"
          colorTo="to-teal-500"
        />
        <KpiCard 
          title="Visitas Agendadas" 
          value={MOCK_STATS.visitsScheduled} 
          subtext="Esta semana" 
          icon={Calendar} 
          colorFrom="from-orange-500"
          colorTo="to-amber-500"
        />
        <KpiCard 
          title="Negociación (Est.)" 
          value={`$${(MOCK_STATS.negotiationAmount / 1000).toFixed(0)}k`} 
          subtext="3 activas" 
          icon={DollarSign} 
          colorFrom="from-purple-500"
          colorTo="to-pink-500"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Column: Charts */}
        <div className="xl:col-span-2 space-y-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          
          {/* Activity Chart */}
          <div className="glass-card p-8 rounded-3xl bg-white/60">
            <div className="flex justify-between items-center mb-6">
              <SectionTitle>Actividad de Leads</SectionTitle>
              <select className="bg-white border border-slate-200 text-xs font-medium text-slate-500 rounded-lg px-3 py-1 outline-none hover:border-indigo-300 transition-colors">
                <option>Últimos 30 días</option>
                <option>Últimos 7 días</option>
              </select>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" hide />
                  <YAxis hide />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                  <Area type="monotone" dataKey="leads" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-3xl bg-white/60">
              <SectionTitle>Estado del Pipeline</SectionTitle>
              <div className="h-48 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={leadStatusData}
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={6}
                      dataKey="value"
                      cornerRadius={6}
                    >
                      {leadStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                   <span className="text-2xl font-bold text-slate-700">{MOCK_STATS.totalLeads}</span>
                   <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Total</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 justify-center mt-2">
                {leadStatusData.map((entry, i) => (
                  <div key={i} className="flex items-center text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-full border border-slate-100">
                    <span className="w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: entry.color }}></span>
                    {entry.name}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl bg-white/60">
              <SectionTitle>Fuente de Leads</SectionTitle>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={leadsBySourceData} layout="vertical" barSize={16}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={70} tick={{fontSize: 11, fill: '#64748B'}} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px' }} />
                    <Bar dataKey="value" fill="#34D399" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          
          {/* AI Insight */}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-6 rounded-3xl shadow-xl shadow-indigo-300/50 text-white relative overflow-hidden group">
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors"></div>
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                   <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_#4ade80]"></div>
                   <span className="text-xs font-bold tracking-widest uppercase opacity-80">AI Agent Active</span>
                </div>
                <h4 className="text-lg font-bold leading-tight mb-2">2 Oportunidades detectadas hoy</h4>
                <p className="text-sm text-indigo-100 mb-4 opacity-90">El lead Juan Pérez muestra comportamiento de cierre inminente.</p>
                <button className="w-full py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 border border-white/10">
                   Ver Análisis <ArrowUpRight size={14}/>
                </button>
             </div>
          </div>

          {/* Quick Access Stack */}
          <div className="glass-card p-6 rounded-3xl bg-white/60">
             <h3 className="font-bold text-slate-800 mb-4">Accesos Rápidos</h3>
             <div className="space-y-3">
                <QuickActionCard icon={Sparkles} label="Nueva Captación" desc="Registrar propiedad" />
                <QuickActionCard icon={Zap} label="Lead Rápido" desc="Ingreso manual" />
                <QuickActionCard icon={Star} label="Ver Destacados" desc="Propiedades top" />
             </div>
          </div>

          {/* Hot Leads List */}
          <div className="glass-card p-6 rounded-3xl bg-white/60">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-800">🔥 Hot Leads</h3>
              <button className="text-xs text-indigo-600 font-bold hover:text-indigo-700">Ver todo</button>
            </div>
            <div className="space-y-3">
              {hotLeads.map((lead) => (
                <div key={lead.id} className="flex items-center gap-3 p-3 bg-white/50 hover:bg-white rounded-2xl transition-all duration-300 border border-slate-100 hover:border-indigo-100 shadow-sm hover:shadow-md cursor-pointer group">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-700 flex items-center justify-center font-bold text-sm shadow-inner">
                    {lead.nombre.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">{lead.nombre}</p>
                    <p className="text-xs text-slate-500 truncate">{lead.tipo_operacion_preferida} • {lead.zonas_preferidas?.[0] || 'CABA'}</p>
                  </div>
                  <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                    {lead.score_interes}/10
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;