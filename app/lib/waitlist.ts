export const WAITLIST_CITIES = [
  "Hyderabad",
  "Bengaluru",
  "Chennai",
  "Pune",
  "Mumbai",
  "Delhi NCR",
  "Other",
] as const;

export const WAITLIST_INTERESTS = [
  "Mixed Cohort",
  "Female-Only Cohort",
  "Male-Only Cohort",
  "Investor or Partner Inquiry",
] as const;

export interface WaitlistSubmission {
  fullName: string;
  email: string;
  city: string;
  interest: string;
}

export interface WaitlistActionResult {
  ok: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Partial<Record<keyof WaitlistSubmission, string>>;
  submitted?: WaitlistSubmission;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates and normalizes waitlist form fields before persisting. */
export function validateWaitlistFormData(formData: FormData): {
  data?: WaitlistSubmission;
  fieldErrors?: Partial<Record<keyof WaitlistSubmission, string>>;
} {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const interest = String(formData.get("interest") ?? "").trim();

  const fieldErrors: Partial<Record<keyof WaitlistSubmission, string>> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = "Please enter your full name.";
  } else if (fullName.length > 120) {
    fieldErrors.fullName = "Name must be 120 characters or fewer.";
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!WAITLIST_CITIES.includes(city as (typeof WAITLIST_CITIES)[number])) {
    fieldErrors.city = "Please select where you are based.";
  }

  if (!WAITLIST_INTERESTS.includes(interest as (typeof WAITLIST_INTERESTS)[number])) {
    fieldErrors.interest = "Please choose what you're interested in.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  return { data: { fullName, email, city, interest } };
}
