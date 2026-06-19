export type CarSourceStatus = 'contacted' | 'pending' | 'confirmed';

export type CarType = 'sedan' | 'suv' | 'mpv' | 'van' | 'minibus';

export interface CarSourceForm {
  storeName: string;
  scriptName: string;
  startTime: string;
  endTime: string;
  playerCount: number;
  pickupPoint: string;
  dropoffPoint: string;
  isRoundTrip: boolean;
  acceptedCarTypes: CarType[];
  budgetMin: number;
  budgetMax: number;
}

export interface CarSource extends CarSourceForm {
  id: string;
  status: CarSourceStatus;
  createdAt: string;
  quoteAmount?: number;
  driverPlate?: string;
  driverRemark?: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
}

export interface Script {
  id: string;
  name: string;
  type: string;
  minPlayers: number;
  maxPlayers: number;
}

export interface CarTypeOption {
  value: CarType;
  label: string;
  seats: string;
}

export const statusLabels: Record<CarSourceStatus, string> = {
  contacted: '已联系',
  pending: '待确认',
  confirmed: '已成交',
};

export const statusColors: Record<CarSourceStatus, string> = {
  contacted: 'bg-blue-500',
  pending: 'bg-orange-500',
  confirmed: 'bg-green-500',
};
