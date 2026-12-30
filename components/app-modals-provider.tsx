"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { CheckCircle2, Download, Eye, EyeOff, X } from "lucide-react";

export interface ThankYouOptions {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface AppModalsContextValue {
  openSignup: (defaultRole?: "employee" | "employer") => void;
  openThankYou: (options?: ThankYouOptions) => void;
  triggerDownload: (kind: "info" | "report", label?: string) => void;
}

const AppModalsContext = createContext<AppModalsContextValue | null>(null);

export function useAppModals() {
  const ctx = useContext(AppModalsContext);
  if (!ctx) {
    throw new Error("useAppModals must be used within AppModalsProvider");
  }
  return ctx;
}

const DOWNLOAD_MAP = {
  info: {
    href: "/skillkwiz-sample-info.pdf",
    filename: "skillkwiz-sample-info.pdf",
    defaultLabel: "Sample Info Packet",
  },
  report: {
    href: "/skillkwiz-sample-report.pdf",
    filename: "skillkwiz-sample-report.pdf",
    defaultLabel: "Sample Candidate Report",
  },
} as const;

export function AppModalsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [signupOpen, setSignupOpen] = useState(false);
  const [role, setRole] = useState<"employee" | "employer">("employee");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [thankYouOpen, setThankYouOpen] = useState(false);
  const [thankYouData, setThankYouData] = useState<Required<
    Pick<ThankYouOptions, "title" | "message" | "actionLabel">
  > & { onAction?: () => void }>({
    title: "Thank You!",
    message:
      "Your submission has been received. Our team at SkillKwiz will be in touch shortly.",
    actionLabel: "Done",
  });

  const [toastText, setToastText] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const signupNameInputRef = useRef<HTMLInputElement>(null);
  const thankYouCloseBtnRef = useRef<HTMLButtonElement>(null);

