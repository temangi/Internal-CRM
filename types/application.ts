export type ApplicationStatus = 'New' | 'Approved' | 'Rejected';

export interface Application {
  id: string;
  name: string;
  account: string;
  currentLimit: number;
  requestedLimit: number;
  currency: string;
  status: ApplicationStatus;
}

export type ReasonOption = 'Повышение по заявке' | 'Снижение рисков' | 'Особый риск';

export interface SessionLogEntry {
  id: string;
  timestamp: number;
  clientName: string;
  message: string;
}
