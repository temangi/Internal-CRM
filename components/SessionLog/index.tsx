'use client';

import { useSessionLogStore } from '@/store/useSessionLogStore';
import styles from './SessionLog.module.scss';

export function SessionLog() {
  const entries = useSessionLogStore((s) => s.entries);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Лог изменений (текущая сессия)
      </h2>
      {entries.length === 0 ? (
        <p className={styles.empty}>
          Пока нет действий за сессию.
        </p>
      ) : (
        <ul className={styles.list}>
          {entries.map((entry) => (
            <li key={entry.id} className={styles.item}>
              {entry.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
