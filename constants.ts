
import { Property, Lead, Client, Visit, DashboardStats, ChatMessage, LeadHistory, ClientStatus, SalesStage } from './types';

// --- DATA GENERATORS ---

const NAMES = ['Juan', 'Maria', 'Carlos', 'Ana', 'Luis', 'Sofia', 'Miguel', 'Lucia', 'Pedro', 'Elena', 'Roberto', 'Patricia', 'Fernando', 'Carmen', 'Diego', 'Isabel', 'Jorge', 'Teresa', 'Ricardo', 'Beatriz'];
const SURNAMES = ['Garcia', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Perez', 'Sanchez', 'Ramirez', 'Torres', 'Flores', 'Rivera', 'Gomez', 'Diaz', 'Cruz'];

const CLIENT_STATUSES: ClientStatus[] = ['frio', 'interesado', 'en_seguimiento', 'cerrado', 'derivacion_humano', 'rechazado'];
const SALES_STAGES: SalesStage[] = ['inicio', 'indagacion', 'bajada_producto', 'pre_cierre', 'cierre', 'derivacion_humano', 'visita_agendada'];

// --- PROPERTIES (20 HIGH QUALITY) ---
export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'p1',
    titulo: 'Moderna Casa en Nordelta',
    descripcion: 'Espectacular casa al lago central, 4 dormitorios en suite, piscina infinita. Diseño minimalista con acabados de hormigón a la vista y madera.',
    direccion: 'Av. Del Golf 230',
    barrio: 'Nordelta',
    ciudad: 'Tigre',
    provincia: 'Buenos Aires',
    precio: 850000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'casa',
    estado_publicacion: 'publicada',
    ambientes: 6,
    dormitorios: 4,
    banos: 5,
    cocheras: 3,
    superficie_total: 450,
    superficie_cubierta: 380,
    imagen_principal: 'https://images.unsplash.com/photo-1600596542815-60c37c6525fa?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 14,
    created_at: '2023-10-01',
    updated_at: '2023-10-01',
  },
  {
    id: 'p2',
    titulo: 'Piso Exclusivo Recoleta',
    descripcion: 'Piso de categoría sobre Av. Alvear. Palier privado, vista a parques. Pisos de roble de Eslavonia y molduras originales.',
    direccion: 'Av. Alvear 1800',
    barrio: 'Recoleta',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 1200000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'departamento',
    estado_publicacion: 'publicada',
    ambientes: 5,
    dormitorios: 3,
    banos: 3,
    cocheras: 2,
    superficie_total: 280,
    superficie_cubierta: 260,
    imagen_principal: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 8,
    created_at: '2023-10-02',
    updated_at: '2023-10-02',
  },
  {
    id: 'p3',
    titulo: 'Loft Industrial Palermo Soho',
    descripcion: 'Ex fábrica reciclada. Doble altura, grandes ventanales de hierro repartido. Ideal estudio profesional o vivienda.',
    direccion: 'Niceto Vega 5500',
    barrio: 'Palermo',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 250000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'ph',
    estado_publicacion: 'reservada',
    ambientes: 2,
    dormitorios: 1,
    banos: 2,
    cocheras: 1,
    superficie_total: 90,
    superficie_cubierta: 90,
    imagen_principal: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 22,
    created_at: '2023-10-03',
    updated_at: '2023-10-03',
  },
  {
    id: 'p4',
    titulo: 'Oficina Corporativa Catalinas',
    descripcion: 'Planta libre con vista al río. Edificio AAA con certificación LEED. Seguridad 24hs y control de accesos.',
    direccion: 'Av. Alem 855',
    barrio: 'Retiro',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 4500,
    moneda: 'USD',
    tipo_operacion: 'alquiler',
    tipo_inmueble: 'oficina',
    estado_publicacion: 'publicada',
    ambientes: 1,
    banos: 4,
    cocheras: 5,
    superficie_total: 300,
    superficie_cubierta: 300,
    imagen_principal: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 5,
    created_at: '2023-10-04',
    updated_at: '2023-10-04',
  },
  {
    id: 'p5',
    titulo: 'Casa Estilo Francés Belgrano R',
    descripcion: 'Jardín perimetral, piscina climatizada, quincho. Detalles de categoría, mármol travertino y aberturas de PVC.',
    direccion: 'Melián 2100',
    barrio: 'Belgrano',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 950000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'casa',
    estado_publicacion: 'publicada',
    ambientes: 8,
    dormitorios: 5,
    banos: 6,
    cocheras: 3,
    superficie_total: 600,
    superficie_cubierta: 450,
    imagen_principal: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 3,
    created_at: '2023-10-05',
    updated_at: '2023-10-05',
  },
  {
    id: 'p6',
    titulo: 'Monoambiente Puerto Madero',
    descripcion: 'Ideal inversión o renta temporaria. Amenities de lujo en edificio Faena. Vista al dique.',
    direccion: 'Juana Manso 1500',
    barrio: 'Puerto Madero',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 180000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'departamento',
    estado_publicacion: 'publicada',
    ambientes: 1,
    dormitorios: 0,
    banos: 1,
    cocheras: 0,
    superficie_total: 45,
    superficie_cubierta: 40,
    imagen_principal: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 45,
    created_at: '2023-10-06',
    updated_at: '2023-10-06',
  },
  {
    id: 'p7',
    titulo: 'Local Comercial Alto Palermo',
    descripcion: 'A metros del shopping. Apto todo destino. Vidriera de 5 metros. Alto tránsito peatonal.',
    direccion: 'Av. Coronel Díaz 2000',
    barrio: 'Palermo',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 2500,
    moneda: 'USD',
    tipo_operacion: 'alquiler',
    tipo_inmueble: 'local',
    estado_publicacion: 'publicada',
    ambientes: 1,
    banos: 1,
    superficie_total: 50,
    superficie_cubierta: 50,
    imagen_principal: 'https://images.unsplash.com/photo-1572196232747-d51381e4b6b6?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 12,
    created_at: '2023-10-07',
    updated_at: '2023-10-07',
  },
  {
    id: 'p8',
    titulo: 'Casa Quinta Pilar del Este',
    descripcion: 'Gran parque de 5000m2. Casa huéspedes. Cancha tenis. Arboleda añosa.',
    direccion: 'Ruta 25 Km 4',
    barrio: 'Pilar',
    ciudad: 'Pilar',
    provincia: 'Buenos Aires',
    precio: 350000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'casa',
    estado_publicacion: 'pausada',
    ambientes: 5,
    dormitorios: 3,
    banos: 2,
    cocheras: 5,
    superficie_total: 5000,
    superficie_cubierta: 200,
    imagen_principal: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 9,
    created_at: '2023-10-08',
    updated_at: '2023-10-08',
  },
  {
    id: 'p9',
    titulo: 'Semipiso Caballito Parque',
    descripcion: 'Frente al Parque Rivadavia. Balcón terraza corrido. Cocina comedor diario.',
    direccion: 'Rosario 400',
    barrio: 'Caballito',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 220000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'departamento',
    estado_publicacion: 'publicada',
    ambientes: 3,
    dormitorios: 2,
    banos: 2,
    cocheras: 1,
    superficie_total: 85,
    superficie_cubierta: 75,
    imagen_principal: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 18,
    created_at: '2023-10-09',
    updated_at: '2023-10-09',
  },
  {
    id: 'p10',
    titulo: 'Lote Barrio Cerrado San Lucas',
    descripcion: 'Lote interno, excelente orientación Norte. Listo para construir. Expensas bajas.',
    direccion: 'Lote 145',
    barrio: 'Canning',
    ciudad: 'Ezeiza',
    provincia: 'Buenos Aires',
    precio: 45000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'lote',
    estado_publicacion: 'publicada',
    superficie_total: 800,
    imagen_principal: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 25,
    created_at: '2023-10-10',
    updated_at: '2023-10-10',
  },
  {
    id: 'p11',
    titulo: 'PH Reciclado San Telmo',
    descripcion: 'Patio central con cerramiento. Techos de bovedilla. Pisos de pinotea plastificados.',
    direccion: 'Defensa 1200',
    barrio: 'San Telmo',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 165000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'ph',
    estado_publicacion: 'publicada',
    ambientes: 4,
    dormitorios: 2,
    banos: 1,
    superficie_total: 120,
    superficie_cubierta: 90,
    imagen_principal: 'https://images.unsplash.com/photo-1513584685908-95c9e2d01977?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 7,
    created_at: '2023-10-11',
    updated_at: '2023-10-11',
  },
  {
    id: 'p12',
    titulo: 'Penthouse Libertador View',
    descripcion: 'Triplex con piscina propia y quincho en piso 40. Vistas 360 al río y ciudad.',
    direccion: 'Av. Libertador 3400',
    barrio: 'Palermo',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 2500000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'departamento',
    estado_publicacion: 'publicada',
    ambientes: 7,
    dormitorios: 4,
    banos: 5,
    cocheras: 4,
    superficie_total: 550,
    superficie_cubierta: 400,
    imagen_principal: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 2,
    created_at: '2023-10-12',
    updated_at: '2023-10-12',
  },
  {
    id: 'p13',
    titulo: 'Galpón Logístico Zona Sur',
    descripcion: 'Piso hormigón H30. Altura 10m. Entrada camiones con dock de carga.',
    direccion: 'Av. Calchaquí 500',
    barrio: 'Quilmes',
    ciudad: 'Quilmes',
    provincia: 'Buenos Aires',
    precio: 5000,
    moneda: 'USD',
    tipo_operacion: 'alquiler',
    tipo_inmueble: 'otro',
    estado_publicacion: 'publicada',
    superficie_total: 1000,
    superficie_cubierta: 1000,
    imagen_principal: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 8,
    created_at: '2023-10-13',
    updated_at: '2023-10-13',
  },
  {
    id: 'p14',
    titulo: 'Departamento 2 Ambientes Belgrano',
    descripcion: 'Apto profesional. Cerca subte D. Balcón al frente. Luminoso.',
    direccion: 'Cabildo 2200',
    barrio: 'Belgrano',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 600,
    moneda: 'USD',
    tipo_operacion: 'alquiler',
    tipo_inmueble: 'departamento',
    estado_publicacion: 'alquilada',
    ambientes: 2,
    dormitorios: 1,
    banos: 1,
    superficie_total: 50,
    superficie_cubierta: 45,
    imagen_principal: 'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 0,
    created_at: '2023-10-14',
    updated_at: '2023-10-14',
  },
  {
    id: 'p15',
    titulo: 'Casa Moderna City Bell',
    descripcion: 'Diseño de autor. Entorno arbolado. Vidrio, madera y hormigón.',
    direccion: 'Calle 473 bis',
    barrio: 'City Bell',
    ciudad: 'La Plata',
    provincia: 'Buenos Aires',
    precio: 420000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'casa',
    estado_publicacion: 'publicada',
    ambientes: 5,
    dormitorios: 3,
    banos: 3,
    cocheras: 2,
    superficie_total: 300,
    superficie_cubierta: 220,
    imagen_principal: 'https://images.unsplash.com/photo-1598228723793-52759bba239c?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    leads_interesados_count: 6,
    created_at: '2023-10-15',
    updated_at: '2023-10-15',
  },
  // Adding Acquisition Properties with visual placeholders
  {
    id: 'acq-1',
    titulo: 'En Proceso: Duplex Nuñez',
    descripcion: 'Esperando planos municipales. Se venderá en pozo.',
    direccion: 'Manuela Pedraza 1800',
    barrio: 'Nuñez',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 280000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'ph',
    estado_publicacion: 'borrador',
    acquisition_stage: 'documentacion',
    acquisition_progress: 30,
    imagen_principal: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    created_at: '2023-10-20',
    updated_at: '2023-10-20',
  },
  {
    id: 'acq-2',
    titulo: 'En Proceso: Local Palermo Soho',
    descripcion: 'Producción de fotos pendiente. Excelente ubicación gastronómica.',
    direccion: 'Malabia 1500',
    barrio: 'Palermo',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    precio: 350000,
    moneda: 'USD',
    tipo_operacion: 'venta',
    tipo_inmueble: 'local',
    estado_publicacion: 'borrador',
    acquisition_stage: 'fotos',
    acquisition_progress: 60,
    imagen_principal: 'https://images.unsplash.com/photo-1525909002-1b05e0c869d8?q=80&w=1000&auto=format&fit=crop',
    origen: 'propia',
    created_at: '2023-10-21',
    updated_at: '2023-10-21',
  },
];

