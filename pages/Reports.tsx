
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, TrendingDown, Home, Key, Users, DollarSign, FileText, Calendar, 
  MapPin, Phone, Mail, Building2, BarChart3, PieChart, Activity, Target, Zap, 
  Eye, MousePointer, Clock, CheckCircle2, XCircle, AlertCircle, ArrowUpRight, 
  Sparkles, Filter, Download, Plus
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart as RePieChart, Pie, Cell, LineChart, Line, ComposedChart, Scatter, Legend
} from 'recharts';
import { 
  CHART_DATA_MONTHLY_PERFORMANCE, CHART_DATA_CONVERSION_FUNNEL, CHART_DATA_REVENUE_SOURCE, CHART_DATA_ACTIVITY_HEATMAP, CHART_DATA_GOAL_COMPLETION,
  CHART_DATA_PRICE_EVOLUTION, CHART_DATA_TIME_TO_CLOSE, CHART_DATA_NEGOTIATION_MARGIN, CHART_DATA_SALES_BY_AGENT, CHART_DATA_SALES_BY_ZONE,
  CHART_DATA_RENTAL_YIELD, CHART_DATA_OCCUPANCY_RATE, CHART_DATA_CONTRACT_EXPIRATIONS, CHART_DATA_RENTAL_PRICES, CHART_DATA_PAYMENT_STATUS,
  CHART_DATA_LEAD_SOURCES, CHART_DATA_RESPONSE_TIME, CHART_DATA_LEAD_LOST_REASONS, CHART_DATA_LEAD_QUALITY, CHART_DATA_CONVERSION_BY_SOURCE,
  CHART_DATA_STOCK_AGING, CHART_DATA_PRICE_M2, CHART_DATA_TYPE_DISTRIBUTION, CHART_DATA_FEATURE_DEMAND, CHART_DATA_PORTFOLIO_VALUE
} from '../constants';

// --- UI Components ---

const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={`rounded-3xl border border-white/60 bg-white/40 shadow-sm backdrop-blur-xl transition-all duration-300 ${className}`} {...props} />
);

// Tabs Context
const TabsContext = React.createContext<{ value: string; onValueChange: (v: string) => void }>({ value: '', onValueChange: () => {} });

const Tabs: React.FC<{ value: string; onValueChange: (v: string) => void; children: React.ReactNode; className?: string }> = ({ value, onValueChange, children, className }) => (
  <TabsContext.Provider value={{ value, onValueChange }}>
    <div className={className}>{children}</div>
  </TabsContext.Provider>
);

const TabsList: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`flex items-center gap-2 p-1.5 ${className}`}>
    {children}
  </div>
);

