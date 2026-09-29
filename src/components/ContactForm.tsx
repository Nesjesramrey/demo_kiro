import { useId, useState } from 'react';
import type { ContactValues, ValidationResult } from '../domain/types';
import {
  EMAIL_MAX_LENGTH,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  validateContactForm,
} from '../domain/validation';
import styles from './ContactForm.module.css';

/** Empty starting values for the Contact_Form fields. */
const EMPTY_VALUES: ContactValues = { name: '', email: '', message: '' };

/**
 * Contact_Form.
 *
 * Renders name, email, and message fields with the length bounds from
 * Requirement 5.1 (name 1-100, email 5-254, message 1-2000). On submit it
 * calls the pure `validateContactForm`; on valid input it shows a confirmation
 * message, and on invalid input it shows per-field validation messages and no
 * confirmation (Requirements 5.2, 5.4, 5.5, 5.6).
 *
 * The presentation layer never validates inline: it delegates entirely to the
 * domain layer and renders the result.
 *
 * Value retention (Requirement 5.3): entered values are kept across an invalid
 * submit so the Visitor can correct them; they are cleared only once a
 * confirmation message is displayed after a valid submit.
 *
 * Accessibility: every field has a visible, programmatically-associated
 * `<label>`; when a field has an error, the input is marked `aria-invalid` and
 * `aria-describedby` points at the error message so assistive technology
 * announces it (Requirement 6, keyboard/AT support).
 *
 * The `maxLength` upper bounds are enforced on the inputs so overlength text
 * cannot normally be typed; the domain validation still checks lengths so the
 * component stays correct regardless of how values arrive.
 */
function ContactForm() {
  const [values, setValues] = useState<ContactValues>(EMPTY_VALUES);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  // Stable, per-instance ids linking labels, inputs, and their messages.
  const baseId = useId();
  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const messageId = `${baseId}-message`;
  const nameErrorId = `${nameId}-error`;
  const emailErrorId = `${emailId}-error`;
  const messageErrorId = `${messageId}-error`;
  const confirmationId = `${baseId}-confirmation`;

  const fieldErrors = result?.fieldErrors ?? {};

  function updateField(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    // A new confirmation should only appear after another explicit submit.
    if (confirmed) {
      setConfirmed(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactForm(values);
    setResult(validation);

    if (validation.valid) {
      // Valid submit: show the confirmation and clear the retained values
      // (Requirements 5.2, 5.3).
      setConfirmed(true);
      setValues(EMPTY_VALUES);
    } else {
      // Invalid submit: keep the entered values and suppress any confirmation
      // (Requirements 5.3, 5.4, 5.5, 5.6).
      setConfirmed(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.heading}>Contact us</h2>

      {confirmed && (
        <p id={confirmationId} className={styles.confirmation} role="status">
          Thanks — your message has been captured. We&apos;ll be in touch.
        </p>
      )}

      <div className={styles.field}>
        <label className={styles.label} htmlFor={nameId}>
          Name
        </label>
        <input
          id={nameId}
          className={styles.input}
          type="text"
          value={values.name}
          maxLength={NAME_MAX_LENGTH}
          autoComplete="name"
          aria-invalid={fieldErrors.name ? true : undefined}
          aria-describedby={fieldErrors.name ? nameErrorId : undefined}
          onChange={(event) => updateField('name', event.target.value)}
        />
        {fieldErrors.name && (
          <p id={nameErrorId} className={styles.error} role="alert">
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={emailId}>
          Email
        </label>
        <input
          id={emailId}
          className={styles.input}
          type="email"
          value={values.email}
          maxLength={EMAIL_MAX_LENGTH}
          autoComplete="email"
          aria-invalid={fieldErrors.email ? true : undefined}
          aria-describedby={fieldErrors.email ? emailErrorId : undefined}
          onChange={(event) => updateField('email', event.target.value)}
        />
        {fieldErrors.email && (
          <p id={emailErrorId} className={styles.error} role="alert">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={messageId}>
          Message
        </label>
        <textarea
          id={messageId}
          className={styles.textarea}
          value={values.message}
          maxLength={MESSAGE_MAX_LENGTH}
          rows={6}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={fieldErrors.message ? messageErrorId : undefined}
          onChange={(event) => updateField('message', event.target.value)}
        />
        {fieldErrors.message && (
          <p id={messageErrorId} className={styles.error} role="alert">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <button type="submit" className={styles.submit}>
        Send message
      </button>
    </form>
  );
}

export default ContactForm;
