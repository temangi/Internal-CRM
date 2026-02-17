'use client';

import type { Application } from '@/types/application';
import styles from './ApplicationsTable.module.scss';

interface ApplicationsTableProps {
  applications: Application[];
  onRowClick: (application: Application) => void;
}

function formatLimit(value: number): string {
  return `${value.toLocaleString('ru-RU')} ₽`;
}

const STATUS_CLASS: Record<Application['status'], string> = {
  New: styles.new,
  Approved: styles.approved,
  Rejected: styles.rejected,
};

export function ApplicationsTable({ applications, onRowClick }: ApplicationsTableProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID клиента</th>
              <th>ФИО</th>
              <th>Текущий лимит</th>
              <th>Желаемый лимит</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan={5} className={styles.empty}>
                  Нет заявок по заданным фильтрам
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app.id} onClick={() => onRowClick(app)}>
                  <td className={styles.id}>{app.id}</td>
                  <td className={styles.name}>{app.name}</td>
                  <td className={styles.limit}>{formatLimit(app.currentLimit)}</td>
                  <td className={styles.limit}>{formatLimit(app.requestedLimit)}</td>
                  <td>
                    <span className={`${styles.badge} ${STATUS_CLASS[app.status]}`}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