const TabsTrigger: React.FC<{ value: string; children: React.ReactNode; className?: string }> = ({ value, children, className }) => {
  const { value: selectedValue, onValueChange } = React.useContext(TabsContext);
  const isSelected = selectedValue === value;
  return (
    <button
      className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 outline-none
      ${isSelected 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105' 
        : 'bg-white/40 text-gray-500 hover:bg-white/80 hover:text-gray-900 hover:scale-105'
      } ${className}`}
      onClick={() => onValueChange(value)}
    >
      {children}
    </button>
  );
};

const TabsContent: React.FC<{ value: string; children: React.ReactNode; className?: string }> = ({ value, children, className }) => {
  const { value: selectedValue } = React.useContext(TabsContext);
  if (selectedValue !== value) return null;
  return <div className={`animate-slide-up ${className}`}>{children}</div>;
};

// --- Report Widgets ---

const MetricCard = ({ title, value, change, icon: Icon, trend = 'up', subtitle, delay = 0, color = 'indigo' }: any) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => { setTimeout(() => setIsVisible(true), delay) }, [delay]);

  const colorStyles: any = {
    indigo: { icon: 'bg-indigo-50 text-indigo-600', text: 'group-hover:text-indigo-600', border: 'group-hover:border-indigo-200' },
    blue: { icon: 'bg-blue-50 text-blue-600', text: 'group-hover:text-blue-600', border: 'group-hover:border-blue-200' },
    green: { icon: 'bg-green-50 text-green-600', text: 'group-hover:text-green-600', border: 'group-hover:border-green-200' },
    purple: { icon: 'bg-purple-50 text-purple-600', text: 'group-hover:text-purple-600', border: 'group-hover:border-purple-200' },
    orange: { icon: 'bg-orange-50 text-orange-600', text: 'group-hover:text-orange-600', border: 'group-hover:border-orange-200' },
  };
  const theme = colorStyles[color] || colorStyles.indigo;

  return (
    <Card 
      className={`p-6 group hover:shadow-xl hover:-translate-y-1 hover:bg-white/60 transition-all duration-500 ${theme.border} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className={`text-3xl font-bold text-gray-900 mb-2 transition-colors ${theme.text}`}>{value}</h3>
          {subtitle && <p className="text-xs text-gray-400 mb-3">{subtitle}</p>}
          <div className="flex items-center gap-2">
            <span className={`flex items-center text-xs font-bold px-2 py-0.5 rounded-full ${trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {trend === 'up' ? <TrendingUp size={12} className="mr-1"/> : <TrendingDown size={12} className="mr-1"/>}
              {Math.abs(change)}%
            </span>
            <span className="text-xs text-gray-400">vs mes anterior</span>
          </div>
        </div>
        <div className={`p-3 rounded-2xl ${theme.icon} shadow-sm transition-transform group-hover:scale-110 duration-500`}>
          <Icon size={24} />
        </div>
      </div>
    </Card>
  );
};

const ChartCard = ({ title, children, delay = 0, className }: any) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => { setTimeout(() => setIsVisible(true), delay) }, [delay]);

  return (
    <Card className={`p-6 hover:shadow-lg hover:border-indigo-100 transition-all duration-500 ${className} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-base font-bold text-gray-900 flex items-center gap-2">
          {title}
        </h4>
        <button className="text-gray-400 hover:text-indigo-600 transition-colors"><Filter size={16}/></button>
      </div>
      {children}
    </Card>
  );
};

const Reports: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY || document.documentElement.scrollTop;
      setIsScrolled(scrollPosition > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen pb-20 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 px-2 animate-fade-in">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-2 flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            Analytics Hub
          </h1>
          <p className="text-gray-500 text-lg">Inteligencia de negocio en tiempo real.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 hover:border-indigo-200 transition-all shadow-sm">
              <Calendar size={16}/> Este Mes
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-xl text-sm font-bold text-indigo-600 hover:bg-indigo-100 transition-all shadow-sm">
              <Download size={16}/> Exportar
           </button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
        <div className={`sticky top-4 z-40 transition-all duration-300 ${isScrolled ? 'translate-y-0' : 'translate-y-0'}`}>
           <div className="mx-auto w-full md:w-fit bg-white/80 backdrop-blur-xl border border-white/50 shadow-xl shadow-indigo-500/10 p-1.5 rounded-full overflow-x-auto no-scrollbar">
              <TabsList className="min-w-max">
                <TabsTrigger value="overview"><Activity className="w-4 h-4" /> General</TabsTrigger>
                <TabsTrigger value="sales"><DollarSign className="w-4 h-4" /> Ventas</TabsTrigger>
                <TabsTrigger value="rentals"><Key className="w-4 h-4" /> Alquileres</TabsTrigger>
                <TabsTrigger value="leads"><Users className="w-4 h-4" /> Leads</TabsTrigger>
                <TabsTrigger value="properties"><Building2 className="w-4 h-4" /> Propiedades</TabsTrigger>
              </TabsList>
           </div>
        </div>

        {/* 1. OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <MetricCard title="Ingresos" value="$2.4M" change={12.5} icon={DollarSign} color="indigo" delay={0} />
            <MetricCard title="Leads" value="842" change={8.3} icon={Users} color="blue" delay={100} />
            <MetricCard title="Stock" value="342" change={-2.1} trend="down" icon={Home} color="purple" delay={200} />
            <MetricCard title="Cierres" value="28" change={3.2} icon={CheckCircle2} color="green" delay={300} />
            <MetricCard title="Visitas" value="142" change={15.0} icon={Eye} color="orange" delay={400} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ChartCard title="Rendimiento Financiero" className="lg:col-span-2" delay={400}>
               <div className="h-[300px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={CHART_DATA_MONTHLY_PERFORMANCE}>
                     <defs>
                       <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/><stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/></linearGradient>
                       <linearGradient id="colorAlq" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.3}/><stop offset="95%" stopColor="#0EA5E9" stopOpacity={0}/></linearGradient>
                     </defs>
                     <XAxis dataKey="name" axisLine={false} tickLine={false} />
                     <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                     <Tooltip />
                     <Area type="monotone" dataKey="Ventas" stroke="#4F46E5" fill="url(#colorVentas)" />
                     <Area type="monotone" dataKey="Alquileres" stroke="#0EA5E9" fill="url(#colorAlq)" />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
            </ChartCard>
            <ChartCard title="Funnel de Conversión" delay={500}>
              <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={CHART_DATA_CONVERSION_FUNNEL} layout="vertical">
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} style={{fontSize: 12}} />
                          <Tooltip />
                          <Bar dataKey="value" fill="#818CF8" radius={[0, 4, 4, 0]} />
                      </BarChart>
                  </ResponsiveContainer>
              </div>
            </ChartCard>
            <ChartCard title="Fuentes de Ingreso" delay={600}>
              <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                      <RePieChart>
                          <Pie data={CHART_DATA_REVENUE_SOURCE} dataKey="value" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8">
                              {CHART_DATA_REVENUE_SOURCE.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                          </Pie>
                          <Tooltip />
                          <Legend verticalAlign="bottom" height={36}/>
                      </RePieChart>
                  </ResponsiveContainer>
              </div>
            </ChartCard>
            <ChartCard title="Mapa de Actividad" delay={700}>
               <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={CHART_DATA_ACTIVITY_HEATMAP}>
                          <XAxis dataKey="day" axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Bar dataKey="val" fill="#F472B6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                  </ResponsiveContainer>
               </div>
            </ChartCard>
            <ChartCard title="Cumplimiento de Metas" delay={800}>
               <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={CHART_DATA_GOAL_COMPLETION} layout="vertical">
                          <XAxis type="number" hide />
                          <YAxis dataKey="goal" type="category" width={80} axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Bar dataKey="current" stackId="a" fill="#34D399" radius={[0, 4, 4, 0]} />
                          <Bar dataKey="target" stackId="b" fill="#E2E8F0" radius={[0, 4, 4, 0]} />
                      </BarChart>
                  </ResponsiveContainer>
               </div>
            </ChartCard>
          </div>
        </TabsContent>
        
        {/* 2. SALES TAB */}
        <TabsContent value="sales" className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <MetricCard title="Volumen" value="$1.8M" change={10.2} icon={DollarSign} color="indigo" />
                <MetricCard title="Avg. Ticket" value="$185k" change={5.1} icon={Target} color="blue" />
                <MetricCard title="Comisiones" value="$54k" change={12.0} icon={TrendingUp} color="green" />
                <MetricCard title="Días Mercado" value="45" change={-5.2} trend="down" icon={Clock} color="orange" />
                <MetricCard title="Nuevas Ops" value="12" change={2.5} icon={Plus} color="purple" />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 <ChartCard title="Evolución de Precios (USD)">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={CHART_DATA_PRICE_EVOLUTION}><XAxis dataKey="month"/><YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']}/><Tooltip/><Line type="monotone" dataKey="avgPrice" stroke="#4F46E5" strokeWidth={3} dot={{r:4}}/></LineChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Tiempo de Cierre (Días)">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_TIME_TO_CLOSE}><XAxis dataKey="type"/><Tooltip/><Bar dataKey="days" fill="#60A5FA" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Margen Negociación">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><RePieChart><Pie data={CHART_DATA_NEGOTIATION_MARGIN} dataKey="count" nameKey="range" cx="50%" cy="50%" outerRadius={80} fill="#8884d8"><Cell fill="#60A5FA"/><Cell fill="#818CF8"/><Cell fill="#A78BFA"/><Cell fill="#C084FC"/></Pie><Tooltip/><Legend/></RePieChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Ventas por Agente">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_SALES_BY_AGENT} layout="vertical"><XAxis type="number" hide/><YAxis dataKey="agent" type="category" width={60}/><Tooltip/><Bar dataKey="sales" fill="#34D399" radius={[0,4,4,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Ventas por Zona" className="lg:col-span-2">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={CHART_DATA_SALES_BY_ZONE}><XAxis dataKey="zone"/><Tooltip/><Area type="monotone" dataKey="value" stroke="#F59E0B" fill="#FDE68A"/></AreaChart></ResponsiveContainer></div>
                 </ChartCard>
             </div>
        </TabsContent>
        
        {/* 3. RENTALS TAB */}
        <TabsContent value="rentals" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <MetricCard title="Activos" value="124" change={2.4} icon={Home} color="blue" />
                <MetricCard title="Ocupación" value="98%" change={1.2} icon={CheckCircle2} color="green" />
                <MetricCard title="Yield Avg" value="4.2%" change={0.1} icon={TrendingUp} color="purple" />
                <MetricCard title="Mora" value="2.1%" change={-0.5} trend="down" icon={AlertCircle} color="red" />
                <MetricCard title="Renovaciones" value="8" change={10.0} icon={FileText} color="indigo" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <ChartCard title="Rentabilidad por Zona (%)">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_RENTAL_YIELD} layout="vertical"><XAxis type="number" hide/><YAxis dataKey="zone" type="category" width={60}/><Tooltip/><Bar dataKey="yield" fill="#34D399" radius={[0,4,4,0]} barSize={20}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Tasa de Ocupación Histórica">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={CHART_DATA_OCCUPANCY_RATE}><XAxis dataKey="month"/><YAxis domain={[80,100]} hide/><Tooltip/><Area type="monotone" dataKey="rate" stroke="#10B981" fill="#D1FAE5"/></AreaChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Vencimientos Próximos">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_CONTRACT_EXPIRATIONS}><XAxis dataKey="month"/><Tooltip/><Bar dataKey="count" fill="#F87171" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Precios Promedio">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_RENTAL_PRICES}><XAxis dataKey="type"/><Tooltip/><Bar dataKey="price" fill="#818CF8" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Estado de Pagos" className="md:col-span-2">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><RePieChart><Pie data={CHART_DATA_PAYMENT_STATUS} dataKey="value" nameKey="status" cx="50%" cy="50%" outerRadius={80}><Cell fill="#34D399"/><Cell fill="#FBBF24"/><Cell fill="#F87171"/></Pie><Tooltip/><Legend/></RePieChart></ResponsiveContainer></div>
                 </ChartCard>
            </div>
        </TabsContent>

         {/* 4. LEADS TAB */}
         <TabsContent value="leads" className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <MetricCard title="Total Leads" value="450" change={15.0} icon={Users} color="blue" />
                <MetricCard title="Calificados" value="120" change={8.5} icon={Target} color="green" />
                <MetricCard title="Costo Lead" value="$4.50" change={-12.0} trend="down" icon={DollarSign} color="orange" />
                <MetricCard title="Resp. Time" value="12m" change={-5.0} trend="down" icon={Clock} color="purple" />
                <MetricCard title="Conversión" value="3.2%" change={0.4} icon={TrendingUp} color="indigo" />
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <ChartCard title="Fuentes de Leads">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><RePieChart><Pie data={CHART_DATA_LEAD_SOURCES} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8"><Cell fill="#60A5FA"/><Cell fill="#34D399"/><Cell fill="#FBBF24"/><Cell fill="#F87171"/><Cell fill="#A78BFA"/></Pie><Tooltip/><Legend/></RePieChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Tiempo Respuesta (min)">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_RESPONSE_TIME}><XAxis dataKey="agent"/><Tooltip/><Bar dataKey="minutes" fill="#F472B6" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Motivos de Pérdida">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_LEAD_LOST_REASONS} layout="vertical"><XAxis type="number" hide/><YAxis dataKey="reason" type="category" width={80} style={{fontSize:'10px'}}/><Tooltip/><Bar dataKey="count" fill="#94A3B8" radius={[0,4,4,0]} barSize={15}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Calidad de Leads (Scoring)">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_LEAD_QUALITY}><XAxis dataKey="grade"/><Tooltip/><Bar dataKey="count" fill="#818CF8" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Conversión por Fuente (%)" className="lg:col-span-2">
                      <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_CONVERSION_BY_SOURCE}><XAxis dataKey="source"/><Tooltip/><Bar dataKey="rate" fill="#10B981" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
             </div>
        </TabsContent>

         {/* 5. PROPERTIES TAB */}
         <TabsContent value="properties" className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <MetricCard title="Total Stock" value="85" change={2.1} icon={Building2} color="indigo" />
                <MetricCard title="Valor Total" value="$18M" change={5.4} icon={DollarSign} color="green" />
                <MetricCard title="Avg. Precio" value="$210k" change={1.2} icon={Target} color="blue" />
                <MetricCard title="Días Stock" value="65" change={-2.0} trend="down" icon={Clock} color="orange" />
                <MetricCard title="Visitas/Prop" value="8.5" change={10.5} icon={Eye} color="purple" />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <ChartCard title="Antigüedad de Stock">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_STOCK_AGING}><XAxis dataKey="range"/><Tooltip/><Bar dataKey="count" fill="#FB923C" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Precio m² por Barrio (USD)">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_PRICE_M2}><XAxis dataKey="barrio"/><Tooltip/><Bar dataKey="price" fill="#818CF8" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Distribución por Tipo">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><RePieChart><Pie data={CHART_DATA_TYPE_DISTRIBUTION} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={80} fill="#8884d8"><Cell fill="#60A5FA"/><Cell fill="#34D399"/><Cell fill="#FBBF24"/><Cell fill="#F87171"/><Cell fill="#A78BFA"/></Pie><Tooltip/><Legend/></RePieChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Demanda de Características">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_FEATURE_DEMAND} layout="vertical"><XAxis type="number" hide/><YAxis dataKey="feature" type="category" width={70}/><Tooltip/><Bar dataKey="score" fill="#F472B6" radius={[0,4,4,0]}/></BarChart></ResponsiveContainer></div>
                 </ChartCard>
                 <ChartCard title="Valor del Portafolio" className="md:col-span-2">
                     <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={CHART_DATA_PORTFOLIO_VALUE}><XAxis dataKey="range"/><Tooltip/><Area type="monotone" dataKey="count" stroke="#10B981" fill="#D1FAE5"/></AreaChart></ResponsiveContainer></div>
                 </ChartCard>
             </div>
        </TabsContent>

      </Tabs>
    </div>
  );
};

export default Reports;
