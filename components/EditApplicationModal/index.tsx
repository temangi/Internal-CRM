"use client";

import { useEffect, useState } from "react";
import type {
  Application,
  ApplicationStatus,
  ReasonOption,
} from "@/types/application";
import { maskAccount } from "@/utils/formatAccount";
import { useApplicationForm } from "@/hooks/useApplicationForm";
import { useSessionLog } from "@/hooks/useSessionLog";
import { useApplicationsStore } from "@/store/useApplicationsStore";
import styles from "./EditApplicationModal.module.scss";

interface EditApplicationModalProps {
  application: Application | null;
  onClose: () => void;
}

export function EditApplicationModal({
  application,
  onClose,
}: EditApplicationModalProps) {
  const {
    form,
    updateForm,
    isReasonRequired,
    reasonOptions,
    validate,
    resetForm,
    newLimitNum,
  } = useApplicationForm(application);
  const { logLimitChange, logStatusChange } = useSessionLog();
  const updateApplicationById = useApplicationsStore(
    (s) => s.updateApplicationById,
  );
  const getApplicationById = useApplicationsStore((s) => s.getApplicationById);

  const [errors, setErrors] = useState<{ newLimit?: string; reason?: string }>(
    {},
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
  const originalStyle = window.getComputedStyle(document.body).overflow;
  document.body.style.overflow = "hidden";
  return () => {
    document.body.style.overflow = originalStyle;
  };
}, []);


  useEffect(() => {
    resetForm(application);
  }, [application, resetForm]);

  if (!application) return null;

  const currentApp = getApplicationById(application.id) ?? application;
  const maskedAccount = maskAccount(application.account);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const newLimit = newLimitNum ?? currentApp.currentLimit;
      const limitChanged = newLimit !== currentApp.currentLimit;
      const statusChanged = form.status !== currentApp.status;

      await updateApplicationById(application.id, {
        newLimit,
        status: form.status,
      });

      if (limitChanged) {
        logLimitChange(application.name, currentApp.currentLimit, newLimit);
      }
      if (statusChanged) {
        logStatusChange(application.name, form.status);
      }

      onClose();
    } catch {
      setSubmitError("Не удалось сохранить изменения. Попробуйте снова.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`modal-backdrop-in ${styles.backdrop}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`modal-panel-in ${styles.panel}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 className={styles.heading}>Редактирование заявки</h2>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Закрыть"
          >
            ✕
          </button>
        </div>

        <p className={styles.clientLabel}>Клиент</p>
        <p className={styles.clientName}>{application.name}</p>
        <p className={styles.account}>Счёт: {maskedAccount}</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="newLimit">
              Новый лимит (₽){" "}
              {isReasonRequired && <span className={styles.required}>*</span>}
            </label>
            <input
              id="newLimit"
              type="number"
              min={0}
              max={10_000_000}
              step={1000}
              value={form.newLimit}
              onChange={(e) => updateForm({ newLimit: e.target.value })}
              className={`${styles.input} ${styles.withPrefix} ${errors.newLimit ? styles.error : ""}`}
              placeholder="0"
            />
            {errors.newLimit && (
              <p className={styles.errorText}>{errors.newLimit}</p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="reason">
              Причина изменения
              {isReasonRequired && <span className={styles.required}> *</span>}
            </label>
            <select
              id="reason"
              value={form.reason}
              onChange={(e) =>
                updateForm({
                  reason: (e.target.value || "") as ReasonOption | "",
                })
              }
              className={`${styles.select} ${errors.reason ? styles.error : ""}`}
            >
              <option value="">— Выберите —</option>
              {reasonOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.reason && (
              <p className={styles.errorText}>{errors.reason}</p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="status">Статус</label>
            <select
              id="status"
              value={form.status}
              onChange={(e) =>
                updateForm({ status: e.target.value as ApplicationStatus })
              }
              className={`${styles.select} ${styles[form.status.toLowerCase()]}`}
            >
              <option value="New">New</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {submitError && <p className={styles.submitError}>{submitError}</p>}

          <div className={styles.actions}>
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitBtn}
            >
              {isSubmitting ? "Сохранение…" : "Сохранить"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className={styles.cancelBtn}
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
