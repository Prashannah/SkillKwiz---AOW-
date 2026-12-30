"use client";

import { useState } from "react";
import { Upload } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [resumeName, setResumeName] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  const handleReset = () => {
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setResumeName(null);
    setFormKey((k) => k + 1);
  };

  return (
    <div key={formKey} className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-8">
        Employee Registration
      </h1>

      <div className="space-y-6">
        {/* Name Fields */}
        <div>
          <label className="block mb-2">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-2">Email</label>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              className="flex-1 min-w-0 bg-[#333333] rounded-l px-3 sm:px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              className="shrink-0 whitespace-nowrap min-h-[44px] bg-[#333333] border-l border-white/10 rounded-r px-3 sm:px-4 py-3 text-sm sm:text-base text-white hover:bg-[#444444]"
              onClick={() => setEmailOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {emailOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block mb-2">Phone</label>
          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              className="flex-1 min-w-0 bg-[#333333] rounded-l px-3 sm:px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              className="shrink-0 whitespace-nowrap min-h-[44px] bg-[#333333] border-l border-white/10 rounded-r px-3 sm:px-4 py-3 text-sm sm:text-base text-white hover:bg-[#444444]"
              onClick={() => setPhoneOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {phoneOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-2">Upload Resume</label>
          <label className="w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer">
            <Upload className="w-5 h-5 mr-2" />
            <span>{resumeName || "Upload your Resume"}</span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setResumeName(e.target.files?.[0]?.name ?? null)
              }
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-8">
          <button
            type="button"
            onClick={onNext}
            className="w-full sm:w-auto min-h-[44px] px-10 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-medium hover:opacity-90"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto min-h-[44px] px-10 py-2.5 rounded bg-[#333333] text-white hover:bg-[#444444]"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
