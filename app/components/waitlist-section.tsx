import { useEffect, useRef, useState } from "react";
import { useFetcher } from "react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, MapPin } from "lucide-react";
import {
  WAITLIST_CITIES,
  WAITLIST_INTERESTS,
  type WaitlistActionResult,
} from "../lib/waitlist";
import { Reveal } from "./reveal";

interface WaitlistSectionProps {
  selectedCity: string;
  selectedInterest: string;
  onCityChange: (city: string) => void;
  onInterestChange: (interest: string) => void;
}

export function WaitlistSection({
  selectedCity,
  selectedInterest,
  onCityChange,
  onInterestChange,
}: WaitlistSectionProps) {
  const fetcher = useFetcher<WaitlistActionResult>();
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [dismissedSuccess, setDismissedSuccess] = useState(false);

  const isSubmitting = fetcher.state !== "idle";
  const result = fetcher.data;
  const fieldErrors = result?.fieldErrors;
  const showSuccess = Boolean(result?.ok) && !dismissedSuccess;

  useEffect(() => {
    if (fetcher.state === "submitting") {
      setDismissedSuccess(false);
    }
  }, [fetcher.state]);

  useEffect(() => {
    if (result?.ok) {
      formRef.current?.reset();
    }
  }, [result?.ok]);

  return (
    <section className="section waitlist-section" id="waitlist">
      <div className="section-inner">
        <Reveal>
          <div className="waitlist-card">
          <div className="waitlist-copy">
            <div>
              <p className="eyebrow">The first Friday is closer than you think</p>
              <h2>Be part of our first Friday cohorts.</h2>
              <p className="waitlist-description">
                Tell us where you&apos;re based and which group style fits you best. We&apos;re welcoming
                solo travelers across Hyderabad, Bengaluru, and upcoming cities.
              </p>
              <ul className="waitlist-meta" aria-label="Launch details">
                <li>
                  <MapPin aria-hidden="true" />
                  <span>Hyderabad &amp; Bengaluru</span>
                </li>
                <li>
                  <Mail aria-hidden="true" />
                  <span>Direct from the founding team</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              className="waitlist-arrow-btn"
              aria-label="Focus waitlist name input"
              onClick={() => nameInputRef.current?.focus()}
            >
              <ArrowUpRight aria-hidden="true" />
            </button>
          </div>

          <div className="waitlist-form-panel">
            <div className="waitlist-form-head">
              <span className="waitlist-badge">EARLY ACCESS</span>
              <span className="waitlist-step font-mono">01 / 01</span>
            </div>

            {showSuccess ? (
              <div className="waitlist-success" role="status" aria-live="polite">
                <span className="waitlist-success-icon">
                  <CheckCircle2 aria-hidden="true" />
                </span>
                <h3>You&apos;re on the early access list.</h3>
                <p>
                  Thanks{result?.submitted?.fullName ? `, ${result.submitted.fullName}` : ""}. We&apos;ll
                  reach out at <strong>{result?.submitted?.email}</strong> when your{" "}
                  {result?.submitted?.city} cohort opens.
                </p>
                <button
                  type="button"
                  className="waitlist-reset-btn"
                  onClick={() => setDismissedSuccess(true)}
                >
                  Submit another response
                </button>
              </div>
            ) : (
              <fetcher.Form ref={formRef} method="post" className="waitlist-form" noValidate>
                <div className="waitlist-field">
                  <label htmlFor="waitlist-name">Full name</label>
                  <input
                    ref={nameInputRef}
                    id="waitlist-name"
                    name="fullName"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(fieldErrors?.fullName)}
                  />
                  {fieldErrors?.fullName && (
                    <span className="waitlist-error" role="alert">
                      {fieldErrors.fullName}
                    </span>
                  )}
                </div>

                <div className="waitlist-field">
                  <label htmlFor="waitlist-email">Email address</label>
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(fieldErrors?.email)}
                  />
                  {fieldErrors?.email && (
                    <span className="waitlist-error" role="alert">
                      {fieldErrors.email}
                    </span>
                  )}
                </div>

                <div className="waitlist-field">
                  <label htmlFor="waitlist-city">Where are you based?</label>
                  <select
                    id="waitlist-city"
                    name="city"
                    value={selectedCity}
                    onChange={(event) => onCityChange(event.target.value)}
                    required
                    aria-invalid={Boolean(fieldErrors?.city)}
                  >
                    <option value="" disabled>
                      Select your city
                    </option>
                    {WAITLIST_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  {fieldErrors?.city && (
                    <span className="waitlist-error" role="alert">
                      {fieldErrors.city}
                    </span>
                  )}
                </div>

                <fieldset className="waitlist-field waitlist-fieldset">
                  <legend>I&apos;m interested in</legend>
                  <div className="waitlist-radio-group">
                    {WAITLIST_INTERESTS.map((option) => (
                      <label key={option} className="waitlist-radio-pill">
                        <input
                          type="radio"
                          name="interest"
                          value={option}
                          checked={selectedInterest === option}
                          onChange={() => onInterestChange(option)}
                          required
                        />
                        <span className="waitlist-radio-dot" aria-hidden="true" />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                  {fieldErrors?.interest && (
                    <span className="waitlist-error" role="alert">
                      {fieldErrors.interest}
                    </span>
                  )}
                </fieldset>

                {result?.error && (
                  <p className="waitlist-banner-error" role="alert">
                    {result.error}
                  </p>
                )}

                <button type="submit" className="waitlist-submit" disabled={isSubmitting}>
                  <span>{isSubmitting ? "Requesting early access..." : "Request early access"}</span>
                  <ArrowRight aria-hidden="true" />
                </button>

                <p className="waitlist-footnote">
                  No spam. Just a note when your corridor is ready.
                </p>
              </fetcher.Form>
            )}
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
