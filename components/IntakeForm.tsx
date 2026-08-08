"use client";

import { useState } from "react";

interface IntakeFormProps {
  onSubmit: (data: IntakeData) => void;
  onClose: () => void;
}

export interface IntakeData {
  name: string;
  email: string;
  phone: string;
  reason: string;
  insurance: string;
}

export default function IntakeForm({ onSubmit, onClose }: IntakeFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const data: IntakeData = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      reason: (form.elements.namedItem("reason") as HTMLTextAreaElement).value,
      insurance: (form.elements.namedItem("insurance") as HTMLInputElement).value,
    };

    await onSubmit(data);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Complete Your Intake
          </h2>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close intake form"
            className="text-gray-400 hover:text-gray-600 text-xl disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        <p className="text-sm text-gray-500 mb-4">
          Fill out this quick form and we will follow up with you shortly.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            aria-label="Full name"
            name="name"
            type="text"
            placeholder="Full name"
            required
            disabled={isSubmitting}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
          <input
            aria-label="Email address"
            name="email"
            type="email"
            placeholder="Email address"
            required
            disabled={isSubmitting}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
          <input
            aria-label="Phone number"
            name="phone"
            type="tel"
            placeholder="Phone number"
            disabled={isSubmitting}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
          <input
            aria-label="Insurance provider"
            name="insurance"
            type="text"
            placeholder="Insurance provider (e.g. Blue Cross)"
            disabled={isSubmitting}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
          <textarea
            aria-label="Reason for visit"
            name="reason"
            placeholder="Reason for visit"
            rows={3}
            required
            disabled={isSubmitting}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            aria-label="Submit intake form"
            className="bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 mt-1 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Submitting...
              </>
            ) : (
              "Submit"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}