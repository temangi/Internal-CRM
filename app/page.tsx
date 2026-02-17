'use client';

import { useEffect, useState } from 'react';
import type { Application } from '@/types/application';
import { useApplicationsStore } from '@/store/useApplicationsStore';
import { useApplicationsFilter } from '@/hooks/useApplicationsFilter';
import { ApplicationsTable } from '@/components/ApplicationsTable';
import { StatusFilter } from '@/components/StatusFilter';
import { SearchInput } from '@/components/SearchInput';
import { EditApplicationModal } from '@/components/EditApplicationModal';
import { SessionLog } from '@/components/SessionLog';
import styles from './page.module.scss';

export default function Home() {
  const applications = useApplicationsStore((s) => s.applications);
  const isLoading = useApplicationsStore((s) => s.isLoading);
  const error = useApplicationsStore((s) => s.error);
  const loadApplications = useApplicationsStore((s) => s.loadApplications);

  const {
    filteredApplications,
    statusFilter,
    setStatusFilter,
    searchInputValue,
    handleSearchChange,
  } = useApplicationsFilter(applications);

  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <h1 className={styles.title}>
            Модуль управления кредитными лимитами
          </h1>
          <p className={styles.subtitle}>
            Просмотр и редактирование заявок на изменение лимита
          </p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.filtersBar}>
          <StatusFilter value={statusFilter} onChange={setStatusFilter} />
          <SearchInput
            value={searchInputValue}
            onChange={handleSearchChange}
            placeholder="Поиск по ФИО..."
          />
        </div>

        {error && (
          <div className={styles.error} role="alert">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className={styles.loading}>
            <div>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={styles.loadingRow}>
                  <div className={`${styles.loadingCell} ${styles.id} skeleton`} />
                  <div className={`${styles.loadingCell} ${styles.name} skeleton`} />
                  <div className={`${styles.loadingCell} ${styles.limit} skeleton`} />
                  <div className={`${styles.loadingCell} ${styles.limit} skeleton`} />
                  <div className={`${styles.loadingCell} ${styles.badge} skeleton`} />
                </div>
              ))}
            </div>
            <div className={styles.loadingFooter}>
              <span className={styles.spinner} />
              Загрузка заявок…
            </div>
          </div>
        ) : (
          <div key={statusFilter} className="table-content-in">
            <ApplicationsTable
              applications={filteredApplications}
              onRowClick={setSelectedApplication}
            />
          </div>
        )}

        <div className={`${styles.logWrap} animate-in-fade`}>
          <SessionLog />
        </div>
      </main>

      {selectedApplication && (
        <EditApplicationModal
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </div>
  );
}
