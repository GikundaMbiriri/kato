"use client";

import { useState } from "react";
import { submitDirectoryForm } from "@/lib/submitForm";

const interestOptions = ["Advertising", "Members profile", "Other"] as const;

export function InquiryForm() {
  const [interest, setInterest] = useState<string>("Other");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[27.5rem] px-4 sm:px-0">
        <h1 className="pl-2 text-[1.75rem] font-bold tracking-[-0.02em] text-[#1a1a1a] sm:pl-4 sm:text-[2rem]">
          Inquiry Form
        </h1>

        <div className="mt-6 rounded-[6px] bg-white px-6 py-8 shadow-[0_6px_30px_rgba(0,0,0,0.09)] sm:px-8 sm:py-9">
          <form
            className="space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              setSubmitting(true);
              setSubmitError(null);
              const result = await submitDirectoryForm(
                event.currentTarget,
                "Sales Inquiry Form",
                "New KATO Directory Sales Inquiry",
              );
              setSubmitting(false);
              if (result.ok) {
                setSubmitted(true);
              } else {
                setSubmitError(
                  result.error || "Unable to send inquiry. Please try again.",
                );
              }
            }}
          >
            <fieldset>
              <legend className="text-[0.76rem] font-semibold text-[#222]">
                I&apos;m interested in
              </legend>
              <div className="mt-2 space-y-2">
                {interestOptions.map((option) => {
                  const selected = interest === option;
                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-[5px] border px-3 py-2.5 text-[0.78rem] text-[#222] transition ${
                        selected
                          ? "border-[#9ca3af] bg-white"
                          : "border-[#d8d8d8] bg-white hover:border-[#b8b8b8]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="interest"
                        value={option}
                        checked={selected}
                        onChange={() => setInterest(option)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
                          selected
                            ? "border-[4.5px] border-[#4285f4] bg-white"
                            : "border-[#d0d0d0] bg-white"
                        }`}
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="inquiry-first-name"
                className="block text-[0.76rem] font-semibold text-[#222]"
              >
                First name
              </label>
              <input
                id="inquiry-first-name"
                name="firstName"
                type="text"
                required
                className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-last-name"
                className="block text-[0.76rem] font-semibold text-[#222]"
              >
                Last name
              </label>
              <input
                id="inquiry-last-name"
                name="lastName"
                type="text"
                required
                className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-job-title"
                className="block text-[0.76rem] font-semibold text-[#222]"
              >
                Job title
              </label>
              <input
                id="inquiry-job-title"
                name="jobTitle"
                type="text"
                className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-email"
                className="block text-[0.76rem] font-semibold text-[#222]"
              >
                Email
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                required
                className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-mobile"
                className="block text-[0.76rem] font-semibold text-[#222]"
              >
                Mobile number (optional)
              </label>
              <input
                id="inquiry-mobile"
                name="mobile"
                type="tel"
                className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
              />
            </div>

            <div className="space-y-4 pt-4">
              <h2 className="text-[1.05rem] font-semibold text-[#1a1a1a]">
                Company information
              </h2>

              <div>
                <label
                  htmlFor="inquiry-company-name"
                  className="block text-[0.76rem] font-semibold text-[#222]"
                >
                  Company name
                </label>
                <input
                  id="inquiry-company-name"
                  name="companyName"
                  type="text"
                  required
                  className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-company-description"
                  className="block text-[0.76rem] font-semibold text-[#222]"
                >
                  Can you briefly describe your company?
                </label>
                <textarea
                  id="inquiry-company-description"
                  name="companyDescription"
                  rows={3}
                  className="mt-1.5 w-full resize-y rounded-[5px] border border-[#d6d6d6] bg-white p-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-services"
                  className="block text-[0.76rem] font-semibold text-[#222]"
                >
                  What services do you offer?
                </label>
                <textarea
                  id="inquiry-services"
                  name="services"
                  rows={3}
                  className="mt-1.5 w-full resize-y rounded-[5px] border border-[#d6d6d6] bg-white p-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-company-phone"
                  className="block text-[0.76rem] font-semibold text-[#222]"
                >
                  Company phone number
                </label>
                <input
                  id="inquiry-company-phone"
                  name="companyPhone"
                  type="tel"
                  className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-website"
                  className="block text-[0.76rem] font-semibold text-[#222]"
                >
                  Website
                </label>
                <input
                  id="inquiry-website"
                  name="website"
                  type="url"
                  className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-address"
                  className="block text-[0.76rem] font-semibold text-[#222]"
                >
                  Address{" "}
                  <span className="font-normal text-[#666]">(optional)</span>
                </label>
                <textarea
                  id="inquiry-address"
                  name="address"
                  rows={3}
                  className="mt-1.5 w-full resize-y rounded-[5px] border border-[#d6d6d6] bg-white p-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-country-city"
                  className="block text-[0.76rem] font-semibold text-[#222]"
                >
                  Country, City{" "}
                  <span className="font-normal text-[#666]">(optional)</span>
                </label>
                <input
                  id="inquiry-country-city"
                  name="countryCity"
                  type="text"
                  className="mt-1.5 h-9 w-full rounded-[5px] border border-[#d6d6d6] bg-white px-3 text-[0.82rem] text-[#111] outline-none transition focus:border-[#4285f4]"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[var(--kato-gold)] px-6 text-[0.8rem] font-semibold text-white transition hover:bg-[var(--kato-gold-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>
                {submitted ? (
                  <p className="mt-3 text-[0.8rem] font-medium text-[var(--kato-stats)]">
                    Thank you! Your inquiry has been received and our sales team
                    will get back to you shortly.
                  </p>
                ) : null}
                {submitError ? (
                  <p className="mt-3 text-[0.8rem] font-medium text-[var(--kato-red)]">
                    {submitError}
                  </p>
                ) : null}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
