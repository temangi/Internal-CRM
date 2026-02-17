import { useState, useCallback, useMemo } from 'react';
import type { Application, ApplicationStatus, ReasonOption } from '@/types/application';

const MIN_LIMIT = 0;
const MAX_LIMIT = 10_000_000;
const HIGH_LIMIT_THRESHOLD = 1_000_000;

const REASON_OPTIONS_BASE: ReasonOption[] = ['Повышение по заявке', 'Снижение рисков'];
const REASON_OPTION_SPECIAL: ReasonOption = 'Особый риск';

export interface FormState {
  newLimit: string;
  reason: ReasonOption | '';
  status: ApplicationStatus;
}

export interface FormErrors {
  newLimit?: string;
  reason?: string;
}
export function useApplicationForm(application: Application | null) {
  const [form, setForm] = useState<FormState>({
    newLimit: application ? String(application.currentLimit) : '',
    reason: '',
    status: application?.status ?? 'New',
  });

  const updateForm = useCallback((patch: Partial<FormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  }, []);

  const newLimitNum = useMemo(() => {
    const n = Number(form.newLimit);
    return Number.isNaN(n) ? null : n;
  }, [form.newLimit]);

  const isReasonRequired = newLimitNum !== null && newLimitNum > HIGH_LIMIT_THRESHOLD;

  const reasonOptions: ReasonOption[] = useMemo(
    () => (isReasonRequired ? [...REASON_OPTIONS_BASE, REASON_OPTION_SPECIAL] : REASON_OPTIONS_BASE),
    [isReasonRequired]
  );

  const validate = useCallback((): FormErrors => {
    const errors: FormErrors = {};

    if (form.newLimit === '') {
      errors.newLimit = 'Введите новый лимит';
    } else {
      const num = Number(form.newLimit);
      if (Number.isNaN(num)) {
        errors.newLimit = 'Введите число';
      } else if (num < MIN_LIMIT || num > MAX_LIMIT) {
        errors.newLimit = `Лимит должен быть от ${MIN_LIMIT.toLocaleString('ru-RU')} до ${MAX_LIMIT.toLocaleString('ru-RU')} ₽`;
      }
    }

    if (isReasonRequired && !form.reason) {
      errors.reason = 'Укажите причину изменения (для лимита свыше 1 000 000 ₽)';
    }

    return errors;
  }, [form.newLimit, form.reason, isReasonRequired]);

  const resetForm = useCallback((app: Application | null) => {
    setForm({
      newLimit: app ? String(app.currentLimit) : '',
      reason: '',
      status: app?.status ?? 'New',
    });
  }, []);

  return {
    form,
    updateForm,
    newLimitNum,
    isReasonRequired,
    reasonOptions,
    validate,
    resetForm,
  };
}
