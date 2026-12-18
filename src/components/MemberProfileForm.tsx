"use client";

import Image from "next/image";
import { useState } from "react";
import { submitDirectoryForm } from "@/lib/submitForm";

const membershipCategories = [
  "Corporate",
  "Category A",
  "Category B",
  "Category C",
  "Category D",
  "Category E",
  "Associate",
] as const;

const businessSegments = [
  "Safari Company, Travel Agency or Tour Operator",
  "Hotels, Resorts & Luxury Safari Lodges",
  "Affiliated Services",
] as const;

const profileSizes = [
  { id: "Double Page", fill: "double" },
  { id: "Full Page", fill: "full" },
  { id: "Half-Page", fill: "half" },
  { id: "Quarter-Page", fill: "quarter" },
] as const;

const premiumPlacements = [
  "Back Cover",
  "Double Page Spread",
  "1/5 page banner on front cover",
  "Inside Front Cover",
  "Full Page",
  "Inside Back Cover / before p 10",
  "Inside Back Cover",
  "Half Page Vertical",
  "Bookmark - Insertion into directory",
  "Half Page Horizontal",
  "Quarter Page",
  "Insert in the directory",
] as const;

const paymentMethods = ["Bank Transfer", "Visa", "Mobile Money"] as const;

function BookMockup({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Image
        src="/images/kato-directory-mockup.png"
        alt="KATO Directory 2027–2028 book cover"
        width={560}
        height={620}
        className="h-auto w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.42)]"
        priority
      />
    </div>
  );
}

