"use client";

import { useState , useRef} from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Upload,
  FileText,
  CheckCircle2,
  X,
} from "lucide-react";
import { submitStoryApi } from "@/services/api/submitStory.api";

export default function SubmissionForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    designation: "",
    description: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
const [agreed, setAgreed] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!/^[0-9]{10}$/.test(formData.phone)) {
    setError("Please enter a valid 10-digit phone number");
    return;
  }

  try {
    setSubmitting(true);
    setError("");

    const formPayload = new FormData();

    formPayload.append("name", formData.name);
    formPayload.append("mobile", formData.phone);
    formPayload.append("email", formData.email);
    formPayload.append("designation", formData.designation);
    formPayload.append("company_name", formData.company);
    formPayload.append("description", formData.description);

    if (file) {
      formPayload.append("file", file); // must match multer field name
    }

    await submitStoryApi.createStory(formPayload);

    setShowSuccess(true);

    setFormData({
      name: "",
      phone: "",
      email: "",
      company: "",
      designation: "",
      description: "",
    });

    setFile(null);
setAgreed(false);

if (fileInputRef.current) {
  fileInputRef.current.value = "";
}


  } catch (err: any) {
    setError(err.message || "Something went wrong.");
  } finally {
    setSubmitting(false);
  }
};



  return (
    <>
      {/* Full-page centered container */}
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-50 px-4 py-12">
        
        <div className="w-full max-w-md md:max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 relative overflow-hidden">

          {/* Gradient Top */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#00A7B5] via-[#1BC0A8] to-[#00A7B5]" />

          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Submit Your Application
            </h2>
            <p className="text-sm text-gray-500">
              Fill the form below and we&apos;ll get back to you soon
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Row 1: Name + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField icon={<User size={18} />} label="Name" name="name" value={formData.name} onChange={handleChange} />
              <InputField icon={<Phone size={18} />} label="Phone" name="phone" value={formData.phone} onChange={handleChange} pattern="[0-9]{10}" maxLength={10} inputMode="numeric" />
            </div>

            {/* Row 2: Email + Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField icon={<Mail size={18} />} label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
              <InputField icon={<Building2 size={18} />} label="Company Name" name="company" value={formData.company} onChange={handleChange} />
            </div>

            {/* Row 3: Designation full width */}
            <InputField icon={<Briefcase size={18} />} label="Designation" name="designation" value={formData.designation} onChange={handleChange} />

            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Upload File
              </label>
              <div className="relative">
                <Upload size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                <input
  ref={fileInputRef}
  type="file"
  onChange={handleFileChange}
  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-2 border-gray-200 focus:border-[#00A7B5] focus:ring-4 focus:ring-[#00A7B5]/10 outline-none transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#00A7B5]/10 file:text-[#00A7B5] hover:file:bg-[#00A7B5]/20 cursor-pointer"
/>

              </div>
              {file && (
                <p className="text-xs text-gray-600 mt-2 flex items-center gap-2">
                  <FileText size={14} className="text-[#00A7B5]" />
                  {file.name}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                required
                className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border-2 border-gray-200 focus:border-[#00A7B5] focus:ring-4 focus:ring-[#00A7B5]/10 outline-none transition-all duration-300 resize-none"
                placeholder="Tell us more..."
              />
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3 text-sm text-gray-600 bg-gray-50 p-4 rounded-xl">
              <input
  type="checkbox"
  required
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
  className="mt-1 w-4 h-4 accent-[#00A7B5] cursor-pointer"
/>
              <p>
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

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm flex items-start gap-2">
                <X size={18} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-gradient-to-r from-[#00A7B5] to-[#1BC0A8] text-white font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>

      </div>

      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </>
  );
}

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
}: InputProps) {
  return (
    <div className="relative group">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00A7B5] transition-colors pointer-events-none z-10">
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
          className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 
          focus:bg-white border-2 border-gray-200 
          focus:border-[#00A7B5] 
          focus:ring-4 focus:ring-[#00A7B5]/10 
          outline-none transition-all duration-300"
        />
      </div>
    </div>
  );
}

function SuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl animate-in zoom-in duration-300">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 size={32} className="text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Success!
          </h3>
          <p className="text-gray-600 mb-6">
            Your application has been submitted successfully. We&apos;ll get back to you soon.
          </p>
          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-[#00A7B5] to-[#1BC0A8] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}