import { useCallback } from 'react';
import { useSessionLogStore } from '@/store/useSessionLogStore';
import type { Application } from '@/types/application';

export function useSessionLog() {
  const addEntry = useSessionLogStore((s) => s.addEntry);

  const logLimitChange = useCallback(
    (clientName: string, fromLimit: number, toLimit: number) => {
      addEntry(
        clientName,
        `Для клиента [${clientName}] лимит изменён с ${fromLimit.toLocaleString('ru-RU')} на ${toLimit.toLocaleString('ru-RU')}`
      );
    },
    [addEntry]
  );

  const logStatusChange = useCallback(
    (clientName: string, status: Application['status']) => {
      addEntry(
        clientName,
        `Для клиента [${clientName}] статус изменён на ${status}`
      );
    },
    [addEntry]
  );

  return { logLimitChange, logStatusChange };
}
