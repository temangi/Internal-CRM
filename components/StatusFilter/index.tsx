'use client';

import type { ApplicationStatus } from '@/types/application';
import styles from './StatusFilter.module.scss';

type FilterValue = ApplicationStatus | 'all';

interface StatusFilterProps {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

const OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'New', label: 'New' },
  { value: 'Approved', label: 'Approved' },
  { value: 'Rejected', label: 'Rejected' },
];

const FILTER_INDEX: Record<FilterValue, number> = {
  all: 0,
  New: 1,
  Approved: 2,
  Rejected: 3,
};

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  const activeIndex = FILTER_INDEX[value];

  return (
    <div className={styles.wrap}>
      <span className={styles.label}>Статус</span>
      <div className={styles.track}>
        <div className={styles.trackInner}>
          <div
            className={styles.pill}
          />
          {OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`${styles.button} ${
                value === opt.value ? styles.active : styles.inactive
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
