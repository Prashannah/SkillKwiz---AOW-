"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAppModals } from "@/components/app-modals-provider";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const { openSignup, triggerDownload } = useAppModals();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">Login</h1>
      <p className="text-center text-blue-100 mb-6 text-sm">
        Sign in to access your SkillKwiz portal
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center py-2.5 px-4 rounded-lg text-sm font-medium text-white transition-all ${
              userType === "employee"
                ? "bg-[#00418d] ring-2 ring-[#48caed]"
                : "bg-white/15 hover:bg-white/25"
            }`}
          >
            Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center py-2.5 px-4 rounded-lg text-sm font-medium text-white transition-all ${
              userType === "employer"
                ? "bg-[#00418d] ring-2 ring-[#48caed]"
                : "bg-white/15 hover:bg-white/25"
            }`}
          >
            Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-1.5 text-sm font-medium">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-4 h-4 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#1f2937] rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="password"
            className="block mb-1.5 text-sm font-medium"
          >
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-4 h-4 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#1f2937] rounded-lg pl-10 pr-10 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 w-11 flex items-center justify-center"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-gray-400" />
              ) : (
                <Eye className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password - wired to dummy info PDF download */}
        <div className="text-right">
          <a
            href="/skillkwiz-sample-info.pdf"
            download="skillkwiz-sample-info.pdf"
            onClick={(e) => {
              e.preventDefault();
              triggerDownload("info", "Password Help Guide");
            }}
            className="text-blue-200 hover:text-white underline underline-offset-2 text-sm"
          >
            Forgot Password?
          </a>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full min-h-[44px] py-2.5 rounded-lg bg-[#f73e5d] hover:bg-[#e03250] text-white font-semibold transition-colors shadow"
        >
          Login
        </button>

        {/* Sign Up Link - opens working Signup modal */}
        <div className="text-center pt-1">
          <p className="text-blue-100 text-sm">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => openSignup(userType)}
              className="text-[#f6c648] hover:underline font-semibold"
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
