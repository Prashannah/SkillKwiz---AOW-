"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";
import { useAppModals } from "@/components/app-modals-provider";

export default function ServicesPage() {
  const { openThankYou } = useAppModals();

  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );

  // Registration success states
  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  // Screen states
  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);

    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
    openThankYou({
      title: "Thank You!",
      message:
        "Your employee registration has been completed. Continue to schedule your secure center assessment.",
      actionLabel: "Continue",
    });
  };

  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
    openThankYou({
      title: "Thank You!",
      message:
        "Your employer registration has been completed. You can now access your profile, assessment requests, and candidate reports.",
      actionLabel: "Continue",
    });
  };

  const continueToEmployeeAssessment = () => {
    setEmployeeRegistrationSuccess(false);
    setEmployeeScreen("assessment");
  };

  const continueToEmployerProfile = () => {
    setEmployerRegistrationSuccess(false);
    setEmployerScreen("profile");
  };

  return (
    <div className="min-h-screen bg-[#050e2d] relative overflow-x-clip">
      {/* Real existing plexus background image */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/servicespage/services-bg.png"
          alt=""
          fill
          priority
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-[#050e2d]/35" />
      </div>

      <div className="relative z-10 pt-24 md:pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-5xl">
          {!isLoggedIn ? (
            <div className="bg-gradient-to-br from-[#2d4175]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-sm max-w-md mx-auto shadow-2xl border border-white/15">
              <LoginForm onLogin={handleLogin} />
            </div>
          ) : (
            <>
              {userType === "employee" && employeeScreen === "assessment" && (
                <button
                  type="button"
                  onClick={() => setEmployeeScreen("registration")}
                  className="inline-flex items-center gap-1 text-white hover:text-[#c3dfff] mb-4 text-sm font-medium"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back to Registration
                </button>
              )}

              {userType === "employee" ? (
                <div className="bg-gradient-to-br from-[#2d4175]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl border border-white/15">
                  {employeeRegistrationSuccess ? (
                    <SuccessMessage
                      title="Registration Successful!"
                      message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
                      buttonText="Continue to Assessment"
                      onContinue={continueToEmployeeAssessment}
                    />
                  ) : employeeScreen === "registration" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                    />
                  ) : (
                    <ScheduleAssessment />
                  )}
                </div>
              ) : (
                <>
                  {employerRegistrationSuccess ? (
                    <div className="bg-gradient-to-br from-[#2d4175]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl border border-white/15">
                      <SuccessMessage
                        title="Registration Successful!"
                        message="Your employer account has been created successfully. You can now access all employer features."
                        buttonText="Continue to Profile"
                        onContinue={continueToEmployerProfile}
                      />
                    </div>
                  ) : employerScreen === "registration" ? (
                    <div className="bg-gradient-to-br from-[#2d4175]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl border border-white/15">
                      <EmployerRegistration
                        onSubmit={handleEmployerRegistrationComplete}
                      />
                    </div>
                  ) : (
                    <>
                      {/* Employer Navigation Tabs */}
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-1 mb-5 overflow-x-auto">
                        <div className="flex sm:grid sm:grid-cols-3 gap-1 min-w-max sm:min-w-0">
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("profile")}
                            className={`min-h-[44px] py-2.5 px-4 text-center text-white text-sm sm:text-base font-medium rounded-lg transition-colors whitespace-nowrap ${
                              employerScreen === "profile"
                                ? "bg-[#00418d] shadow"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Profile
                          </button>
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("assessment")}
                            className={`min-h-[44px] py-2.5 px-4 text-center text-white text-sm sm:text-base font-medium rounded-lg transition-colors whitespace-nowrap ${
                              employerScreen === "assessment"
                                ? "bg-[#00418d] shadow"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Assessment Request
                          </button>
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("candidates")}
                            className={`min-h-[44px] py-2.5 px-4 text-center text-white text-sm sm:text-base font-medium rounded-lg transition-colors whitespace-nowrap ${
                              employerScreen === "candidates"
                                ? "bg-[#00418d] shadow"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Candidate List
                          </button>
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-[#2d4175]/95 to-[#4f6493]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl border border-white/15">
                        {employerScreen === "profile" && <EmployerProfile />}
                        {employerScreen === "assessment" && (
                          <EmployerAssessmentRequest />
                        )}
                        {employerScreen === "candidates" && (
                          <EmployerCandidateList />
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
