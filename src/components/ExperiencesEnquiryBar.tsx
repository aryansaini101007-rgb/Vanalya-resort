"use client";

import { useState } from "react";
import { useReservation } from "@/components/reservation/useReservation";

const EXPERIENCE_OPTIONS = [
  "Seasonal Waterfall Access",
  "Rajaji National Park Safari",
  "Birdwatching",
  "Nature Walks",
  "Forest Dining",
  "Poolside Relaxation",
] as const;

export function ExperiencesEnquiryBar() {
  const { openReservation } = useReservation();
  const [selectedExperience, setSelectedExperience] = useState("");

  const handleEnquire = () => {
    openReservation(
      selectedExperience
        ? { experienceInterest: selectedExperience }
        : undefined
    );
  };

  return (
    <div className="bg-parchment border border-charcoal/12 p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="space-y-3 max-w-xl">
        <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
          Make the Most of Your Stay
        </h2>
        <p className="text-sm text-earth leading-relaxed">
          Share your dates and the experiences you’d love. We’ll help you plan
          your time at Vanalya.
        </p>
        <p className="text-xs text-earth/85 leading-relaxed pt-1">
          Outdoor activities depend on weather and access. Wildlife sightings
          are not guaranteed. Ask us about inclusions and charges.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end gap-3.5 lg:shrink-0">
        <div className="w-full sm:w-64">
          <label
            htmlFor="exp-interest-select"
            className="block text-[11px] font-medium tracking-[0.12em] uppercase text-walnut mb-1.5"
          >
            Experience interest{" "}
            <span className="normal-case tracking-normal font-normal text-earth">
              (optional)
            </span>
          </label>
          <select
            id="exp-interest-select"
            value={selectedExperience}
            onChange={(e) => setSelectedExperience(e.target.value)}
            className="w-full rounded-full border border-charcoal/25 bg-ivory px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none transition-colors"
          >
            <option value="">Any experience</option>
            {EXPERIENCE_OPTIONS.map((exp) => (
              <option key={exp} value={exp}>
                {exp}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleEnquire}
          className="inline-flex items-center justify-center rounded-full bg-forest text-ivory px-7 py-3.5 text-sm font-medium hover:bg-pine transition-colors shrink-0"
        >
          Enquire About Experiences
        </button>
      </div>
    </div>
  );
}