export function MemberProfileForm() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedPlacements, setSelectedPlacements] = useState<string[]>([]);
  const [selectedPayments, setSelectedPayments] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function toggleValue(
    value: string,
    current: string[],
    setter: (next: string[]) => void,
  ) {
    setter(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  }

  return (
    <section className="relative overflow-x-clip bg-[var(--kato-surface)]">
      {/* Desktop overlapping book */}
      <div className="pointer-events-none absolute inset-x-0 top-[4.5rem] z-20 hidden lg:block">
        <div className="kato-shell flex justify-end">
          <BookMockup className="animate-float-in w-[min(42%,26rem)] translate-x-6" />
        </div>
      </div>

      {/* Sunset hero band */}
      <div className="relative isolate min-h-[14rem] overflow-hidden sm:min-h-[17rem] lg:min-h-[21rem]">
        <Image
          src="/images/kato-sunset.jpg"
          alt="Kenyan savanna at sunset"
          fill
          priority
          className="object-cover object-[68%_38%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent" />
      </div>

      {/* Mobile / tablet book */}
      <div className="relative z-10 -mt-10 flex justify-center px-[var(--kato-gutter)] pb-2 lg:hidden">
        <BookMockup className="animate-float-in w-[min(100%,18rem)] sm:w-[min(100%,21rem)]" />
      </div>

      {/* Profile form band */}
      <div className="relative z-10">
        <div className="kato-shell py-8 sm:py-10 lg:py-11">
          <div className="max-w-[45rem]">
            <h1 className="text-[1.55rem] font-semibold leading-tight tracking-[-0.015em] text-[#222] sm:text-[1.8rem] lg:text-[2rem]">
              KATO members profile form
            </h1>
            <p className="mt-1.5 text-[0.88rem] font-bold italic leading-snug text-[var(--kato-red)] sm:text-[0.95rem]">
              Please fill in the fields below, and our team will connect to
              confirm your booking.
            </p>

            <form
              className="mt-6 space-y-5"
              onSubmit={async (event) => {
                event.preventDefault();
                setSubmitting(true);
                setSubmitError(null);
                const result = await submitDirectoryForm(
                  event.currentTarget,
                  "KATO Members Profile Form",
                  "New KATO Member Profile Submission",
                );
                setSubmitting(false);
                if (result.ok) {
                  setSubmitted(true);
                } else {
                  setSubmitError(
                    result.error ||
                      "Unable to send submission. Please try again.",
                  );
                }
              }}
            >
              <div className="max-w-[36.5rem] space-y-5">
              <div>
                <label
                  htmlFor="business-name"
                  className="block text-[0.82rem] font-normal text-[#222] sm:text-[0.86rem]"
                >
                  Business Name
                </label>
                <input
                  id="business-name"
                  name="businessName"
                  type="text"
                  required
                  placeholder="Business Name*"
                  className="mt-1.5 h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
              </div>

              <div>
                <label
                  htmlFor="member-number"
                  className="block text-[0.82rem] font-normal text-[#222] sm:text-[0.86rem]"
                >
                  KATO Member number
                </label>
                <input
                  id="member-number"
                  name="memberNumber"
                  type="text"
                  required
                  placeholder="Member Number*"
                  className="mt-1.5 h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
              </div>

              <fieldset>
                <legend className="text-[0.82rem] font-normal text-[#222] sm:text-[0.86rem]">
                  Membership Category:
                  <span className="ml-0.5 text-[var(--kato-red)]">*</span>
                </legend>
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {membershipCategories.map((category) => (
                    <label
                      key={category}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[0.76rem] text-[#222] sm:text-[0.8rem]"
                    >
                      <input
                        type="checkbox"
                        name="membershipCategory"
                        value={category}
                        checked={selectedCategories.includes(category)}
                        onChange={() =>
                          toggleValue(
                            category,
                            selectedCategories,
                            setSelectedCategories,
                          )
                        }
                        className="h-3.5 w-3.5 rounded-[2px] border border-[#999] bg-white accent-[var(--kato-green)]"
                      />
                      <span>{category}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-[0.82rem] font-normal text-[#222] sm:text-[0.86rem]">
                  Business Segment:
                </legend>
                <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {businessSegments.map((segment) => (
                    <label
                      key={segment}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[0.76rem] text-[#222] sm:text-[0.8rem]"
                    >
                      <input
                        type="checkbox"
                        name="businessSegment"
                        value={segment}
                        checked={selectedSegments.includes(segment)}
                        onChange={() =>
                          toggleValue(
                            segment,
                            selectedSegments,
                            setSelectedSegments,
                          )
                        }
                        className="h-3.5 w-3.5 rounded-[2px] border border-[#999] bg-white accent-[var(--kato-green)]"
                      />
                      <span>{segment}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-3.5">
                <legend className="text-[0.82rem] font-normal text-[#222] sm:text-[0.86rem]">
                  Contact Details
                </legend>
                <input
                  id="first-name"
                  name="firstName"
                  type="text"
                  required
                  aria-label="First Name"
                  placeholder="First Name*"
                  className="h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
                <input
                  id="last-name"
                  name="lastName"
                  type="text"
                  required
                  aria-label="Last Name"
                  placeholder="Last Name*"
                  className="h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  aria-label="Email"
                  placeholder="Email*"
                  className="h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  aria-label="Phone"
                  placeholder="Phone*"
                  className="h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
              </fieldset>

              <fieldset className="space-y-3.5">
                <legend className="text-[0.82rem] font-normal text-[#222] sm:text-[0.86rem]">
                  Address
                </legend>
                <input
                  id="address-line-1"
                  name="addressLine1"
                  type="text"
                  required
                  aria-label="Address Line 1"
                  placeholder="Address Line 1*"
                  className="h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
                <input
                  id="district-region"
                  name="districtOrRegion"
                  type="text"
                  required
                  aria-label="District or Region"
                  placeholder="District or Region*"
                  className="h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
              </fieldset>

              <fieldset>
                <legend className="text-[0.82rem] font-normal text-[#222] sm:text-[0.86rem]">
                  Social Media
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                  {[
                    { id: "facebook-url", name: "facebookUrl", label: "Facebook URL" },
                    { id: "instagram-url", name: "instagramUrl", label: "Instagram URL" },
                    { id: "twitter-url", name: "twitterUrl", label: "X (Twitter) URL" },
                    { id: "tiktok-url", name: "tiktokUrl", label: "Tik Tok URL" },
                    { id: "linkedin-url", name: "linkedinUrl", label: "LinkedIn URL" },
                    { id: "youtube-url", name: "youtubeUrl", label: "Youtube URL" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        className="block text-[0.74rem] font-bold text-[#222] sm:text-[0.76rem]"
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        name={field.name}
                        type="url"
                        placeholder="https://"
                        className="mt-1 h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                      />
                    </div>
                  ))}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="profile-description"
                  className="block text-[0.82rem] font-normal text-[#222] sm:text-[0.86rem]"
                >
                  Description
                </label>
                <textarea
                  id="profile-description"
                  name="description"
                  rows={5}
                  placeholder="This will be used for your profile"
                  className="mt-2 w-full resize-y border border-[#9e9e9e] bg-white p-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#444] focus:border-[#333]"
                />
              </div>

              <div className="w-full sm:w-[calc(50%-0.5rem)]">
                <label
                  htmlFor="book-now-url"
                  className="block text-[0.74rem] font-bold text-[#222] sm:text-[0.76rem]"
                >
                  Book Now URL
                </label>
                <input
                  id="book-now-url"
                  name="bookNowUrl"
                  type="url"
                  placeholder="https://"
                  className="mt-1 h-9 w-full border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
              </div>
              </div>

              <div className="pt-1">
                <h2 className="text-[0.82rem] font-bold text-[#222] sm:text-[0.86rem]">
                  Business Images
                </h2>
                <p className="mt-1.5 text-[0.74rem] leading-[1.45] text-[#222] sm:text-[0.78rem]">
                  6 MB Max File Size, no HEIC or TIFF files please. Please name
                  each image with photo credit and a descriptive title before
                  uploading.
                  <br />
                  EX: descriptive-title_photographer-name
                </p>
              </div>

              <div>
                <label
                  htmlFor="photo-download-link"
                  className="block text-[0.82rem] font-bold text-[#222] sm:text-[0.86rem]"
                >
                  Photo Download Link:
                </label>
                <p className="mt-1 text-[0.74rem] text-[#222] sm:text-[0.78rem]">
                  Include a link where we can download your photos, logos and
                  artworks
                </p>
                <input
                  id="photo-download-link"
                  name="photoDownloadLink"
                  type="url"
                  placeholder="https://"
                  className="mt-1.5 h-9 w-full max-w-[17.75rem] border border-[#9e9e9e] bg-white px-3 text-[0.8rem] text-[#111] outline-none transition placeholder:text-[#666] focus:border-[#333]"
                />
              </div>

              <div className="space-y-2.5 text-[0.68rem] leading-[1.45] text-[#222] sm:max-w-[44rem] sm:text-[0.71rem]">
                <p className="italic">
                  <strong className="font-bold">Terms &amp; Conditions:</strong>{" "}
                  For good and valuable consideration, the receipt of which is
                  hereby acknowledged, Partner (&ldquo;Licensor&rdquo;) hereby
                  grants a perpetual, worldwide, irrevocable, full-paid up
                  license to display, reproduce, create derivative works of and
                  distribute the images and/or videos identified in the
                  attachment to this document (such images and/or videos,
                  adverts collectively, (&ldquo;Content&rdquo;) to CMG Africa
                  including its affiliates, subsidiaries, agents and partners
                  (collectively, &ldquo;CMG Africa&rdquo;) for the purpose of
                  promoting CMG Africa, its properties, brands, services, and
                  corporate initiatives (&ldquo;Licensed purposes&rdquo;) in any
                  medium now known and hereafter invented, including but not
                  limited to on social media and websites.
                </p>

                <p className="pt-1">Licensor represents and warrants that:</p>

                <p>
                  1) Either (a) Licensor is the owner of the copyright in the
                  Content or (b) the owner of the copyright in the Content has
                  authorized Licensor to grant the rights to use the Content as
                  set forth in this License;
                </p>
                <p>
                  2) Licensor has obtained all copyright licenses, including any
                  licenses or permissions for music embedded in videos, model
                  releases, property releases, and any other licenses or
                  permissions (collectively, &ldquo;Usage Rights&rdquo;)
                  required for CMG Africa to lawfully use the Content as
                  permitted in this License;
                </p>
                <p>
                  3) Licensor has and will retain the proper written
                  documentation of all Usage Rights required for KATO Kenya and
                  CMG Africa to lawfully use the Content for the Licensed
                  Purposes;
                </p>
                <p>
                  4) Licensor will indemnify, defend (if required by CMG Africa
                  and counsel reasonably acceptable to CMG Africa), and hold CMG
                  Africa harmless from all costs, damages and awards, including
                  attorneys&rsquo; fees and costs, arising out of or relating to
                  any claims that CMG Africa&rsquo;s use of the Content for the
                  Licensed Purposes infringes on the right of any other person
                  or entity; and
                </p>
                <p>
                  5) Licensor has duly authorized the signatory below to execute
                  this License on the Licensor&rsquo;s behalf.
                </p>
              </div>

              <fieldset className="pt-3">
                <legend className="text-[1.25rem] font-normal tracking-[-0.01em] text-[var(--kato-cmg)] sm:text-[1.45rem]">
                  Choose Your Preferred Profile Size:
                  <span className="text-[#111]">*</span>
                </legend>

                <div className="mt-4 grid max-w-[35rem] grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
                  {profileSizes.map((option) => {
                    const checked = selectedSizes.includes(option.id);
                    return (
                      <label
                        key={option.id}
                        className="group flex cursor-pointer flex-col gap-2.5"
                      >
                        <span className="inline-flex items-center gap-2 text-[0.82rem] font-bold text-[#1a1a1a] sm:text-[0.86rem]">
                          <input
                            type="checkbox"
                            name="profileSize"
                            value={option.id}
                            checked={checked}
                            onChange={() =>
                              toggleValue(
                                option.id,
                                selectedSizes,
                                setSelectedSizes,
                              )
                            }
                            className="h-3.5 w-3.5 rounded-[2px] border border-[#999] bg-white accent-[var(--kato-magenta)]"
                          />
                          <span>{option.id}</span>
                        </span>

                        {/* Open magazine spread diagram */}
                        <div
                          className={`relative grid aspect-[1.26/1] w-full max-w-[14.5rem] grid-cols-2 border bg-[#ececec] p-[4px] shadow-[0_3px_10px_rgba(0,0,0,0.18)] transition ${
                            checked
                              ? "border-[var(--kato-magenta)] ring-2 ring-[var(--kato-magenta)]/30"
                              : "border-[#cfcfcf] group-hover:border-[#999]"
                          }`}
                        >
                          {/* Left page */}
                          <div className="relative overflow-hidden bg-gradient-to-r from-[#d2d2d2] via-[#eaeaea] to-[#d9d9d9]">
                            {option.fill === "double" ? (
                              <div className="h-full w-full bg-gradient-to-b from-[#ff0090] via-[#d20075] to-[#7a0045]" />
                            ) : null}
                            {option.fill === "half" ? (
                              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-[#ff0090] via-[#d20075] to-[#7a0045]" />
                            ) : null}
                            {option.fill === "quarter" ? (
                              <div className="absolute bottom-0 left-0 h-1/2 w-1/2 bg-gradient-to-b from-[#ff0090] via-[#d20075] to-[#7a0045]" />
                            ) : null}
                            <div className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-black/25 to-transparent" />
                          </div>

                          {/* Right page */}
                          <div className="relative overflow-hidden border-l border-black/15 bg-gradient-to-r from-[#d9d9d9] via-[#f1f1f1] to-[#e2e2e2]">
                            {option.fill === "double" ||
                            option.fill === "full" ? (
                              <div className="h-full w-full bg-gradient-to-b from-[#ff0090] via-[#d20075] to-[#7a0045]" />
                            ) : null}
                            <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/25 to-transparent" />
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>

                <label className="mt-7 inline-flex cursor-pointer items-center gap-2 text-[0.82rem] font-medium text-[#1a1a1a] sm:text-[0.86rem]">
                  <input
                    type="checkbox"
                    name="profileSize"
                    value="Listing (FREE)"
                    checked={selectedSizes.includes("Listing (FREE)")}
                    onChange={() =>
                      toggleValue(
                        "Listing (FREE)",
                        selectedSizes,
                        setSelectedSizes,
                      )
                    }
                    className="h-3.5 w-3.5 rounded-[2px] border border-[#999] bg-white accent-[var(--kato-magenta)]"
                  />
                  <span>Listing (FREE)</span>
                </label>
              </fieldset>

              <fieldset className="pt-4">
                <legend className="text-[1.15rem] font-normal tracking-[-0.01em] text-[#1a1a1a] sm:text-[1.3rem]">
                  Premium Advertisement Placement
                </legend>
                <div className="mt-4 grid max-w-[40rem] grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
                  {premiumPlacements.map((placement) => (
                    <label
                      key={placement}
                      className="inline-flex cursor-pointer items-center gap-2 text-[0.74rem] font-normal leading-snug text-[#d93829] sm:text-[0.78rem]"
                    >
                      <input
                        type="checkbox"
                        name="premiumPlacement"
                        value={placement}
                        checked={selectedPlacements.includes(placement)}
                        onChange={() =>
                          toggleValue(
                            placement,
                            selectedPlacements,
                            setSelectedPlacements,
                          )
                        }
                        className="h-3.5 w-3.5 shrink-0 rounded-[2px] border border-[#999] bg-white accent-[#d93829]"
                      />
                      <span>{placement}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="pt-2">
                <legend className="text-[0.82rem] font-normal text-[#1a1a1a] sm:text-[0.86rem]">
                  How would you like to pay:*
                </legend>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {paymentMethods.map((method) => (
                    <label
                      key={method}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[0.76rem] text-[#222] sm:text-[0.8rem]"
                    >
                      <input
                        type="checkbox"
                        name="paymentMethod"
                        value={method}
                        checked={selectedPayments.includes(method)}
                        onChange={() =>
                          toggleValue(
                            method,
                            selectedPayments,
                            setSelectedPayments,
                          )
                        }
                        className="h-3.5 w-3.5 rounded-[2px] border border-[#999] bg-white accent-[#e64431]"
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-10 items-center justify-center rounded-[2px] bg-[#e64431] px-8 text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-white transition hover:bg-[#cf3927] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "SUBMITTING..." : "SUBMIT"}
                </button>
                {submitted ? (
                  <p className="mt-3 text-[0.82rem] font-medium text-[var(--kato-stats)]">
                    Thank you! Your KATO member profile submission has been
                    received and our team will connect to confirm your booking.
                  </p>
                ) : null}
                {submitError ? (
                  <p className="mt-3 text-[0.82rem] font-medium text-[var(--kato-red)]">
                    {submitError}
                  </p>
                ) : null}
              </div>

              <div className="pt-5 text-[0.72rem] leading-[1.6] text-[#222] sm:text-[0.75rem]">
                <p className="font-bold text-[#1a1a1a]">Terms</p>
                <ul className="mt-1 list-none space-y-0.5">
                  <li>
                    - Advertisers are responsible for content, including image
                    rights and image quality.
                  </li>
                  <li>
                    - Publisher reserves the right to withhold any advertising
                    for any account with an outstanding invoice at the time of
                    publication.
                  </li>
                  <li>- This order constitutes a contractual agreement.</li>
                  <li>
                    - This contract constitutes acknowledgement of your order.
                  </li>
                </ul>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
