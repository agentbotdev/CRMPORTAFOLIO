import React, { useState } from 'react';
import { MOCK_PROPERTIES } from '../constants';
import { Property } from '../types';
import { Filter, Plus, Home, MapPin, Search, X, Edit, Eye, Camera, Check, Clock, FileText, Image as ImageIcon, Send, ArrowRight, BedDouble, Bath, Car, Ruler } from 'lucide-react';

const PropertyCard: React.FC<{ property: Property; onEdit: (p: Property) => void; onView: (p: Property) => void }> = ({ property, onEdit, onView }) => {
  const statusColors: Record<string, string> = {
    publicada: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    pausada: 'bg-amber-100 text-amber-800 border-amber-200',
    reservada: 'bg-orange-100 text-orange-800 border-orange-200',
    vendida: 'bg-blue-100 text-blue-800 border-blue-200',
  };

  return (
    <div className="glass-card rounded-3xl overflow-hidden hover:-translate-y-1 transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 border border-white/60">
      <div className="h-56 w-full bg-gray-200 relative overflow-hidden cursor-pointer" onClick={() => onView(property)}>
        <img 
          src={property.imagen_principal} 
          alt={property.titulo} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-80"></div>
        
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide shadow-sm backdrop-blur-md border ${statusColors[property.estado_publicacion] || 'bg-white'}`}>
            {property.estado_publicacion}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 text-white p-2">
             <div className="bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold uppercase w-fit mb-1 border border-white/30">
                {property.tipo_operacion}
             </div>
             <p className="text-xl font-bold">{property.moneda} {property.precio.toLocaleString()}</p>
        </div>
      </div>
      
      <div className="p-5">
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors" title={property.titulo}>
            {property.titulo}
          </h3>
          <div className="flex items-center text-gray-500 text-sm mt-1">
             <MapPin size={14} className="mr-1 text-indigo-400" />
             <span className="truncate">{property.direccion}, {property.barrio}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-medium text-gray-500 border-t border-gray-100 pt-3 mb-4">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><Home size={12}/> {property.ambientes} Amb</span>
            {property.superficie_total && <span>{property.superficie_total} m²</span>}
          </div>
          <div className="text-indigo-500 font-bold bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
             {property.leads_interesados_count || 0} leads
          </div>
        </div>
        
        <div className="flex gap-2">
           <button 
             onClick={() => onEdit(property)}
             className="flex-1 bg-white border border-gray-200 text-gray-600 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-50 hover:border-indigo-200 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2"
           >
             <Edit size={14} /> Editar
           </button>
           <button 
             onClick={() => onView(property)}
             className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white py-2.5 rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
           >
             <Eye size={14} /> Ver
           </button>
        </div>
      </div>
    </div>
  );
};

// ... AcquisitionCard (same as before) ...
const AcquisitionCard: React.FC<{ property: Property; onEdit: (p:Property) => void }> = ({ property, onEdit }) => {
    // 0: Valoracion, 33: Doc, 66: Fotos, 100: Publicada
    const progress = property.acquisition_progress || 10;
    
    return (
        <div className="glass-card rounded-3xl p-5 flex flex-col md:flex-row gap-6 items-center shadow-sm hover:shadow-md transition-all border border-white/60">
             <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden relative flex-shrink-0">
                 <img src={property.imagen_principal} className="w-full h-full object-cover" alt="" />
                 <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">
                     {property.acquisition_stage}
                 </div>
             </div>
             
             <div className="flex-1 w-full">
                 <div className="flex justify-between items-start mb-2">
                     <div>
                        <h3 className="text-lg font-bold text-gray-800">{property.titulo}</h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1"><MapPin size={14}/> {property.direccion}</p>
                     </div>
                     <button onClick={() => onEdit(property)} className="text-gray-400 hover:text-indigo-600"><Edit size={18}/></button>
                 </div>
                 
                 {/* Timeline / Progress */}
                 <div className="mt-4">
                     <div className="flex justify-between text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">
                         <span className={progress >= 10 ? 'text-indigo-600' : ''}>Valoración</span>
                         <span className={progress >= 40 ? 'text-indigo-600' : ''}>Documentación</span>
                         <span className={progress >= 70 ? 'text-indigo-600' : ''}>Fotos/Video</span>
                         <span className={progress >= 95 ? 'text-indigo-600' : ''}>Publicación</span>
                     </div>
                     <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                         <div 
                            className="h-full bg-indigo-600 transition-all duration-1000 rounded-full" 
                            style={{ width: `${progress}%` }}
                         ></div>
                     </div>
                     <div className="mt-3 flex justify-end">
                         <button className="text-xs font-bold text-white bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                             Avanzar Etapa
                         </button>
                     </div>
                 </div>
             </div>
        </div>
    )
}

// Detailed Edit Modal with Sections
const PropertyFormModal: React.FC<{ isOpen: boolean; onClose: () => void; property?: Property | null }> = ({ isOpen, onClose, property }) => {
    const [activeSection, setActiveSection] = useState('general');
    
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
        <div className="glass-modal w-full max-w-4xl rounded-3xl shadow-2xl relative animate-fade-in max-h-[90vh] overflow-hidden flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white/80 backdrop-blur-xl z-10">
            <div>
                 <h2 className="text-xl font-bold text-gray-800">{property ? 'Editar Propiedad' : 'Nueva Propiedad'}</h2>
                 <p className="text-sm text-gray-500">Completa la ficha técnica.</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X size={20}/></button>
          </div>

          <div className="flex flex-1 overflow-hidden">
              {/* Sidebar Navigation */}
              <div className="w-64 bg-gray-50/50 border-r border-gray-100 p-4 space-y-1">
                  {['General', 'Ubicación', 'Superficies', 'Características', 'Multimedia'].map((sec) => (
                      <button 
                        key={sec}
                        onClick={() => setActiveSection(sec.toLowerCase())}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeSection === sec.toLowerCase() ? 'bg-white text-indigo-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:bg-gray-100'}`}
                      >
                          {sec}
                      </button>
                  ))}
              </div>

              {/* Form Content */}
              <div className="flex-1 p-8 overflow-y-auto bg-white/40">
                  {activeSection === 'general' && (
                      <div className="space-y-6 animate-fade-in">
                          <div className="grid grid-cols-2 gap-6">
                              <div className="col-span-2">
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Título Publicación</label>
                                  <input type="text" defaultValue={property?.titulo} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tipo Operación</label>
                                  <select className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none">
                                      <option>Venta</option>
                                      <option>Alquiler</option>
                                  </select>
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tipo Inmueble</label>
                                  <select className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none">
                                      <option>Departamento</option>
                                      <option>Casa</option>
                                      <option>PH</option>
                                      <option>Local</option>
                                  </select>
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Precio</label>
                                  <div className="relative">
                                    <span className="absolute left-4 top-3 text-gray-500 font-bold">$</span>
                                    <input type="number" defaultValue={property?.precio} className="w-full pl-8 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                                  </div>
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Moneda</label>
                                  <select className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none">
                                      <option>USD</option>
                                      <option>ARS</option>
                                  </select>
                              </div>
                              <div className="col-span-2">
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Descripción</label>
                                  <textarea defaultValue={property?.descripcion} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 min-h-[120px]" />
                              </div>
                          </div>
                      </div>
                  )}

                  {activeSection === 'ubicación' && (
                      <div className="space-y-6 animate-fade-in">
                          <div className="grid grid-cols-2 gap-6">
                              <div className="col-span-2">
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Dirección Completa</label>
                                  <input type="text" defaultValue={property?.direccion} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Barrio</label>
                                  <input type="text" defaultValue={property?.barrio} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Ciudad</label>
                                  <input type="text" defaultValue={property?.ciudad} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                              </div>
                              <div className="col-span-2 h-48 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 font-bold">
                                  <MapPin className="mr-2"/> Mapa Interactivo Placeholder
                              </div>
                          </div>
                      </div>
                  )}

                  {activeSection === 'superficies' && (
                      <div className="space-y-6 animate-fade-in">
                          <div className="grid grid-cols-2 gap-6">
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Sup. Total (m2)</label>
                                  <input type="number" defaultValue={property?.superficie_total} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Sup. Cubierta (m2)</label>
                                  <input type="number" defaultValue={property?.superficie_cubierta} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                              </div>
                               <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Sup. Semi-Cubierta</label>
                                  <input type="number" defaultValue={property?.superficie_semicubierta} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                              </div>
                               <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Sup. Descubierta</label>
                                  <input type="number" defaultValue={property?.superficie_descubierta} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                              </div>
                          </div>
                      </div>
                  )}

                  {activeSection === 'características' && (
                      <div className="space-y-6 animate-fade-in">
                          <div className="grid grid-cols-3 gap-6">
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Ambientes</label>
                                  <input type="number" defaultValue={property?.ambientes} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm" />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Dormitorios</label>
                                  <input type="number" defaultValue={property?.dormitorios} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm" />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Baños</label>
                                  <input type="number" defaultValue={property?.banos} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm" />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Cocheras</label>
                                  <input type="number" defaultValue={property?.cocheras} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm" />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Antigüedad</label>
                                  <input type="number" defaultValue={property?.antiguedad} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm" />
                              </div>
                          </div>
                          
                          <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Amenities</label>
                              <div className="flex flex-wrap gap-2">
                                  {['Piscina', 'SUM', 'Gimnasio', 'Seguridad', 'Parrilla', 'Laundry'].map(am => (
                                      <button key={am} className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors">
                                          {am}
                                      </button>
                                  ))}
                              </div>
                          </div>
                      </div>
                  )}

                  {activeSection === 'multimedia' && (
                      <div className="space-y-6 animate-fade-in text-center py-10">
                           <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
                                <Camera size={40} className="text-gray-400 mb-4"/>
                                <p className="font-bold text-gray-600">Arrastra fotos aquí o haz clic para subir</p>
                                <p className="text-sm text-gray-400 mt-2">JPG, PNG hasta 10MB</p>
                           </div>
                           <div className="grid grid-cols-4 gap-4 mt-4">
                               {/* Thumbnails placeholder */}
                               <div className="aspect-square bg-gray-200 rounded-xl overflow-hidden relative group">
                                   <img src={property?.imagen_principal} className="w-full h-full object-cover" alt=""/>
                                   <button className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><X size={12}/></button>
                               </div>
                           </div>
                      </div>
                  )}
              </div>
          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-end gap-3 z-10">
              <button onClick={onClose} className="px-6 py-2 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-200">Cancelar</button>
              <button onClick={() => { alert('Guardado'); onClose(); }} className="px-6 py-2 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200">Guardar Cambios</button>
          </div>
        </div>
      </div>
    );
};

