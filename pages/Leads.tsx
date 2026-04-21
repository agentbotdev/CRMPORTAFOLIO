
import React, { useState } from 'react';
import { MOCK_LEADS, MOCK_PROPERTIES } from '../constants';
import { Lead, ClientStatus } from '../types';
import { 
  List, LayoutGrid, Phone, MessageCircle, 
  X, BrainCircuit, History, Home, Edit3, 
  Check, ArrowRight, User, Ticket, ChevronRight, Activity, MapPin
} from 'lucide-react';

const LeadBadge = ({ temp }: { temp: string }) => {
  const colors = {
    caliente: 'bg-rose-100 text-rose-700 border-rose-200',
    tibio: 'bg-amber-100 text-amber-700 border-amber-200',
    frio: 'bg-blue-100 text-blue-700 border-blue-200',
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide border ${colors[temp as keyof typeof colors] || 'bg-gray-100'}`}>
      {temp}
    </span>
  );
};

// Pipeline Stepper Component
const PipelineStepper: React.FC<{ currentStage: ClientStatus }> = ({ currentStage }) => {
  const stages: ClientStatus[] = ['frio', 'interesado', 'en_seguimiento', 'derivacion_humano', 'cerrado'];
  const currentIndex = stages.indexOf(currentStage) === -1 ? 0 : stages.indexOf(currentStage);

  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full -z-10"></div>
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-600 rounded-full -z-10 transition-all duration-500"
          style={{ width: `${(currentIndex / (stages.length - 1)) * 100}%` }}
        ></div>

        {stages.map((stage, index) => {
          const isActive = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={stage} className="flex flex-col items-center group cursor-pointer relative">
              <div 
                className={`w-4 h-4 rounded-full border-2 transition-all duration-300 z-10 
                  ${isActive ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-gray-300'}
                  ${isCurrent ? 'ring-4 ring-indigo-200 scale-125' : ''}
                `}
              ></div>
              <span className={`absolute top-6 text-[10px] font-bold uppercase tracking-wide transition-colors duration-300 w-24 text-center whitespace-normal
                ${isCurrent ? 'text-indigo-600 opacity-100' : isActive ? 'text-gray-500 opacity-100' : 'text-gray-300 opacity-0 group-hover:opacity-100'}
              `}>
                {stage.replace('_', ' ')}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const LeadDetailPanel: React.FC<{ lead: Lead; onClose: () => void }> = ({ lead, onClose }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'timeline' | 'ai' | 'chat'>('info');
  const [notes, setNotes] = useState(lead.notas || '');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [currentStage, setCurrentStage] = useState<ClientStatus>(lead.estado_lead);

  // Helper to find properties
  const consultedProp = MOCK_PROPERTIES.find(p => lead.property_interes_ids?.includes(p.id));
  const offeredProps = MOCK_PROPERTIES.filter(p => lead.properties_offered_ids?.includes(p.id));

  const handleSaveNotes = () => { setIsEditingNotes(false); };
  const handleOpenTicket = () => { alert('Redirigiendo a creación de ticket para lead: ' + lead.nombre); }

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[800px] bg-white/95 backdrop-blur-xl shadow-2xl z-50 transform transition-transform duration-500 ease-in-out border-l border-white/50 animate-slide-in-right flex flex-col">
      {/* Header with Pipeline */}
      <div className="px-8 py-6 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-20">
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-indigo-200 border-4 border-white">
               {lead.nombre.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                 <h2 className="text-2xl font-bold text-gray-800 tracking-tight">{lead.nombre}</h2>
                 <LeadBadge temp={lead.temperatura} />
              </div>
              <div className="flex flex-col text-sm text-gray-500 gap-0.5">
                 <span className="flex items-center gap-2 font-medium hover:text-indigo-600 transition-colors cursor-pointer"><Phone size={14}/> {lead.telefono}</span>
                 <span className="flex items-center gap-2 hover:text-indigo-600 transition-colors cursor-pointer"><MessageCircle size={14}/> {lead.email || 'Sin email'}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Pipeline Visualizer */}
        <div className="mb-2">
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Pipeline de Ventas</p>
           <PipelineStepper currentStage={currentStage} />
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-8 py-4 border-b border-gray-100 flex gap-4 bg-gray-50/50 justify-between items-center">
         <div className="flex gap-2">
            <select 
               value={currentStage} 
               onChange={(e) => setCurrentStage(e.target.value as ClientStatus)}
               className="bg-white border border-gray-200 text-gray-700 text-sm font-bold py-2 px-3 rounded-xl outline-none focus:ring-2 focus:ring-indigo-100 shadow-sm"
            >
               <option value="frio">Frio</option>
               <option value="interesado">Interesado</option>
               <option value="en_seguimiento">En Seguimiento</option>
               <option value="derivacion_humano">Derivación Humano</option>
               <option value="cerrado">Cerrado</option>
               <option value="rechazado">Rechazado</option>
            </select>
         </div>

         <div className="flex gap-2">
          <button 
            onClick={() => window.open(`https://wa.me/${lead.telefono.replace(/\D/g,'')}`, '_blank')}
            className="bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:-translate-y-0.5 shadow-green-200"
          >
            <MessageCircle size={16} /> WhatsApp
          </button>
          <button 
            onClick={handleOpenTicket}
            className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl font-bold text-sm hover:bg-gray-50 hover:text-indigo-600 transition-all shadow-sm flex items-center gap-2"
          >
            <Ticket size={16} /> Ticket
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scroll-smooth bg-gray-50/30">
        <div className="flex border-b border-gray-100 bg-white/80 sticky top-0 z-10 backdrop-blur-md px-8 gap-8 shadow-sm">
          <button onClick={() => setActiveTab('info')} className={`py-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'info' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Info & Propiedades</button>
          <button onClick={() => setActiveTab('timeline')} className={`py-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'timeline' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Historial</button>
          <button onClick={() => setActiveTab('chat')} className={`py-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'chat' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Chat</button>
          <button onClick={() => setActiveTab('ai')} className={`py-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'ai' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}><span className="flex items-center gap-1"><BrainCircuit size={16} /> AI Insights</span></button>
        </div>

        <div className="p-8 space-y-8">
          
          {/* INFO TAB */}
          {activeTab === 'info' && (
            <div className="space-y-8 animate-fade-in">
              
              {/* Consulted Property Highlight */}
              {consultedProp && (
                  <div className="glass-card p-0 rounded-2xl border border-white/60 overflow-hidden shadow-sm group">
                      <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex justify-between items-center">
                          <h3 className="text-sm font-bold text-indigo-900 flex items-center gap-2 uppercase tracking-wide">
                            <Home size={16}/> Propiedad Consultada
                          </h3>
                          <span className="text-[10px] bg-white text-indigo-600 px-2 py-1 rounded-md font-bold uppercase shadow-sm">{consultedProp.estado_publicacion}</span>
                      </div>
                      <div className="flex flex-col md:flex-row">
                          <div className="w-full md:w-48 h-32 relative">
                              <img src={consultedProp.imagen_principal} className="w-full h-full object-cover" alt="" />
                              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                          </div>
                          <div className="p-4 flex-1 flex flex-col justify-center">
                              <h4 className="font-bold text-gray-800 text-lg mb-1 line-clamp-1">{consultedProp.titulo}</h4>
                              <p className="text-sm text-gray-500 mb-2 flex items-center gap-1"><MapPin size={14}/> {consultedProp.direccion}, {consultedProp.barrio}</p>
                              <div className="flex items-center gap-4 mt-auto">
                                  <span className="text-lg font-bold text-indigo-600">{consultedProp.moneda} {consultedProp.precio.toLocaleString()}</span>
                                  <button className="text-xs font-bold text-gray-500 hover:text-indigo-600 border border-gray-200 hover:border-indigo-200 px-3 py-1.5 rounded-lg transition-colors">Ver Ficha</button>
                              </div>
                          </div>
                      </div>
                  </div>
              )}

              {/* Data Grid */}
              <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-xs text-gray-400 uppercase font-bold mb-1">Presupuesto</p>
                      <p className="text-sm font-bold text-gray-800">USD {((lead.rango_presupuesto_min || 0)/1000).toFixed(0)}k - {((lead.rango_presupuesto_max || 0)/1000).toFixed(0)}k</p>
                  </div>
                   <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-xs text-gray-400 uppercase font-bold mb-1">Búsqueda</p>
                      <p className="text-sm font-bold text-gray-800 capitalize">{lead.tipo_inmueble_preferido} en {lead.tipo_operacion_preferida}</p>
                  </div>
                   <div className="bg-white p-4 rounded-xl border border-gray-100 col-span-2 shadow-sm">
                      <p className="text-xs text-gray-400 uppercase font-bold mb-1">Zonas de Interés</p>
                      <div className="flex gap-2 mt-1">
                          {lead.zonas_preferidas?.map(z => (
                              <span key={z} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold">{z}</span>
                          ))}
                      </div>
                  </div>
              </div>

              {/* Offered Properties Section */}
              <div className="space-y-4">
                 <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 uppercase tracking-wide opacity-70">
                    <LayoutGrid size={16}/> Propiedades Ofrecidas ({offeredProps.length})
                 </h3>
                 <div className="grid grid-cols-1 gap-4">
                    {offeredProps.length > 0 ? offeredProps.map(p => (
                      <div key={p.id} className="flex bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer hover:border-indigo-200">
                         <div className="w-24 h-24 relative flex-shrink-0">
                             <img src={p.imagen_principal} className="w-full h-full object-cover" alt="" />
                         </div>
                         <div className="p-3 flex-1 flex flex-col justify-center">
                             <div className="flex justify-between items-start">
                                 <h4 className="text-sm font-bold text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">{p.titulo}</h4>
                                 <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded uppercase">{p.tipo_operacion}</span>
                             </div>
                             <p className="text-xs text-gray-500 mb-2">{p.barrio}</p>
                             <div className="mt-auto flex justify-between items-center">
                                 <span className="text-sm font-bold text-indigo-600">{p.moneda} {p.precio.toLocaleString()}</span>
                                 <ArrowRight size={14} className="text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all"/>
                             </div>
                         </div>
                      </div>
                    )) : (
                        <div className="text-center p-8 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
                            <p className="text-sm text-gray-400">No se han ofrecido propiedades adicionales.</p>
                            <button className="mt-2 text-xs font-bold text-indigo-600 hover:underline">Buscar propiedades compatibles</button>
                        </div>
                    )}
                 </div>
              </div>

              {/* Detailed Observations */}
              <div className="glass-card p-6 rounded-2xl border border-white/60">
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 uppercase tracking-wide opacity-70">
                      <Edit3 size={16}/> Observaciones
                    </h3>
                    {isEditingNotes ? (
                      <button onClick={handleSaveNotes} className="text-green-600 hover:text-green-700 bg-green-50 p-1.5 rounded-lg transition-colors"><Check size={16}/></button>
                    ) : (
                      <button onClick={() => setIsEditingNotes(true)} className="text-gray-400 hover:text-indigo-600 p-1.5 rounded-lg hover:bg-indigo-50 transition-colors"><Edit3 size={16}/></button>
                    )}
                 </div>
                 {isEditingNotes ? (
                   <textarea 
                     className="w-full bg-yellow-50/50 border border-yellow-100 rounded-xl p-4 text-sm focus:ring-2 focus:ring-yellow-200 outline-none min-h-[150px] text-gray-700 leading-relaxed"
                     value={notes}
                     onChange={(e) => setNotes(e.target.value)}
                     placeholder="Escribe detalles importantes sobre la búsqueda..."
                   />
                 ) : (
                   <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm min-h-[100px]">
                      {notes ? (
                        <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{notes}</p>
                      ) : (
                        <p className="text-sm text-gray-400 italic">No hay observaciones registradas.</p>
                      )}
                   </div>
                 )}
              </div>
            </div>
          )}

          {/* TIMELINE TAB */}
          {activeTab === 'timeline' && (
            <div className="glass-card p-6 rounded-2xl animate-fade-in border border-white/60">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 uppercase tracking-wide opacity-70"><History size={16}/> Actividad Reciente</h3>
               </div>
               <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-indigo-100">
                 {lead.history && lead.history.length > 0 ? lead.history.map((evt) => (
                   <div key={evt.id} className="relative">
                     <div className="absolute -left-[23px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-indigo-400 shadow-sm z-10"></div>
                     <div className="flex flex-col">
                        <span className="text-xs font-bold text-indigo-400 mb-1">{evt.date}</span>
                        <h4 className="text-sm font-bold text-gray-800 capitalize mb-1">{evt.title}</h4>
                        <p className="text-sm text-gray-600 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">{evt.description}</p>
                        <span className="text-[10px] text-gray-400 mt-1 font-medium flex items-center gap-1"><User size={10}/> {evt.user_name}</span>
                     </div>
                   </div>
                 )) : (
                   <p className="text-sm text-gray-500">Sin historial registrado.</p>
                 )}
               </div>
            </div>
          )}
          
          {/* CHAT TAB */}
          {activeTab === 'chat' && (
             <div className="space-y-4 animate-fade-in h-full flex flex-col">
                <div className="flex-1 space-y-4 p-4 bg-white/50 rounded-2xl border border-gray-100 overflow-y-auto max-h-[500px]">
                    {lead.transcript ? lead.transcript.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-200' : 'bg-white border border-gray-200 text-gray-700 rounded-tl-none shadow-sm'}`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-2 font-medium ${msg.sender === 'user' ? 'text-indigo-200' : 'text-gray-400'}`}>{msg.timestamp}</p>
                            </div>
                        </div>
                    )) : <p className="text-center text-gray-400 py-10">No hay transcripción disponible.</p>}
                </div>
                <div className="relative">
                    <input type="text" placeholder="Escribir mensaje..." className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 shadow-sm"/>
                    <button className="absolute right-2 top-2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"><MessageCircle size={16}/></button>
                </div>
             </div>
          )}

          {/* AI TAB */}
          {activeTab === 'ai' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-6 rounded-3xl shadow-xl shadow-indigo-200 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>
                <div className="flex items-center gap-3 mb-4 relative z-10">
                  <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                     <BrainCircuit className="text-white" size={20} />
                  </div>
                  <h3 className="text-lg font-bold">InmoAgent Analysis</h3>
                </div>
                <p className="text-sm text-indigo-50 leading-relaxed mb-6 border-l-2 border-white/30 pl-4">
                  {lead.ai_summary || "Analizando comportamiento del lead..."}
                </p>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                  <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-2">Siguiente Paso Recomendado</p>
                  <p className="text-sm font-bold">{lead.ai_next_step || "Contactar para validar interés."}</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

const KanbanColumn: React.FC<{ stage: string; leads: Lead[]; onLeadClick: (l:Lead) => void }> = ({ stage, leads, onLeadClick }) => (
  <div className="min-w-[320px] w-80 flex flex-col bg-gray-50/50 rounded-3xl h-full max-h-[calc(100vh-200px)] border border-gray-100">
    <div className="p-4 flex justify-between items-center sticky top-0 bg-gray-50/95 backdrop-blur-sm z-10 rounded-t-3xl">
      <h3 className="font-bold text-gray-500 text-xs uppercase tracking-widest pl-2">{stage.replace('_', ' ')}</h3>
      <span className="bg-white shadow-sm border border-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-lg">{leads.length}</span>
    </div>
    <div className="p-3 overflow-y-auto flex-1 space-y-3 custom-scrollbar">
      {leads.map(lead => (
        <div 
          key={lead.id} 
          onClick={() => onLeadClick(lead)}
          className="bg-white p-4 rounded-2xl shadow-sm border border-transparent hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 cursor-pointer transition-all group relative animate-fade-in"
        >
          <div className="flex justify-between items-start mb-3">
            <h4 className="font-bold text-gray-800 text-sm group-hover:text-indigo-600 transition-colors">{lead.nombre}</h4>
            <LeadBadge temp={lead.temperatura} />
          </div>
          <p className="text-xs text-gray-500 mb-2 font-medium">
             {lead.tipo_operacion_preferida} • {lead.tipo_inmueble_preferido}
          </p>
          <div className="text-xs font-bold text-indigo-500 bg-indigo-50 w-fit px-2 py-1 rounded-md mb-3">
             USD {((lead.rango_presupuesto_min || 0)/1000).toFixed(0)}k - {((lead.rango_presupuesto_max || 0)/1000).toFixed(0)}k
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-50">
             <div className="flex gap-2">
               <button className="p-1.5 rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors" title="WhatsApp" onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/${lead.telefono}`, '_blank'); }}>
                 <MessageCircle size={14} />
               </button>
               <button className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors" title="Llamar" onClick={(e) => { e.stopPropagation(); }}>
                 <Phone size={14} />
               </button>
             </div>
             <span className="text-[10px] text-gray-300 font-medium">Hace 2d</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const LeadRow: React.FC<{ lead: Lead; onClick: () => void }> = ({ lead, onClick }) => (
  <tr 
    onClick={onClick}
    className="hover:bg-indigo-50/30 transition-colors cursor-pointer group border-b border-gray-50 last:border-0"
  >
    <td className="p-4">
      <div className="font-bold text-gray-800 text-sm group-hover:text-indigo-600 transition-colors">{lead.nombre}</div>
      <div className="text-xs text-gray-400">{lead.email}</div>
    </td>
    <td className="p-4">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded-md">{lead.telefono}</span>
        <button 
          onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/${lead.telefono.replace(/\D/g, '')}`, '_blank'); }}
          className="text-green-400 hover:text-green-600 transition-colors"
        >
          <MessageCircle size={14}/>
        </button>
      </div>
    </td>
    <td className="p-4">
      <span className="capitalize text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded-md uppercase tracking-wide">{lead.estado_lead.replace('_', ' ')}</span>
    </td>
    <td className="p-4">
      <LeadBadge temp={lead.temperatura} />
    </td>
    <td className="p-4 text-xs font-bold text-gray-600">
      {lead.asesor_nombre || 'Sin asignar'}
    </td>
    <td className="p-4 text-right">
       <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors ml-auto">
          <ArrowRight size={14} />
       </div>
    </td>
  </tr>
);

const Leads: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('kanban');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const stages: ClientStatus[] = ['frio', 'interesado', 'en_seguimiento', 'derivacion_humano', 'cerrado', 'rechazado'];

  return (
    <div className="relative h-[calc(100vh-140px)] flex flex-col max-w-[1600px] mx-auto animate-fade-in">
      
      {selectedLead && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity animate-fade-in" onClick={() => setSelectedLead(null)} />
      )}
      
      {selectedLead && (
        <LeadDetailPanel lead={selectedLead} onClose={() => setSelectedLead(null)} />
      )}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Leads</h1>
          <p className="text-gray-500 mt-1">Pipeline de conversión inteligente</p>
        </div>
        
        <div className="flex bg-gray-100/80 p-1.5 rounded-xl shadow-inner border border-white/50">
          <button 
            className={`p-2.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            onClick={() => setViewMode('list')}
          >
            <List size={18} />
          </button>
          <button 
            className={`p-2.5 rounded-lg transition-all ${viewMode === 'kanban' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            onClick={() => setViewMode('kanban')}
          >
            <LayoutGrid size={18} />
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="glass-card rounded-3xl overflow-hidden flex-1 overflow-y-auto border border-white/60">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 text-[10px] uppercase text-gray-400 font-bold tracking-wider sticky top-0 z-10 backdrop-blur-sm border-b border-gray-100">
              <tr>
                <th className="p-4">Lead</th>
                <th className="p-4">Contacto</th>
                <th className="p-4">Etapa</th>
                <th className="p-4">Temperatura</th>
                <th className="p-4">Asesor</th>
                <th className="p-4 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {MOCK_LEADS.map(lead => (
                <LeadRow key={lead.id} lead={lead} onClick={() => setSelectedLead(lead)} />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4 h-full items-start snap-x no-scrollbar">
          {stages.map(stage => (
            <KanbanColumn 
              key={stage} 
              stage={stage} 
              leads={MOCK_LEADS.filter(l => l.estado_lead === stage)} 
              onLeadClick={setSelectedLead}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Leads;
