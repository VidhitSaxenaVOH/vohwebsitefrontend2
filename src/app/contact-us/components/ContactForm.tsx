"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Handshake, User, Mail, Phone, Building2, Briefcase, CheckCircle2, X, Sparkles } from "lucide-react";
import { useCollaborationTypes } from "@/hooks/useCollaborationTypes";
import { collaborationSubmissionApi } from "@/services/api/collaborationSubmission.api";

export default function ContactUsForm() {
  const { types, loading } = useCollaborationTypes();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    company: "",
    designation: "",
   collaborationTypes: [] as number[],
    otherDetails: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Mobile validation (10 digits)
    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }
    if (formData.collaborationTypes.length === 0) {
  setError("Please select at least one collaboration type");
  return;
}

    try {
      setSubmitting(true);
      setError("");

      await collaborationSubmissionApi.createCollaboration({
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.mobile,
        company_name: formData.company,
        designation: formData.designation,
        collaboration_type_ids: formData.collaborationTypes,
        other_details: formData.otherDetails || "",
      });

      // Show success modal
      setShowSuccessModal(true);

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        mobile: "",
        company: "",
        designation: "",
        collaborationTypes: [],
        otherDetails: "",
      });
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleCollaborationType = (id: number) => {
  setFormData((prev) => {
    const exists = prev.collaborationTypes.includes(id);

    return {
      ...prev,
      collaborationTypes: exists
        ? prev.collaborationTypes.filter((t) => t !== id)
        : [...prev.collaborationTypes, id],
    };
  });

  if (error) setError("");
};

  return (
    <>
      <div className="w-full max-w-md md:max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#00A7B5] via-[#1BC0A8] to-[#00A7B5]" />
        
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#00A7B5]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#1BC0A8]/5 rounded-full blur-3xl" />

        {/* Heading */}
        <div className="text-center mb-8 relative">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#00A7B5] to-[#1BC0A8] rounded-2xl mb-4 shadow-lg">
            <Handshake className="text-white" size={32} />
          </div>
          <h2
            className="text-3xl font-bold text-gray-800 mb-2"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Let&apos;s Collaborate
          </h2>
          <p className="text-sm text-gray-500">
            Partner with us to transform healthcare innovation
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Row 1: Full Name + Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField
              icon={<User size={18} />}
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe"
            />
            <InputField
              icon={<Mail size={18} />}
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
          </div>

          {/* Row 2: Mobile + Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField
              icon={<Phone size={18} />}
              label="Mobile Number"
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength={10}
              inputMode="numeric"
              placeholder="9876543210"
            />
            <InputField
              icon={<Building2 size={18} />}
              label="Company Name"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your Company"
            />
          </div>

          {/* Row 3: Designation full width */}
          <InputField
            icon={<Briefcase size={18} />}
            label="Designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="Your Role"
          />

          <div>
  <label
    className="block text-sm font-semibold text-gray-700 mb-3"
    style={{ fontFamily: "var(--font-poppins)" }}
  >
    Collaboration Type
  </label>

  <div className="flex flex-wrap gap-2">
    {types.map((type) => {
      const selected = formData.collaborationTypes.includes(type.id);

      return (
        <button
          type="button"
          key={type.id}
          onClick={() => toggleCollaborationType(type.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
            ${
              selected
                ? "bg-gradient-to-r from-[#00A7B5] to-[#1BC0A8] text-white border-transparent shadow-md scale-105"
                : "bg-gray-50 text-gray-700 border-gray-200 hover:border-[#00A7B5] hover:text-[#00A7B5]"
            }`}
        >
          {type.name}
        </button>
      );
    })}
  </div>

  {formData.collaborationTypes.length === 0 && (
    <p className="text-xs text-red-500 mt-2">
      Please select at least one collaboration type
    </p>
  )}
</div>
             




          {/* Show Other Details If Selected */}
          {types
  .filter(t => formData.collaborationTypes.includes(t.id))
  .some(t => t.name === "Other") && (
    <div className="animate-[slideDown_0.3s_ease-out]">
      <InputField
        icon={<Sparkles size={18} />}
        label="Please Specify"
        name="otherDetails"
        value={formData.otherDetails}
        onChange={handleChange}
        placeholder="Tell us more..."
      />
    </div>
)}


          {/* Terms */}
          <div className="flex items-start gap-3 text-sm text-gray-600 bg-gray-50 p-4 rounded-xl">
            <input
              type="checkbox"
              required
              className="mt-0.5 w-4 h-4 accent-[#00A7B5] cursor-pointer rounded"
            />
            <p className="leading-relaxed">
              I agree to the{" "}
              <Link href="/terms" className="text-[#00A7B5] font-semibold hover:underline">
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-[#00A7B5] font-semibold hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm border-2 border-red-200 flex items-start gap-3 animate-[shake_0.3s_ease-out]">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-gradient-to-r from-[#00A7B5] to-[#1BC0A8] 
            text-white font-bold text-base rounded-xl 
            transition-all duration-300 
            shadow-lg hover:shadow-2xl 
            hover:scale-[1.02] active:scale-[0.98]
            disabled:opacity-70 disabled:cursor-not-allowed
            disabled:hover:scale-100
            relative overflow-hidden group"
          >
            <span className="relative flex items-center justify-center gap-2">
              {submitting ? (
                <>
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  Submit 
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </span>
          </button>
        </form>
      </div>

      {/* Success Modal */}
      <SuccessModal 
        isOpen={showSuccessModal} 
        onClose={() => setShowSuccessModal(false)} 
      />
    </>
  );
}

/* ------------------ Reusable Input Field ------------------ */

interface InputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  icon: React.ReactNode;
  pattern?: string;
  maxLength?: number;
  inputMode?: string;
  placeholder?: string;
}

function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
  icon,
  pattern,
  maxLength,
  inputMode,
  placeholder,
}: InputProps) {
  return (
    <div className="relative group">
      <label
        className="block text-sm font-semibold text-gray-700 mb-2"
        style={{ fontFamily: "var(--font-poppins)" }}
      >
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00A7B5] transition-colors">
          {icon}
        </span>

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required
          pattern={pattern}
          maxLength={maxLength}
          inputMode={inputMode as any}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 
          focus:bg-white border-2 border-gray-200 
          focus:border-[#00A7B5] 
          focus:ring-4 focus:ring-[#00A7B5]/10 
          outline-none transition-all duration-300
          placeholder:text-gray-400"
        />
      </div>
    </div>
  );
}

/* ------------------ Success Modal ------------------ */

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative animate-[scaleIn_0.3s_ease-out]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-green-400/20 rounded-full animate-ping" />
            <div className="relative w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
              <CheckCircle2 className="text-white" size={48} />
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
            Request Submitted!
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Thank you for your interest in collaborating with us. Our team will review your request and get back to you within <strong>24-48 hours</strong>.
          </p>
        </div>

        {/* What's Next */}
        <div className="bg-gradient-to-br from-[#00A7B5]/5 to-[#1BC0A8]/5 rounded-2xl p-6 mb-6">
          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Sparkles size={18} className="text-[#00A7B5]" />
            What&apos;s Next?
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-[#00A7B5] font-bold">1.</span>
              <span>Our team will review your collaboration request</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00A7B5] font-bold">2.</span>
              <span>We&apos;ll reach out via email with next steps</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00A7B5] font-bold">3.</span>
              <span>Schedule a meeting to discuss opportunities</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
          <Link
            href="/"
            className="flex-1 py-3 bg-gradient-to-r from-[#00A7B5] to-[#1BC0A8] text-white font-semibold rounded-xl hover:shadow-lg transition-all text-center"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}