const generateLeads = (count: number): Lead[] => {
  return Array.from({ length: count }, (_, i) => {
    const name = `${NAMES[Math.floor(Math.random() * NAMES.length)]} ${SURNAMES[Math.floor(Math.random() * SURNAMES.length)]}`;
    const status = CLIENT_STATUSES[Math.floor(Math.random() * CLIENT_STATUSES.length)];
    const stage = SALES_STAGES[Math.floor(Math.random() * SALES_STAGES.length)];
    const temp = ['frio', 'tibio', 'caliente'][Math.floor(Math.random() * 3)] as 'frio' | 'tibio' | 'caliente';
    
    // Assign 1 consulted property and 1-3 offered properties
    const propConsulted = MOCK_PROPERTIES[Math.floor(Math.random() * MOCK_PROPERTIES.length)];
    const propsOffered = [
        MOCK_PROPERTIES[Math.floor(Math.random() * MOCK_PROPERTIES.length)].id,
        Math.random() > 0.5 ? MOCK_PROPERTIES[Math.floor(Math.random() * MOCK_PROPERTIES.length)].id : null
    ].filter(Boolean) as string[];

    return {
      id: `lead-${i + 1}`,
      nombre: name,
      telefono: `+54 9 11 ${Math.floor(Math.random() * 8999 + 1000)}-${Math.floor(Math.random() * 8999 + 1000)}`,
      email: `${name.toLowerCase().replace(' ', '.')}@email.com`,
      tipo_operacion_preferida: Math.random() > 0.5 ? 'venta' : 'alquiler',
      rango_presupuesto_min: Math.floor(Math.random() * 50000) + 50000,
      rango_presupuesto_max: Math.floor(Math.random() * 200000) + 100000,
      zonas_preferidas: ['Palermo', 'Recoleta', 'Belgrano', 'Nuñez', 'Puerto Madero'].slice(0, Math.floor(Math.random() * 3) + 1),
      tipo_inmueble_preferido: ['departamento', 'casa', 'ph'][Math.floor(Math.random() * 3)] as any,
      estado_lead: status,
      etapa_venta: stage,
      temperatura: temp,
      score_interes: Math.floor(Math.random() * 10) + 1,
      fuente: 'portales',
      property_interes_ids: [propConsulted.id],
      properties_offered_ids: propsOffered,
      created_at: new Date(2023, 9, Math.floor(Math.random() * 30) + 1).toISOString(),
      updated_at: new Date().toISOString(),
      tags: Math.random() > 0.7 ? ['Inversor', 'Efectivo'] : [],
      ai_summary: `Cliente generado automáticamente. Muestra interés en propiedades de ${Math.floor(Math.random() * 3) + 2} ambientes.`,
      notas: 'Nota generada automáticamente para pruebas de volumen.',
      history: [
          { id: 'h1', date: '2023-10-25', title: 'Lead Creado', description: 'Ingreso por portal ZonaProp', type: 'stage_change', user_name: 'System' },
          { id: 'h2', date: '2023-10-26', title: 'Contacto WhatsApp', description: 'Se envió ficha de propiedad solicitada.', type: 'communication', user_name: 'AgentBot' },
      ],
      transcript: [
          { id: 'm1', sender: 'user', text: 'Hola, vi la propiedad en Alvear, sigue disponible?', timestamp: '10:00 AM' },
          { id: 'm2', sender: 'agent', text: 'Hola! Sí, sigue disponible. Te gustaría coordinar una visita?', timestamp: '10:05 AM' },
          { id: 'm3', sender: 'user', text: 'Sí, por favor. Mañana a las 15hs?', timestamp: '10:10 AM' },
      ]
    };
  });
};

