import type { Application } from '@/types/application';

const MOCK_APPLICATIONS: Application[] = [
  {
    id: '7b2f-4a12',
    name: 'Темирлан Садыков',
    account: '40817810500000001234',
    currentLimit: 50000,
    requestedLimit: 150000,
    currency: 'RUB',
    status: 'New',
  },
  {
    id: '1c9d-8b34',
    name: 'Адиль Жангелды',
    account: '40817810500000005678',
    currentLimit: 1500000,
    requestedLimit: 2000000,
    currency: 'RUB',
    status: 'Approved',
  },
  {
    id: '9a5e-2f11',
    name: 'Ержан Жумабаев',
    account: '40817840300000009999',
    currentLimit: 5000,
    requestedLimit: 10000,
    currency: 'RUB',
    status: 'Rejected',
  },
  {
    id: '3d4e-5f67',
    name: 'Айдана Кудайберген',
    account: '40817810500000001111',
    currentLimit: 200000,
    requestedLimit: 350000,
    currency: 'RUB',
    status: 'New',
  },
  {
    id: '8e1a-9b2c',
    name: 'Айгуль Сатыбалдинова',
    account: '40817810500000002222',
    currentLimit: 800000,
    requestedLimit: 1200000,
    currency: 'RUB',
    status: 'Approved',
  },
  {
    id: '2f7c-1a3e',
    name: 'Сабина Каримова',
    account: '40817840300000003333',
    currentLimit: 100000,
    requestedLimit: 100000,
    currency: 'RUB',
    status: 'Rejected',
  },
  {
    id: '5a8b-4c9d',
    name: 'Айжан Каримова',
    account: '40817810500000004444',
    currentLimit: 30000,
    requestedLimit: 80000,
    currency: 'RUB',
    status: 'New',
  },
  {
    id: '6b2e-7d1f',
    name: 'Аманбек Кайырбаев',
    account: '40817840300000005555',
    currentLimit: 2500000,
    requestedLimit: 3000000,
    currency: 'RUB',
    status: 'Approved',
  },
];

const FAKE_DELAY_MS = 600;

export async function fetchApplications(): Promise<Application[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...MOCK_APPLICATIONS]), FAKE_DELAY_MS);
  });
}

export async function updateApplication(
  id: string,
  payload: { newLimit?: number; status?: Application['status'] }
): Promise<Application> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const app = MOCK_APPLICATIONS.find((a) => a.id === id);
      if (!app) {
        reject(new Error('Заявка не найдена'));
        return;
      }
      const updated: Application = {
        ...app,
        ...(payload.newLimit !== undefined && { currentLimit: payload.newLimit, requestedLimit: payload.newLimit }),
        ...(payload.status !== undefined && { status: payload.status }),
      };
      const index = MOCK_APPLICATIONS.findIndex((a) => a.id === id);
      MOCK_APPLICATIONS[index] = updated;
      resolve(updated);
    }, FAKE_DELAY_MS);
  });
}