  const showToast = useCallback((msg: string) => {
    setToastText(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastText(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const triggerDownload = useCallback(
    (kind: "info" | "report", label?: string) => {
      const cfg = DOWNLOAD_MAP[kind];
      const anchor = document.createElement("a");
      anchor.href = cfg.href;
      anchor.download = cfg.filename;
      anchor.rel = "noopener";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      showToast(`Downloading ${label || cfg.defaultLabel} (PDF)...`);
    },
    [showToast]
  );

  const openSignup = useCallback((defaultRole: "employee" | "employer" = "employee") => {
    setRole(defaultRole);
    setFormError(null);
    setSignupOpen(true);
  }, []);

  const closeSignup = useCallback(() => {
    setSignupOpen(false);
    setFormError(null);
  }, []);

  const openThankYou = useCallback((options?: ThankYouOptions) => {
    setThankYouData({
      title: options?.title || "Thank You!",
      message:
        options?.message ||
        "Your submission has been received successfully. Thank you for choosing SkillKwiz.",
      actionLabel: options?.actionLabel || "Continue",
      onAction: options?.onAction,
    });
    setThankYouOpen(true);
  }, []);

  const closeThankYou = useCallback(() => {
    const callback = thankYouData.onAction;
    setThankYouOpen(false);
    if (callback) {
      callback();
    }
  }, [thankYouData]);

  // Body scroll lock & ESC key handling
  useEffect(() => {
    const anyOpen = signupOpen || thankYouOpen;
    if (!anyOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (thankYouOpen) {
          setThankYouOpen(false);
        } else if (signupOpen) {
          setSignupOpen(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [signupOpen, thankYouOpen]);

  // Focus management
  useEffect(() => {
    if (signupOpen) {
      const id = setTimeout(() => signupNameInputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
  }, [signupOpen]);

  useEffect(() => {
    if (thankYouOpen) {
      const id = setTimeout(() => thankYouCloseBtnRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
  }, [thankYouOpen]);

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setFormError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (role === "employer" && company.trim().length < 2) {
      setFormError("Please enter your company name.");
      return;
    }
    if (password.length < 6) {
      setFormError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    const userRoleLabel = role === "employer" ? "Employer" : "Employee";
    setSignupOpen(false);
    setFormError(null);
    setFullName("");
    setEmail("");
    setCompany("");
    setPassword("");
    setConfirmPassword("");

    openThankYou({
      title: "Thank You for Signing Up!",
      message: `Welcome to SkillKwiz, ${trimmedName}. Your ${userRoleLabel} account request for ${trimmedEmail} has been submitted successfully.`,
      actionLabel: "Got It",
    });
  };

  return (
    <AppModalsContext.Provider
      value={{ openSignup, openThankYou, triggerDownload }}
    >
      {children}

      {/* Signup Modal (z-[100] above header z-50) */}
      {signupOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signup-modal-title"
          onClick={closeSignup}
        >
          <div
            className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#00418d] px-5 sm:px-6 py-4 sm:py-5 text-white flex items-start justify-between gap-2">
              <div>
                <h2 id="signup-modal-title" className="text-lg sm:text-xl font-bold">
                  Create Your SkillKwiz Account
                </h2>
                <p className="text-xs text-blue-100 mt-1">
                  Start verifying skills or hiring top talent with confidence.
                </p>
              </div>
              <button
                type="button"
                onClick={closeSignup}
                className="w-11 h-11 -mr-2 -mt-1 flex items-center justify-center rounded-full text-white/85 hover:text-white hover:bg-white/15 transition-colors shrink-0"
                aria-label="Close signup modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSignupSubmit} className="p-5 sm:p-6 space-y-4">
              {/* Account Role Toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-slate-100">
                <button
                  type="button"
                  onClick={() => setRole("employee")}
                  className={`py-2 text-sm font-medium rounded-md transition-colors ${
                    role === "employee"
                      ? "bg-[#00418d] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Employee
                </button>
                <button
                  type="button"
                  onClick={() => setRole("employer")}
                  className={`py-2 text-sm font-medium rounded-md transition-colors ${
                    role === "employer"
                      ? "bg-[#00418d] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Employer
                </button>
              </div>

              <div>
                <label
                  htmlFor="signup-name"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  ref={signupNameInputRef}
                  id="signup-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
                  required
                />
              </div>

              {role === "employer" && (
                <div>
                  <label
                    htmlFor="signup-company"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Company Name
                  </label>
                  <input
                    id="signup-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Enter your company name"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
                    required
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="signup-password"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 6 chars"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 pr-9 text-sm text-slate-900 focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-2 flex items-center text-slate-400 hover:text-slate-600"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-confirm-password"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="signup-confirm-password"
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00418d] focus:outline-none focus:ring-2 focus:ring-[#00418d]/20"
                    required
                  />
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#d92646] bg-red-50 border border-red-200 rounded-md px-3 py-2"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-[#f73e5d] py-2.5 text-sm font-semibold text-white hover:bg-[#e03250] transition-colors shadow-sm"
              >
                Sign Up
              </button>

              <p className="text-center text-xs text-slate-500">
                By signing up, you agree to review our{" "}
                <a
                  href="/skillkwiz-sample-info.pdf"
                  download="skillkwiz-sample-info.pdf"
                  onClick={() =>
                    showToast("Downloading Sample Info Packet (PDF)...")
                  }
                  className="text-[#00418d] underline hover:text-[#042578]"
                >
                  Terms &amp; Info Packet (PDF)
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Thank You Popup (z-[120] strictly above headers and modals) */}
      {thankYouOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="thank-you-modal-title"
          onClick={closeThankYou}
        >
          <div
            className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-7 text-center shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeThankYou}
              className="absolute right-2 top-2 w-11 h-11 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              aria-label="Close thank you popup"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-9 w-9 text-emerald-600" />
            </div>

            <h2
              id="thank-you-modal-title"
              className="text-2xl font-bold text-[#00418d] mb-2"
            >
              {thankYouData.title}
            </h2>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {thankYouData.message}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                ref={thankYouCloseBtnRef}
                type="button"
                onClick={closeThankYou}
                className="rounded-full bg-[#00418d] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#042578] transition-colors"
              >
                {thankYouData.actionLabel}
              </button>
              <a
                href="/skillkwiz-sample-info.pdf"
                download="skillkwiz-sample-info.pdf"
                onClick={() =>
                  showToast("Downloading Sample Info Packet (PDF)...")
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#00418d] px-5 py-2.5 text-sm font-medium text-[#00418d] hover:bg-blue-50 transition-colors"
              >
                <Download className="h-4 w-4" />
                Info PDF
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Download / Action Toast (z-[130]) */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-4 right-4 sm:left-auto sm:right-5 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-5 z-[130] flex items-center gap-2.5 rounded-xl bg-[#042578] px-4 py-3 text-sm font-medium text-white shadow-xl border border-blue-400/30 sm:max-w-sm"
        >
          <Download className="h-4 w-4 text-[#f6c648] shrink-0" />
          <span className="min-w-0 break-words">{toastText}</span>
        </div>
      )}
    </AppModalsContext.Provider>
  );
}