const generateVisits = (count: number, leads: Lead[], props: Property[]): Visit[] => {
  const visits: Visit[] = [];
  const now = new Date();
  
  for (let i = 0; i < count; i++) {
    const dayOffset = Math.floor(Math.random() * 60) - 15;
    const date = new Date();
    date.setDate(now.getDate() + dayOffset);
    
    const lead = leads[Math.floor(Math.random() * leads.length)];
    const prop = props[Math.floor(Math.random() * props.length)];
    const hour = `${Math.floor(Math.random() * 9) + 9}:00`;

    visits.push({
      id: `visit-${i}`,
      lead_id: lead.id,
      lead_nombre: lead.nombre,
      property_id: prop.id,
      property_titulo: prop.titulo,
      vendedor_id: 'agent-1',
      fecha: date.toISOString().split('T')[0],
      hora: hour,
      estado: dayOffset < 0 ? 'realizada' : (dayOffset < 2 ? 'confirmada' : 'agendada'),
      pipeline_stage: dayOffset < 0 ? 'finalizada' : 'pendiente',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
  }
  return visits;
}

export const MOCK_LEADS = generateLeads(100);
export const MOCK_CLIENTS = MOCK_LEADS.map(l => ({ 
  ...l, 
  tipo_cliente: Math.random() > 0.5 ? 'comprador' : 'inquilino',
  estado_comercial: Math.random() > 0.8 ? 'vip' : 'activo'
} as Client));
export const MOCK_VISITS = generateVisits(50, MOCK_LEADS, MOCK_PROPERTIES);

export const MOCK_STATS: DashboardStats = {
  totalLeads: 100,
  qualifiedLeads: 45,
  visitsScheduled: 50,
  dealsClosed: 12,
  negotiationAmount: 2500000,
};

// --- CHART DATASETS (5 per tab) ---

// 1. OVERVIEW
export const CHART_DATA_MONTHLY_PERFORMANCE = [{name:'Ene',Ventas:4000,Alquileres:2400},{name:'Feb',Ventas:3000,Alquileres:1398},{name:'Mar',Ventas:2000,Alquileres:9800},{name:'Abr',Ventas:2780,Alquileres:3908},{name:'May',Ventas:1890,Alquileres:4800},{name:'Jun',Ventas:2390,Alquileres:3800}];
export const CHART_DATA_CONVERSION_FUNNEL = [{name:'Captación',value:100,fill:'#60A5FA'},{name:'Conversión',value:60,fill:'#818CF8'},{name:'Negociación',value:30,fill:'#A78BFA'},{name:'Cierre',value:15,fill:'#C084FC'}];
export const CHART_DATA_REVENUE_SOURCE = [{name:'Venta Directa',value:60,fill:'#34D399'},{name:'Referidos',value:25,fill:'#FBBF24'},{name:'Alianzas',value:15,fill:'#F87171'}];
export const CHART_DATA_ACTIVITY_HEATMAP = [{day:'Lun',val:80},{day:'Mar',val:95},{day:'Mie',val:85},{day:'Jue',val:90},{day:'Vie',val:70},{day:'Sab',val:40},{day:'Dom',val:10}];
export const CHART_DATA_GOAL_COMPLETION = [{goal:'Captaciones',current:80,target:100},{goal:'Ventas',current:45,target:50},{goal:'Visitas',current:120,target:100}];

// 2. SALES
export const CHART_DATA_PRICE_EVOLUTION = [{month:'Ene',avgPrice:180000},{month:'Feb',avgPrice:182000},{month:'Mar',avgPrice:179000},{month:'Abr',avgPrice:185000},{month:'May',avgPrice:190000}];
export const CHART_DATA_TIME_TO_CLOSE = [{type:'Casa',days:120},{type:'Depto',days:45},{type:'Local',days:90}];
export const CHART_DATA_NEGOTIATION_MARGIN = [{range:'0-2%',count:10},{range:'2-5%',count:25},{range:'5-10%',count:15},{range:'10%+',count:5}];
export const CHART_DATA_SALES_BY_AGENT = [{agent:'Ana',sales:12},{agent:'Carlos',sales:9},{agent:'Maria',sales:15},{agent:'Pedro',sales:7}];
export const CHART_DATA_SALES_BY_ZONE = [{zone:'Norte',value:45},{zone:'Sur',value:20},{zone:'Oeste',value:15},{zone:'CABA',value:20}];

// 3. RENTALS
export const CHART_DATA_RENTAL_YIELD = [{zone:'Norte',yield:4.5},{zone:'Sur',yield:3.2},{zone:'Centro',yield:5.1},{zone:'Oeste',yield:3.8}];
export const CHART_DATA_OCCUPANCY_RATE = [{month:'Ene',rate:95},{month:'Feb',rate:94},{month:'Mar',rate:98},{month:'Abr',rate:96},{month:'May',rate:97}];
export const CHART_DATA_CONTRACT_EXPIRATIONS = [{month:'Jun',count:5},{month:'Jul',count:12},{month:'Ago',count:8},{month:'Sep',count:15}];
export const CHART_DATA_RENTAL_PRICES = [{type:'1 Amb',price:300},{type:'2 Amb',price:500},{type:'3 Amb',price:800},{type:'Casa',price:1500}];
export const CHART_DATA_PAYMENT_STATUS = [{status:'Al día',value:85,fill:'#34D399'},{status:'Demora leve',value:10,fill:'#FBBF24'},{status:'Mora',value:5,fill:'#F87171'}];

// 4. LEADS
export const CHART_DATA_LEAD_SOURCES = [{name:'ZonaProp',value:400},{name:'MercadoLibre',value:300},{name:'Instagram',value:200},{name:'Google Ads',value:150},{name:'Tiktok',value:80}];
export const CHART_DATA_RESPONSE_TIME = [{agent:'Carlos',minutes:15},{agent:'Maria',minutes:8},{agent:'Juan',minutes:25},{agent:'Ana',minutes:12}];
export const CHART_DATA_LEAD_LOST_REASONS = [{reason:'Precio',count:45},{reason:'Ubicación',count:30},{reason:'Stock',count:20},{reason:'Competencia',count:15},{reason:'Otro',count:10}];
export const CHART_DATA_LEAD_QUALITY = [{grade:'A',count:120},{grade:'B',count:200},{grade:'C',count:300},{grade:'D',count:100}];
export const CHART_DATA_CONVERSION_BY_SOURCE = [{source:'Web',rate:2.5},{source:'Referido',rate:15.0},{source:'Portal',rate:1.8},{source:'Redes',rate:0.9}];

// 5. PROPERTIES
export const CHART_DATA_STOCK_AGING = [{range:'0-30',count:50},{range:'30-90',count:30},{range:'90-180',count:15},{range:'180+',count:5}];
export const CHART_DATA_PRICE_M2 = [{barrio:'Palermo',price:3200},{barrio:'Recoleta',price:3000},{barrio:'Belgrano',price:2800},{barrio:'Nuñez',price:2900},{barrio:'Caballito',price:2200}];
export const CHART_DATA_TYPE_DISTRIBUTION = [{type:'Depto',count:150},{type:'Casa',count:80},{type:'PH',count:40},{type:'Lote',count:20},{type:'Comercial',count:10}];
export const CHART_DATA_FEATURE_DEMAND = [{feature:'Piscina',score:90},{feature:'Seguridad',score:85},{feature:'Balcón',score:80},{feature:'Parrilla',score:75},{feature:'Cochera',score:95}];
export const CHART_DATA_PORTFOLIO_VALUE = [{range:'<100k',count:40},{range:'100k-200k',count:80},{range:'200k-500k',count:50},{range:'500k+',count:20}];
