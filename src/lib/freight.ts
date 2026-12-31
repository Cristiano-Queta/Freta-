export type FreightStatus='open'|'offered'|'accepted'|'pickup'|'in_transit'|'delivered'|'cancelled';
export type Freight={id:string;ownerId:string;clientName:string;origin:string;destination:string;cargo:string;weight:number;vehicle:string;date:string;price:number;status:FreightStatus;createdAt:number;driverId?:string;transporterId?:string;description?:string};
export type Vehicle={id:string;ownerId:string;plate:string;model:string;capacity:number;type:string;status:'available'|'busy'|'offline';driverName:string;driverPhone:string};
export const statusLabel:Record<FreightStatus,string>={open:'À procura de transporte',offered:'Proposta enviada',accepted:'Transporte confirmado',pickup:'A recolher carga',in_transit:'Em trânsito',delivered:'Entregue',cancelled:'Cancelado'};
export const sampleFreights:Freight[]=[
{id:'demo-1',ownerId:'demo',clientName:'Cliente demonstração',origin:'Viana, Luanda',destination:'Lobito, Benguela',cargo:'Materiais de construção',weight:18,vehicle:'Plataforma',date:'2027-01-02',price:385000,status:'open',createdAt:Date.now()},
{id:'demo-2',ownerId:'demo',clientName:'Comercial demonstração',origin:'Porto de Luanda',destination:'Huambo',cargo:'Contentor 20 pés',weight:24,vehicle:'Porta-contentores',date:'2027-01-03',price:620000,status:'open',createdAt:Date.now()-5000},
{id:'demo-3',ownerId:'demo',clientName:'Agro demonstração',origin:'Catete, Icolo e Bengo',destination:'Viana, Luanda',cargo:'Produtos agrícolas',weight:8,vehicle:'Caixa',date:'2027-01-02',price:145000,status:'in_transit',createdAt:Date.now()-10000}
];
