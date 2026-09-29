// Pure contact-form validation.
//
// `validateContactForm` holds behavior that must be correct across a large
// input space (which fields are empty, which exceed their maximum length,
// which emails are well-formed). It takes plain data and returns plain data
// with no side effects and no dependency on React or the DOM, so it is
// directly unit- and property-testable.
//
// All failing conditions are accumulated in a single pass so the Visitor sees
// every problem at once rather than one error at a time.

import type { ContactValues, ValidationResult } from "./types";

/** Maximum accepted length for each field (Requirement 5.1). */
export const NAME_MAX_LENGTH = 100;
export const EMAIL_MAX_LENGTH = 254;
export const MESSAGE_MAX_LENGTH = 2000;

/**
 * Returns true when a field is considered empty: empty or whitespace-only
 * after trimming (Requirement 5.4).
 */
function isEmpty(value: string): boolean {
  return value.trim() === "";
}

/**
 * Returns true when `email` matches the pattern of a non-empty local-part, a
 * single "@" symbol, and a domain containing at least one "." separator
 * (Requirement 5.5).
 *
 * The local part must be non-empty, there must be exactly one "@", and the
 * domain part must contain at least one "." with non-empty labels on either
 * side of it (so a trailing or leading dot in the domain is rejected).
 */
function isValidEmailPattern(email: string): boolean {
  const atParts = email.split("@");
  if (atParts.length !== 2) {
    // Missing "@" or more than one "@".
    return false;
  }

  const [localPart, domain] = atParts;
  if (localPart === "") {
    // Empty local part.
    return false;
  }

  const domainLabels = domain.split(".");
  if (domainLabels.length < 2) {
    // No "." separator in the domain.
    return false;
  }

  // Every label around each "." must be non-empty (rejects "domain.",
  // ".com", and "a..b").
  return domainLabels.every((label) => label !== "");
}

/**
 * Validates the Contact_Form inputs.
 *
 * Treats empty/whitespace-only fields as empty and flags each empty required
 * field; flags each field that exceeds its maximum length (name > 100,
 * email > 254, message > 2000); and flags an email that does not match the
 * pattern of a non-empty local-part, a single "@", and a domain containing at
 * least one ".". All failing conditions are accumulated in one pass, and a
 * field reports at most one error with emptiness taking precedence.
 *
 * Requirements: 5.1, 5.4, 5.5, 5.6
 */
export function validateContactForm(values: ContactValues): ValidationResult {
  const fieldErrors: ValidationResult["fieldErrors"] = {};

  // Name: required, then length.
  if (isEmpty(values.name)) {
    fieldErrors.name = "Name is required.";
  } else if (values.name.length > NAME_MAX_LENGTH) {
    fieldErrors.name = `Name must be ${NAME_MAX_LENGTH} characters or fewer.`;
  }

  // Email: required, then length, then format.
  if (isEmpty(values.email)) {
    fieldErrors.email = "Email is required.";
  } else if (values.email.length > EMAIL_MAX_LENGTH) {
    fieldErrors.email = `Email must be ${EMAIL_MAX_LENGTH} characters or fewer.`;
  } else if (!isValidEmailPattern(values.email)) {
    fieldErrors.email = "Email address format is invalid.";
  }

  // Message: required, then length.
  if (isEmpty(values.message)) {
    fieldErrors.message = "Message is required.";
  } else if (values.message.length > MESSAGE_MAX_LENGTH) {
    fieldErrors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
  };
}