// Rich Detail View Modal ("Ficha Completa")
const PropertyViewModal: React.FC<{ isOpen: boolean; onClose: () => void; property: Property | null }> = ({ isOpen, onClose, property }) => {
    if (!isOpen || !property) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-md" onClick={onClose}></div>
            <div className="glass-modal w-full max-w-5xl rounded-3xl shadow-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto overflow-x-hidden flex flex-col bg-white">
                
                {/* Hero Image Section */}
                <div className="h-80 w-full relative">
                    <img src={property.imagen_principal} className="w-full h-full object-cover" alt="" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <button onClick={onClose} className="absolute top-6 right-6 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors"><X size={24}/></button>
                    
                    <div className="absolute bottom-6 left-6 text-white">
                         <div className="flex gap-2 mb-2">
                             <span className="bg-indigo-600 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide">{property.tipo_operacion}</span>
                             <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border border-white/30">{property.tipo_inmueble}</span>
                         </div>
                         <h1 className="text-3xl font-bold mb-1">{property.titulo}</h1>
                         <p className="text-gray-200 flex items-center gap-1"><MapPin size={16}/> {property.direccion}, {property.barrio}</p>
                    </div>

                    <div className="absolute bottom-6 right-6 bg-white text-gray-900 px-6 py-3 rounded-2xl shadow-xl">
                        <p className="text-xs text-gray-500 font-bold uppercase">Precio</p>
                        <p className="text-2xl font-bold text-indigo-600">{property.moneda} {property.precio.toLocaleString()}</p>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row">
                    {/* Main Info */}
                    <div className="flex-1 p-8 space-y-8">
                        {/* Summary Stats */}
                        <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                             <div className="text-center">
                                 <BedDouble className="mx-auto text-gray-400 mb-1" size={24}/>
                                 <p className="font-bold text-gray-800">{property.dormitorios} Dorms</p>
                             </div>
                             <div className="text-center border-l border-gray-200">
                                 <Bath className="mx-auto text-gray-400 mb-1" size={24}/>
                                 <p className="font-bold text-gray-800">{property.banos} Baños</p>
                             </div>
                             <div className="text-center border-l border-gray-200">
                                 <Car className="mx-auto text-gray-400 mb-1" size={24}/>
                                 <p className="font-bold text-gray-800">{property.cocheras} Cocheras</p>
                             </div>
                             <div className="text-center border-l border-gray-200">
                                 <Ruler className="mx-auto text-gray-400 mb-1" size={24}/>
                                 <p className="font-bold text-gray-800">{property.superficie_total} m²</p>
                             </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2">Descripción</h3>
                            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{property.descripcion}</p>
                        </div>

                        {/* Details Grid */}
                        <div>
                             <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Características</h3>
                             <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                 <div className="flex justify-between border-b border-gray-50 pb-2">
                                     <span className="text-gray-500">Antigüedad</span>
                                     <span className="font-bold text-gray-800">{property.antiguedad} años</span>
                                 </div>
                                 <div className="flex justify-between border-b border-gray-50 pb-2">
                                     <span className="text-gray-500">Expensas</span>
                                     <span className="font-bold text-gray-800">$ {property.gastos_mensuales?.toLocaleString()}</span>
                                 </div>
                                 <div className="flex justify-between border-b border-gray-50 pb-2">
                                     <span className="text-gray-500">Orientación</span>
                                     <span className="font-bold text-gray-800">{property.orientacion}</span>
                                 </div>
                                 <div className="flex justify-between border-b border-gray-50 pb-2">
                                     <span className="text-gray-500">Disposición</span>
                                     <span className="font-bold text-gray-800 capitalize">{property.disposicion}</span>
                                 </div>
                             </div>
                        </div>

                        {/* Amenities */}
                        <div>
                             <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Amenities & Servicios</h3>
                             <div className="flex flex-wrap gap-3">
                                 {property.amenities?.map(a => (
                                     <span key={a} className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2">
                                         <Check size={14}/> {a}
                                     </span>
                                 ))}
                             </div>
                        </div>
                    </div>

                    {/* Sidebar Stats */}
                    <div className="w-full lg:w-80 bg-gray-50 p-8 border-l border-gray-100 space-y-6">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                             <p className="text-xs font-bold text-gray-400 uppercase mb-2">Estado</p>
                             <div className="flex items-center gap-2">
                                 <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                                 <span className="font-bold text-gray-800 capitalize">{property.estado_publicacion}</span>
                             </div>
                        </div>

                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                             <p className="text-xs font-bold text-gray-400 uppercase mb-2">Interesados</p>
                             <div className="flex items-end gap-2">
                                 <span className="text-3xl font-bold text-indigo-600">{property.leads_interesados_count}</span>
                                 <span className="text-sm text-gray-500 mb-1">Leads activos</span>
                             </div>
                        </div>

                        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2">
                            <Send size={18}/> Compartir Ficha
                        </button>
                         <button className="w-full bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                            <FileText size={18}/> Descargar PDF
                        </button>

                        <div className="mt-8">
                             <h4 className="font-bold text-gray-800 mb-2">Ubicación</h4>
                             <div className="h-40 bg-gray-200 rounded-xl overflow-hidden relative">
                                 {/* Map Placeholder */}
                                 <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs font-bold bg-gray-300">
                                     MAP VIEW
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

const Properties: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'published' | 'acquisition'>('published');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProp, setEditingProp] = useState<Property | null>(null);
  const [viewingProp, setViewingProp] = useState<Property | null>(null);

  const publishedProps = MOCK_PROPERTIES.filter(p => !p.acquisition_stage);
  const acquisitionProps = MOCK_PROPERTIES.filter(p => !!p.acquisition_stage);

  const displayedProps = activeTab === 'published' ? publishedProps : acquisitionProps;
  
  const filteredProperties = displayedProps.filter(p => 
    p.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.barrio.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (p: Property) => { setEditingProp(p); setIsFormOpen(true); }
  const handleCreate = () => { setEditingProp(null); setIsFormOpen(true); }

  return (
    <div className="max-w-[1600px] mx-auto animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Propiedades</h1>
          <p className="text-gray-500 mt-1">Gestión integral del inventario inmobiliario.</p>
        </div>
        
        <button 
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-6 py-3 rounded-2xl font-bold hover:shadow-xl hover:shadow-indigo-200 transition-all active:scale-95 shadow-lg shadow-indigo-500/30"
          onClick={handleCreate}
        >
          <Plus size={20} />
          Nueva Propiedad
        </button>
      </div>

      {/* Tabs Switcher */}
      <div className="flex justify-center mb-8">
          <div className="bg-white/50 backdrop-blur-md border border-white/60 p-1 rounded-2xl flex shadow-sm">
              <button 
                  onClick={() => setActiveTab('published')}
                  className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'published' ? 'bg-white text-indigo-600 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
              >
                  <Home size={16}/> Publicadas
              </button>
              <button 
                  onClick={() => setActiveTab('acquisition')}
                  className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'acquisition' ? 'bg-white text-indigo-600 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
              >
                  <FileText size={16}/> En Captación
              </button>
          </div>
      </div>

      {/* Filters Bar */}
      <div className="glass-card p-2 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 items-center justify-between border border-white/60">
        <div className="flex items-center bg-white/50 rounded-xl px-4 py-3 w-full md:w-96 border border-transparent focus-within:border-indigo-100 focus-within:ring-4 focus-within:ring-indigo-50/50 transition-all">
          <Search size={18} className="text-gray-400 mr-2" />
          <input 
            type="text" 
            placeholder="Buscar por título, dirección, barrio..." 
            className="bg-transparent border-none focus:outline-none text-sm w-full text-gray-700 placeholder-gray-400 font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      {activeTab === 'published' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-slide-up">
            {filteredProperties.map(prop => (
              <PropertyCard key={prop.id} property={prop} onEdit={handleEdit} onView={setViewingProp} />
            ))}
          </div>
      ) : (
          <div className="space-y-4 animate-slide-up">
              {filteredProperties.map(prop => (
                  <AcquisitionCard key={prop.id} property={prop} onEdit={handleEdit} />
              ))}
              {filteredProperties.length === 0 && (
                   <div className="text-center py-20 bg-white/40 rounded-3xl border border-dashed border-gray-300">
                        <p className="text-gray-500 font-bold">No hay propiedades en proceso de captación.</p>
                   </div>
              )}
          </div>
      )}

      <PropertyFormModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} property={editingProp} />
      <PropertyViewModal isOpen={!!viewingProp} onClose={() => setViewingProp(null)} property={viewingProp} />
    </div>
  );
};

export default Properties;