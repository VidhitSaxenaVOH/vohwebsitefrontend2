



'use client';

import React, { useState } from 'react';
import { careerApplicationApi } from '@/services/api/careerApplication.api';

interface FormData {
  fullName: string;
  email: string;
  mobile: string;
  currentLocation: string;
  dob: string;
  position: string;
  otherPosition: string;
  totalExpYear: string;
  totalExpMonth: string;
  currentCompany: string;
  currentJobTitle: string;
  currentCtc: string;
  expectedCtc: string;
  noticePeriod: string;
  resume: File | null;
  portfolio: File | null;
  certifications: File | null;
  whyWork: string;
  relevantExp: string;
  fastPaced: string;
  healthcareExp: string;
  consent: boolean;
}

interface FormErrors {
  [key: string]: string;
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const UserIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const EmailIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const PhoneIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const LocationIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const CalendarIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
const BadgeIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2" />
  </svg>
);
const BuildingIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);
const BriefcaseIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const CurrencyIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const ClockIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const FileIcon = () => (
  <svg className="w-4 h-4 shrink-0 text-[#2bb5c8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);
const ChevronIcon = () => (
  <svg className="w-3.5 h-3.5 shrink-0 text-[#2bb5c8] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

// ─── Shared helpers ───────────────────────────────────────────────────────────
const inputBase = 'flex-1 min-w-0 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none';

const fieldBox = (err?: string) =>
  `flex items-center gap-2.5 px-3 sm:px-4 py-2.5 rounded-xl border bg-[#f0f8ff] transition
   focus-within:ring-2 focus-within:ring-[#2bb5c8] focus-within:border-transparent
   ${err ? 'border-red-400' : 'border-[#c8e8f5]'}`;

// ─── Sub-components ───────────────────────────────────────────────────────────
const InputField = ({
  icon,
  error,
  children,
}: {
  icon: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-1">
    <div className={fieldBox(error)}>
      {icon}
      {children}
    </div>
    {error && <p className="text-red-500 text-xs pl-1">{error}</p>}
  </div>
);

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-sm sm:text-base font-semibold text-black uppercase tracking-widest mb-3 mt-5 border-b border-gray-600 pb-2">
    {children}
  </h3>
);

// ─── Main component ───────────────────────────────────────────────────────────
const CareerForm = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '', email: '', mobile: '', currentLocation: '', dob: '',
    position: '', otherPosition: '', totalExpYear: '', totalExpMonth: '',
    currentCompany: '', currentJobTitle: '', currentCtc: '', expectedCtc: '',
    noticePeriod: '', resume: null, portfolio: null, certifications: null,
    whyWork: '', relevantExp: '', fastPaced: '', healthcareExp: '', consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'error' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const positions = [
     'Growth & Collaborations', 'Operations',
    'Digital Marketing', 'Designing and Video Editing',
    'Journalism', 'Delegate Acquisition', 'Other',
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'file') {
      const files = (e.target as HTMLInputElement).files;
      setFormData(prev => ({ ...prev, [name]: files ? files[0] : null }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = (): FormErrors => {
    const e: FormErrors = {};
    if (!formData.fullName.trim())        e.fullName        = 'Full name is required';
    if (!formData.email.trim())           e.email           = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Invalid email format';
    if (!formData.mobile.trim())          e.mobile          = 'Mobile number is required';
    else if (!/^\d{10,15}$/.test(formData.mobile.replace(/\s/g, ''))) e.mobile = 'Enter 10–15 digit number';
    if (!formData.currentLocation.trim()) e.currentLocation = 'Location is required';
    if (!formData.dob)                    e.dob             = 'Date of birth is required';
    if (!formData.position)               e.position        = 'Please select a position';
    else if (formData.position === 'Other' && !formData.otherPosition.trim()) e.otherPosition = 'Please specify';
    if (!formData.totalExpYear && !formData.totalExpMonth) e.totalExpYear = 'Work experience is required';
    if (!formData.currentCompany.trim())  e.currentCompany  = 'Company name is required';
    if (!formData.currentJobTitle.trim()) e.currentJobTitle = 'Job title is required';
    if (!formData.currentCtc.trim())      e.currentCtc      = 'Current CTC is required';
    if (!formData.expectedCtc.trim())     e.expectedCtc     = 'Expected CTC is required';
    if (!formData.noticePeriod)           e.noticePeriod    = 'Please select notice period';
    if (!formData.resume)                 e.resume          = 'Resume is required';
    if (!formData.whyWork.trim())         e.whyWork         = 'Please answer this question';
    if (!formData.relevantExp.trim())     e.relevantExp     = 'Please answer this question';
    if (!formData.fastPaced)              e.fastPaced       = 'Please select an option';
    if (!formData.healthcareExp)          e.healthcareExp   = 'Please select an option';
    if (!formData.consent)                e.consent         = 'You must consent to continue';
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus('error');
      document.querySelector('.text-red-500')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      await careerApplicationApi.submitApplication({
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.mobile,
        current_location: formData.currentLocation,
        date_of_birth: formData.dob,
        position: formData.position,
        other_position: formData.otherPosition || undefined,
        total_experience_years: parseInt(formData.totalExpYear) || 0,
        total_experience_months: parseInt(formData.totalExpMonth) || 0,
        current_company: formData.currentCompany,
        current_job_title: formData.currentJobTitle,
        current_ctc: formData.currentCtc,
        expected_ctc: formData.expectedCtc,
        notice_period: formData.noticePeriod,
        why_work: formData.whyWork,
        relevant_experience: formData.relevantExp,
        comfortable_fast_paced: formData.fastPaced === 'yes',
        has_healthcare_experience: formData.healthcareExp === 'yes',
        consent: formData.consent,
        resume: formData.resume!,
        portfolio: formData.portfolio ?? undefined,
        certifications: formData.certifications ?? undefined,
      });
      // Reset form
      setFormData({
        fullName: '', email: '', mobile: '', currentLocation: '', dob: '',
        position: '', otherPosition: '', totalExpYear: '', totalExpMonth: '',
        currentCompany: '', currentJobTitle: '', currentCtc: '', expectedCtc: '',
        noticePeriod: '', resume: null, portfolio: null, certifications: null,
        whyWork: '', relevantExp: '', fastPaced: '', healthcareExp: '', consent: false,
      });
      setErrors({});
      setShowSuccessModal(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Submission failed. Please try again.';
      setErrors(prev => ({ ...prev, _api: message }));
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Dropdown with overlay chevron
  const SelectField = ({
    name, value, error, placeholder, leadIcon, children,
  }: {
    name: string; value: string; error?: string;
    placeholder: string; leadIcon: React.ReactNode; children: React.ReactNode;
  }) => (
    <div className="space-y-1">
      <div className={fieldBox(error)}>
        {leadIcon}
        <div className="relative flex-1 min-w-0">
          <select
            name={name}
            value={value}
            onChange={handleInputChange}
            className="w-full bg-transparent text-sm outline-none cursor-pointer text-gray-700 appearance-none pr-5"
          >
            <option value="">{placeholder}</option>
            {children}
          </select>
          <span className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
            <ChevronIcon />
          </span>
        </div>
      </div>
      {error && <p className="text-red-500 text-xs pl-1">{error}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EAF2F3] flex items-start justify-center py-6 sm:py-16">
      {/* Card — centred, max-width, no overflow-hidden so dropdowns render */}
      <div className="w-full max-w-full bg-white rounded-2xl sm:rounded-3xl shadow-lg md:px-[400px]">

        {/* Header */}
        {/* <div className="relative px-4 sm:px-8 pt-6 sm:pt-8 pb-1">
          <button
            type="button"
            className="absolute top-3 right-3 sm:top-5 sm:right-5 text-gray-400 hover:text-gray-600 transition p-1 rounded-full hover:bg-gray-100"
            aria-label="Close"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div> */}

        {/* Form body */}
        <form onSubmit={handleSubmit} className="px-4 sm:px-8 pb-6 sm:pb-12 space-y-2.5">

          {/* ── Basic Details ── */}
          <SectionHeading>Basic Details</SectionHeading>

          <InputField icon={<UserIcon />} error={errors.fullName}>
            <input type="text" name="fullName" value={formData.fullName}
              onChange={handleInputChange} className={inputBase} placeholder="Full Name" />
          </InputField>

          <InputField icon={<EmailIcon />} error={errors.email}>
            <input type="email" name="email" value={formData.email}
              onChange={handleInputChange} className={inputBase} placeholder="Email Address" />
          </InputField>

          <InputField icon={<PhoneIcon />} error={errors.mobile}>
            <input type="tel" name="mobile" value={formData.mobile}
              onChange={handleInputChange} className={inputBase} placeholder="Mobile Number" />
          </InputField>

          <InputField icon={<LocationIcon />} error={errors.currentLocation}>
            <input type="text" name="currentLocation" value={formData.currentLocation}
              onChange={handleInputChange} className={inputBase} placeholder="Current Location (City, Country)" />
          </InputField>

          <InputField icon={<CalendarIcon />} error={errors.dob}>
            <input type="date" name="dob" value={formData.dob}
              onChange={handleInputChange} className={inputBase} />
          </InputField>

          {/* ── Position ── */}
          <SectionHeading>Position Applied For</SectionHeading>

          <SelectField name="position" value={formData.position}
            error={errors.position} placeholder="Select a Position" leadIcon={<BadgeIcon />}>
            {positions.map(p => <option key={p} value={p}>{p}</option>)}
          </SelectField>

          {formData.position === 'Other' && (
            <InputField icon={<BadgeIcon />} error={errors.otherPosition}>
              <input type="text" name="otherPosition" value={formData.otherPosition}
                onChange={handleInputChange} className={inputBase} placeholder="Specify your position" />
            </InputField>
          )}

          {/* ── Professional Details ── */}
          <SectionHeading>Professional Details</SectionHeading>

          {/* Experience — 1 col mobile, 2 col sm+ */}
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-500 pl-1">
              Total Work Experience <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <div className={`${fieldBox(errors.totalExpYear)} flex-1`}>
                <ClockIcon />
                <input type="number" name="totalExpYear" value={formData.totalExpYear}
                  onChange={handleInputChange} min="0" className={inputBase} placeholder="Years" />
              </div>
              <div className={`${fieldBox()} flex-1`}>
                <ClockIcon />
                <input type="number" name="totalExpMonth" value={formData.totalExpMonth}
                  onChange={handleInputChange} min="0" max="11" className={inputBase} placeholder="Months" />
              </div>
            </div>
            {errors.totalExpYear && <p className="text-red-500 text-xs pl-1">{errors.totalExpYear}</p>}
          </div>

          <InputField icon={<BuildingIcon />} error={errors.currentCompany}>
            <input type="text" name="currentCompany" value={formData.currentCompany}
              onChange={handleInputChange} className={inputBase} placeholder="Current Company" />
          </InputField>

          <InputField icon={<BriefcaseIcon />} error={errors.currentJobTitle}>
            <input type="text" name="currentJobTitle" value={formData.currentJobTitle}
              onChange={handleInputChange} className={inputBase} placeholder="Current Job Title" />
          </InputField>

          {/* CTC — 1 col mobile, 2 col sm+ */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <div className="flex-1">
              <InputField icon={<CurrencyIcon />} error={errors.currentCtc}>
                <input type="text" name="currentCtc" value={formData.currentCtc}
                  onChange={handleInputChange} className={inputBase} placeholder="Current CTC" />
              </InputField>
            </div>
            <div className="flex-1">
              <InputField icon={<CurrencyIcon />} error={errors.expectedCtc}>
                <input type="text" name="expectedCtc" value={formData.expectedCtc}
                  onChange={handleInputChange} className={inputBase} placeholder="Expected CTC" />
              </InputField>
            </div>
          </div>

          <SelectField name="noticePeriod" value={formData.noticePeriod}
            error={errors.noticePeriod} placeholder="Notice Period" leadIcon={<ClockIcon />}>
            <option value="0-15 days">0–15 days</option>
            <option value="15-30 days">15–30 days</option>
            <option value="30-60 days">30–60 days</option>
            <option value="60-90+ days">60–90+ days</option>
          </SelectField>

          {/* Resume */}
          <div className="space-y-1">
            <div className={fieldBox(errors.resume)}>
              <FileIcon />
              <label className="flex-1 min-w-0 text-sm text-gray-400 cursor-pointer truncate">
                {formData.resume ? formData.resume.name : 'Upload Resume (PDF/DOC) *'}
                <input type="file" name="resume" accept=".pdf,.doc,.docx"
                  onChange={handleInputChange} className="hidden" />
              </label>
            </div>
            {errors.resume && <p className="text-red-500 text-xs pl-1">{errors.resume}</p>}
          </div>

          {/* ── Short Questions ── */}
          <SectionHeading>Short Questions</SectionHeading>

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-500 pl-1">
              Why do you want to work with Voice of Healthcare? <span className="text-red-500">*</span>
            </label>
            <textarea name="whyWork" rows={3} value={formData.whyWork}
              onChange={handleInputChange} placeholder="Your motivation..."
              className={`w-full px-3 sm:px-4 py-2.5 rounded-xl border bg-[#f0f8ff] text-sm
                text-gray-700 placeholder-gray-400 outline-none focus:ring-2
                focus:ring-[#2bb5c8] transition resize-none
                ${errors.whyWork ? 'border-red-400' : 'border-[#c8e8f5]'}`} />
            {errors.whyWork && <p className="text-red-500 text-xs pl-1">{errors.whyWork}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-500 pl-1">
              Briefly describe your relevant experience. <span className="text-red-500">*</span>
            </label>
            <textarea name="relevantExp" rows={3} value={formData.relevantExp}
              onChange={handleInputChange} placeholder="Your experience..."
              className={`w-full px-3 sm:px-4 py-2.5 rounded-xl border bg-[#f0f8ff] text-sm
                text-gray-700 placeholder-gray-400 outline-none focus:ring-2
                focus:ring-[#2bb5c8] transition resize-none
                ${errors.relevantExp ? 'border-red-400' : 'border-[#c8e8f5]'}`} />
            {errors.relevantExp && <p className="text-red-500 text-xs pl-1">{errors.relevantExp}</p>}
          </div>

          {/* Radio questions — 1 col mobile, 2 col sm+ */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-1">
            {[
              { name: 'fastPaced',    label: 'Comfortable with fast-paced & multi-tasking?', err: errors.fastPaced },
              { name: 'healthcareExp',label: 'Worked in healthcare domain?',                 err: errors.healthcareExp },
            ].map(q => (
              <div key={q.name} className="flex-1 space-y-2">
                <p className="text-xs font-medium text-gray-500">
                  {q.label} <span className="text-red-500">*</span>
                </p>
                <div className="flex gap-5">
                  {['yes', 'no'].map(val => (
                    <label key={val} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name={q.name} value={val}
                        checked={(formData as any)[q.name] === val}
                        onChange={handleInputChange}
                        className="w-4 h-4 accent-[#2bb5c8]" />
                      <span className="text-sm text-gray-700 capitalize">{val}</span>
                    </label>
                  ))}
                </div>
                {q.err && <p className="text-red-500 text-xs">{q.err}</p>}
              </div>
            ))}
          </div>

          {/* ── Optional Uploads ── */}
          <SectionHeading>Document Uploads (Optional)</SectionHeading>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            {[
              { name: 'portfolio',      label: 'Portfolio / Samples', accept: '.pdf,.zip,.jpg,.png', val: formData.portfolio },
              { name: 'certifications', label: 'Certifications',      accept: '.pdf,.jpg,.png',      val: formData.certifications },
            ].map(f => (
              <div key={f.name} className="flex-1">
                <div className={fieldBox()}>
                  <FileIcon />
                  <label className="flex-1 min-w-0 text-sm text-gray-400 cursor-pointer truncate">
                    {f.val ? (f.val as File).name : f.label}
                    <input type="file" name={f.name} accept={f.accept}
                      onChange={handleInputChange} className="hidden" />
                  </label>
                </div>
              </div>
            ))}
          </div>

          {/* ── Consent ── */}
          <div className="space-y-1 pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" name="consent" checked={formData.consent}
                onChange={handleCheckboxChange}
                className="w-4 h-4 mt-0.5 accent-[#2bb5c8] shrink-0" />
              <span className="text-xs text-gray-500 leading-relaxed">
                Do you consent to Voice of Healthcare processing your personal
                information for recruitment purposes?{' '}
                <span className="text-red-500">*</span>
              </span>
            </label>
            {errors.consent && <p className="text-red-500 text-xs ml-7">{errors.consent}</p>}
          </div>

          {/* Terms */}
          <p className="text-xs text-center text-gray-400 pt-1">
            By creating an account you agree to the{' '}
            <a href="#" className="text-[#2bb5c8] underline">terms of use</a> and our{' '}
            <a href="#" className="text-[#2bb5c8] underline">privacy policy</a>.
          </p>

          {/* Submit */}
          <div className="text-center pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-3/5 py-3 bg-[#03A4C7] hover:bg-[#028aaa] active:scale-[0.98]
                text-white font-semibold rounded-lg transition shadow-md
                disabled:opacity-50 disabled:cursor-not-allowed text-sm tracking-wide"
            >
              {isSubmitting ? 'Submitting…' : 'Submit'}
            </button>
          </div>

          {submitStatus === 'error' && errors._api && (
            <div className="p-3 bg-red-50 text-red-600 rounded-xl border border-red-200 text-sm text-center">
              {errors._api}
            </div>
          )}
        </form>
      </div>

      {showSuccessModal && (
        <SuccessModal onClose={() => setShowSuccessModal(false)} />
      )}
    </div>
  );
};

// ─── Success Modal ─────────────────────────────────────────────────────────────

function SuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-[#2bb5c8]/20 rounded-full animate-ping" />
            <div className="relative w-20 h-20 bg-gradient-to-br from-[#2bb5c8] to-[#03A4C7] rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="text-center mb-6">
          <h3
            className="text-2xl font-bold text-gray-800 mb-2"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Application Submitted!
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Thank you for applying to Voice of Healthcare. Our team will review your application and reach out within <strong className="text-gray-700">3–5 business days</strong>.
          </p>
        </div>

        {/* Steps */}
        <div className="bg-[#f0f8ff] rounded-2xl p-5 mb-6 space-y-2.5">
          {[
            'Your resume has been received',
            'HR team will review your profile',
            'Shortlisted candidates will be contacted',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3 text-sm text-gray-600">
              <span className="text-[#2bb5c8] font-bold shrink-0">{i + 1}.</span>
              <span>{step}</span>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-[#03A4C7] hover:bg-[#028aaa] text-white font-semibold rounded-xl transition-colors text-sm"
        >
          Done
        </button>
      </div>
    </div>
  );
}

export default CareerForm;