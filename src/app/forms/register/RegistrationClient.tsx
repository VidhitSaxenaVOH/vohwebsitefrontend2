'use client';

import React, { useEffect, useState, useCallback } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_EVENTS_API_URL!;
const API_KEY  = '7wpty85e739cvohb40e615b0e23e9er7';

const apiFetch = async (path: string, options: RequestInit = {}) => {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'api-key': API_KEY,
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || data.error || 'Request failed');
  return data;
};

// ── Types ────────────────────────────────────────────────────────────────────

interface ConditionalLogic {
  dependsOn: string;                  // fieldKey to watch
  showWhen?: string | string[];       // show this field only when dependsOn equals this
  hideWhen?: string | string[];       // hide this field when dependsOn equals this
  overrideOptions?: {                 // change dropdown options based on dependsOn value
    when: string | string[];
    options: string[];
  }[];
}

interface FormField {
  _id: string;
  fieldKey: string;
  fieldLabel: string;
  fieldType: 'text' | 'email' | 'phone' | 'tel' | 'number' | 'date' | 'select' | 'radio' | 'checkbox' | 'textarea' | 'file' | 'hidden' | 'bigint';
  placeholder?: string;
  isRequired: boolean;
  options?: string[];
  conditionalLogic?: ConditionalLogic;
}

interface EventForm {
  _id: string;
  formName: string;
  price: number;
  originalPrice?: number;
  currency: string;
  isFree: boolean;
  isActive: boolean;
  maxSeats?: number;
  seatsBooked: number;
  maxGroupSize: number;
  nominationType?: 'individual' | 'organisation';
  nominationCategories?: string[];
  paymentGateway: 'none' | 'razorpay';
  gstPercent: number;
  formTemplateId?: { fields: FormField[]; formCategory: string };
  dynamicFields?: FormField[];
  eventId?: { _id: string; eventName: string; primaryColor?: string; secondaryColor?: string };
}

// ── Conditional logic helpers ─────────────────────────────────────────────────

function matchesValue(actual: string, expected: string | string[]): boolean {
  return Array.isArray(expected) ? expected.includes(actual) : actual === expected;
}

// Returns null if the field should be hidden, or the field (possibly with overridden options)
function resolveField(field: FormField, formData: Record<string, any>): FormField | null {
  const logic = field.conditionalLogic;
  if (!logic) return field;

  const watchValue = String(formData[logic.dependsOn] ?? '');

  // Visibility: showWhen — hide unless condition matches
  if (logic.showWhen !== undefined && !matchesValue(watchValue, logic.showWhen)) return null;

  // Visibility: hideWhen — hide if condition matches
  if (logic.hideWhen !== undefined && matchesValue(watchValue, logic.hideWhen)) return null;

  // Options override — find the first matching rule
  if (logic.overrideOptions?.length) {
    const match = logic.overrideOptions.find(r => matchesValue(watchValue, r.when));
    if (match) return { ...field, options: match.options };
  }

  return field;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

const loadRazorpay = (): Promise<boolean> =>
  new Promise((resolve) => {
    if ((window as any).Razorpay) { resolve(true); return; }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const seatsLeft = (form: EventForm) =>
  form.maxSeats != null ? form.maxSeats - form.seatsBooked : null;

function noFormsMessage(allForms: EventForm[]): string {
  if (allForms.length === 0) return 'No registration options are available yet.';
  const now = new Date();
  const allFull    = allForms.every(f => f.maxSeats != null && f.seatsBooked >= f.maxSeats);
  const allExpired = allForms.every(f => (f as any).validTill && new Date((f as any).validTill) < now);
  const allFuture  = allForms.every(f => (f as any).validFrom && new Date((f as any).validFrom) > now);
  if (allFull)    return 'All registrations are sold out.';
  if (allExpired) return 'Registration for this event has ended.';
  if (allFuture)  return 'Registration has not opened yet.';
  return 'Registration is currently closed.';
}

// ── Step indicator ────────────────────────────────────────────────────────────

const STEPS_PAID = ['Choose Plan', 'Your Details', 'Payment', 'Confirmed'];
const STEPS_FREE = ['Your Details', 'Confirmed'];

function StepBar({ current, p1, p2, isFree = false }: { current: number; p1: string; p2: string; isFree?: boolean }) {
  // For free forms: step 0 = Your Details, step 1 = Confirmed
  // Map paid step indices to free step indices: paid step 1 → free 0, paid step 3 → free 1
  const steps = isFree ? STEPS_FREE : STEPS_PAID;
  const displayStep = isFree ? (current <= 1 ? 0 : 1) : current;

  return (
    <div className="flex items-center justify-center gap-0 py-5 px-2">
      {steps.map((label, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center min-w-0">
            <div
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold transition-all duration-300 shrink-0"
              style={i <= displayStep
                ? { background: p1, color: '#fff', boxShadow: i === displayStep ? `0 0 0 4px ${p2}33` : 'none' }
                : { background: '#f3f4f6', color: '#9ca3af' }}
            >
              {i < displayStep ? (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : i + 1}
            </div>
            <span
              className="text-[9px] sm:text-[10px] mt-1 font-semibold text-center leading-tight max-w-[44px] sm:max-w-none"
              style={{ color: i <= displayStep ? p1 : '#9ca3af' }}
            >
              {label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className="h-[2px] flex-1 mx-1 sm:mx-2 mb-4 transition-all duration-500"
              style={{ background: i < displayStep ? p1 : '#e5e7eb', minWidth: 12, maxWidth: 60 }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ── Dynamic field renderer ────────────────────────────────────────────────────

const inputCls = 'w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#1BC0A8]/40 focus:border-[#1BC0A8] transition placeholder-gray-400';
const inputErrCls = 'w-full px-4 py-3 rounded-xl border border-red-400 bg-red-50 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-red-300 transition placeholder-gray-400';

// File upload sub-component — uploads to S3 via backend, stores returned URL
function FileUploadField({ field, value, onChange, error }: {
  field: FormField; value: string; onChange: (k: string, v: string) => void; error?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFile = async (file: File) => {
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const formData = new FormData();
      formData.append('documents', file);
      const res = await fetch(`${process.env.NEXT_PUBLIC_EVENTS_API_URL}/form-submissions/upload-documents`, {
        method: 'POST',
        headers: { 'api-key': '7wpty85e739cvohb40e615b0e23e9er7' },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Upload failed');
      const url = data.data?.[0]?.url;
      if (!url) throw new Error('No URL returned');
      onChange(field.fieldKey, url);
    } catch (e: any) {
      setUploadError(e.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      {value ? (
        // Uploaded state
        <div className="flex items-center gap-3 p-3 rounded-xl border border-green-200 bg-green-50">
          <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-green-700">File uploaded</p>
            <a href={value} target="_blank" rel="noreferrer" className="text-xs text-green-600 underline truncate block">View file ↗</a>
          </div>
          <button
            type="button"
            onClick={() => onChange(field.fieldKey, '')}
            className="text-xs text-red-500 hover:text-red-700 font-semibold shrink-0"
          >
            Remove
          </button>
        </div>
      ) : (
        // Upload area
        <label
          className={`flex flex-col items-center justify-center gap-2 p-5 rounded-xl border-2 border-dashed cursor-pointer transition ${
            error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 hover:border-gray-400 hover:bg-gray-100'
          } ${uploading ? 'opacity-60 pointer-events-none' : ''}`}
        >
          <input
            type="file"
            className="hidden"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
          />
          {uploading ? (
            <>
              <div className="w-6 h-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
              <span className="text-xs text-gray-500 font-medium">Uploading…</span>
            </>
          ) : (
            <>
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span className="text-sm font-semibold text-gray-600">{field.placeholder || 'Click to upload'}</span>
              <span className="text-xs text-gray-400">PDF, DOC, JPG, PNG · max 10 MB</span>
            </>
          )}
        </label>
      )}
      {uploadError && <p className="text-red-500 text-xs mt-1">⚠ {uploadError}</p>}
    </div>
  );
}

function DynamicField({ field, value, onChange, error }: {
  field: FormField; value: any; onChange: (k: string, v: any) => void; error?: string;
}) {
  const cls = error ? inputErrCls : inputCls;
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
        {field.fieldLabel}
        {field.isRequired && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {field.fieldType === 'file' && (
        <FileUploadField field={field} value={value || ''} onChange={onChange} error={error} />
      )}
      {field.fieldType === 'textarea' && (
        <textarea className={`${cls} resize-none`} rows={3} placeholder={field.placeholder} value={value || ''} onChange={e => onChange(field.fieldKey, e.target.value)} />
      )}
      {field.fieldType === 'select' && (
        <select className={cls} value={value || ''} onChange={e => onChange(field.fieldKey, e.target.value)}>
          <option value="">{field.placeholder || 'Select…'}</option>
          {field.options?.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      )}
      {field.fieldType === 'radio' && (
        <div className="flex flex-wrap gap-3 mt-1">
          {field.options?.map(o => (
            <label key={o} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 hover:border-[#1BC0A8] transition">
              <input type="radio" name={field.fieldKey} value={o} checked={value === o} onChange={() => onChange(field.fieldKey, o)} className="accent-[#1BC0A8]" />
              {o}
            </label>
          ))}
        </div>
      )}
      {field.fieldType === 'checkbox' && (
        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer mt-1">
          <input type="checkbox" checked={!!value} onChange={e => onChange(field.fieldKey, e.target.checked)} className="accent-[#1BC0A8] w-4 h-4 rounded" />
          {field.placeholder || field.fieldLabel}
        </label>
      )}
      {field.fieldType === 'date' && (
        <input type="date" className={cls} value={value || ''} onChange={e => onChange(field.fieldKey, e.target.value)} />
      )}
      {field.fieldType === 'number' && (
        <input type="number" className={cls} placeholder={field.placeholder} value={value || ''} onChange={e => onChange(field.fieldKey, e.target.value)} />
      )}
      {field.fieldType === 'email' && (
        <input type="email" className={cls} placeholder={field.placeholder} value={value || ''} onChange={e => onChange(field.fieldKey, e.target.value)} />
      )}
      {(field.fieldType === 'phone' || field.fieldType === 'tel') && (
        <input type="tel" className={cls} placeholder={field.placeholder} value={value || ''} onChange={e => onChange(field.fieldKey, e.target.value)} />
      )}
      {!['file','textarea','select','radio','checkbox','date','number','email','phone','tel'].includes(field.fieldType) && (
        <input type="text" className={cls} placeholder={field.placeholder} value={value || ''} onChange={e => onChange(field.fieldKey, e.target.value)} />
      )}
      {field.fieldType !== 'file' && error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function RegistrationClient({ eventId, siteId, formId }: { eventId?: string; siteId?: string; formId?: string }) {
  const [forms, setForms]       = useState<EventForm[]>([]);
  const [allFormsRaw, setAllFormsRaw] = useState<EventForm[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  const [step, setStep] = useState<0 | 1 | 2 | 3>(0); // 0=select 1=fill 2=payment 3=success
  const [selectedForm, setSelectedForm] = useState<EventForm | null>(null);

  const [groupSize, setGroupSize]   = useState(1);
  const [attendees, setAttendees]   = useState<Record<string, any>[]>([{}]);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>[]>([{}]);

  const [nominationCategory, setNominationCategory] = useState('');
  const [couponCode, setCouponCode]   = useState('');
  const [couponStatus, setCouponStatus] = useState<'idle'|'validating'|'valid'|'invalid'>('idle');
  const [couponMessage, setCouponMessage] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  const [tcAccepted, setTcAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const [paymentError, setPaymentError] = useState('');

  // Build a seed object of hidden field values from the form definition
  // Defined before useEffect so it can be called from the auto-select path
  const buildHiddenSeed = (form: EventForm): Record<string, string> => {
    const templateFields = form.formTemplateId?.fields || [];
    const dynamicFields  = form.dynamicFields || [];
    console.log('[hidden-seed] templateFields:', templateFields);
    console.log('[hidden-seed] dynamicFields:', dynamicFields);
    const seed: Record<string, string> = {};
    [...templateFields, ...dynamicFields].forEach((f: any) => {
      if ((f.fieldType === 'hidden' || f.fieldType === 'bigint') && f.placeholder) {
        seed[f.fieldKey] = f.placeholder;
      }
    });
    console.log('[hidden-seed] seed built:', seed);
    return seed;
  };

  // Resolve which API endpoint to use — site-based or event-based
  const formsEndpoint = siteId
    ? `/event-forms/site/${siteId}`
    : `/event-forms/event/${eventId}`;

  // The ID to use when submitting (eventId from site lookup is resolved server-side)
  const resolvedId = siteId ?? eventId ?? '';

  useEffect(() => {
    (async () => {
      try {
        const res = await apiFetch(formsEndpoint);
        const now = new Date();
        const allForms: EventForm[] = res.data || [];
        console.log('[forms-loaded] raw API response:', JSON.stringify(res.data?.map((f: any) => ({ id: f._id, name: f.formName, templateFields: f.formTemplateId?.fields })), null, 2));

        const isFormAvailable = (f: EventForm) => {
          if (!f.isActive) return false;
          if ((f as any).validFrom && new Date((f as any).validFrom) > now) return false;
          if ((f as any).validTill && new Date((f as any).validTill) < now) return false;
          if (f.maxSeats !== null && f.maxSeats !== undefined && f.seatsBooked >= f.maxSeats) return false;
          return true;
        };

        const active = allForms.filter(isFormAvailable);
        setAllFormsRaw(allForms);
        setForms(active);

        // If a specific formId was passed via URL param, auto-select and skip Step 0
        if (formId) {
          const match = active.find(f => f._id === formId);
          if (match) {
            setSelectedForm(match);
            const seed = buildHiddenSeed(match);
            console.log('[auto-select] seed:', seed);
            setAttendees([{ ...seed }]);
            setStep(1);
          } else {
            // Form exists but is unavailable — show why
            const rawForm = allForms.find(f => f._id === formId);
            if (rawForm) {
              if (!rawForm.isActive) {
                throw new Error('This registration form has been deactivated.');
              } else if ((rawForm as any).validTill && new Date((rawForm as any).validTill) < now) {
                throw new Error('Registration for this form has ended.');
              } else if ((rawForm as any).validFrom && new Date((rawForm as any).validFrom) > now) {
                throw new Error('Registration for this form has not opened yet.');
              } else if (rawForm.maxSeats !== null && rawForm.maxSeats !== undefined && rawForm.seatsBooked >= rawForm.maxSeats) {
                throw new Error('This registration is sold out.');
              }
            }
            // formId not found at all — just show all available forms
          }
        }
      } catch (e: any) {
        setError(e.message || 'Failed to load registration page');
      } finally {
        setLoading(false);
      }
    })();
  }, [formsEndpoint, formId]);

  const allFields = useCallback((): FormField[] => {
    if (!selectedForm) return [];
    const templateFields = selectedForm.formTemplateId?.fields || [];
    const dynamicFields  = selectedForm.dynamicFields || [];
    return [...templateFields, ...dynamicFields]
      .filter((f: any) => f.isActive !== false)
      .sort((a: any, b: any) => (a.position ?? 0) - (b.position ?? 0));
  }, [selectedForm]);

  const updateField = (idx: number, key: string, val: any) => {
    setAttendees(prev => {
      const n = [...prev];
      n[idx] = { ...n[idx], [key]: val };
      return n;
    });
    setFieldErrors(prev => {
      const n = [...prev];
      if (!n[idx]) n[idx] = {};
      delete n[idx][key];
      return n;
    });
  };

  const handleGroupSizeChange = (size: number) => {
    const seed = selectedForm ? buildHiddenSeed(selectedForm) : {};
    setGroupSize(size);
    setAttendees(prev => { const n = [...prev]; while (n.length < size) n.push({ ...seed }); return n.slice(0, size); });
    setFieldErrors(prev => { const n = [...prev]; while (n.length < size) n.push({}); return n.slice(0, size); });
  };

  const validate = (): boolean => {
    // Validate nomination category selection
    if (selectedForm?.nominationCategories && selectedForm.nominationCategories.length > 0 && !nominationCategory) {
      setPaymentError('Please select an award category before continuing.');
      return false;
    }
    setPaymentError('');
    const fields = allFields();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^[6-9]\d{9}$/; // Indian mobile: starts 6-9, 10 digits

    const errors = attendees.map(data => {
      const errs: Record<string, string> = {};
      fields.forEach(f => {
        if (f.fieldType === 'hidden' || f.fieldType === 'bigint') return; // pre-seeded, skip validation
        if (resolveField(f, data) === null) return; // conditionally hidden, skip validation
        const val = data[f.fieldKey];

        // Required check
        if (f.isRequired && (val === undefined || val === null || val === '')) {
          errs[f.fieldKey] = `${f.fieldLabel} is required`;
          return;
        }

        // Format checks (only when value is present)
        if (val) {
          if (f.fieldType === 'email' && !emailRe.test(val)) {
            errs[f.fieldKey] = 'Enter a valid email address';
          }
          if ((f.fieldType === 'phone' || f.fieldType === 'tel') && !phoneRe.test(val.replace(/\s+/g, ''))) {
            errs[f.fieldKey] = 'Enter a valid 10-digit mobile number';
          }
        }
      });
      return errs;
    });
    setFieldErrors(errors);
    return errors.every(e => Object.keys(e).length === 0);
  };

  const handleSelectForm = (form: EventForm) => {
    setSelectedForm(form);
    setGroupSize(1);
    console.log('[select-form] selected:', form.formName, '| templateFields:', form.formTemplateId?.fields);
    const seed = buildHiddenSeed(form);
    console.log('[select-form] seed result:', seed);
    setAttendees([{ ...seed }]);
    setFieldErrors([{}]);
    setNominationCategory('');
    setCouponCode('');
    setCouponStatus('idle');
    setDiscountAmount(0);
    setTcAccepted(false);
    setStep(1);
  };

  const handleFillSubmit = async () => {
    if (!validate()) {
      document.querySelector('[class*="text-red-500"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!tcAccepted) {
      setPaymentError('Please accept the Terms & Conditions to continue.');
      return;
    }
    if (!selectedForm) return;
    setSubmitting(true);
    try {
      const payload: any = {
        eventFormId: selectedForm._id,
        eventId: selectedForm.eventId?._id || resolvedId,
        submissionData: attendees[0],
        nominationCategory: nominationCategory || undefined,
      };
      console.log('[submit] attendees[0] (submissionData):', attendees[0]);
      console.log('[submit] full payload:', payload);
      if (groupSize > 1) payload.attendees = attendees.slice(1);
      const res = await apiFetch('/form-submissions', { method: 'POST', body: JSON.stringify(payload) });
      setSubmissionId(res.data._id);
      if (selectedForm.isFree || selectedForm.paymentGateway === 'none') {
        setStep(3);
      } else {
        setStep(2);
      }
    } catch (e: any) {
      setPaymentError(e.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleValidateCoupon = async () => {
    if (!couponCode.trim() || !selectedForm) return;
    setCouponStatus('validating');
    try {
      const baseAmount = (selectedForm.price || 0) * groupSize;
      const res = await apiFetch('/coupons/validate', {
        method: 'POST',
        body: JSON.stringify({ code: couponCode.trim().toUpperCase(), eventFormId: selectedForm._id, amount: baseAmount }),
      });
      setDiscountAmount(res.data?.discountAmount || 0);
      setCouponStatus('valid');
      setCouponMessage(`You saved ₹${res.data?.discountAmount?.toLocaleString()}!`);
    } catch (e: any) {
      setCouponStatus('invalid');
      setCouponMessage(e.message || 'Invalid coupon');
      setDiscountAmount(0);
    }
  };

  const handlePayment = async () => {
    if (!submissionId) {
      setPaymentError('Payment session expired. Please go back and resubmit your details.');
      return;
    }
    setSubmitting(true);
    setPaymentError('');
    try {
      // Apply coupon to the submission before creating payment order
      if (couponStatus === 'valid' && couponCode.trim()) {
        await apiFetch(`/form-submissions/${submissionId}/apply-coupon`, {
          method: 'POST',
          body: JSON.stringify({ couponCode: couponCode.trim().toUpperCase() }),
        });
      }
      const loaded = await loadRazorpay();
      if (!loaded) throw new Error('Failed to load Razorpay. Check your internet connection.');
      const orderRes = await apiFetch('/payments/create-order', {
        method: 'POST',
        body: JSON.stringify({ submissionId }),
      });
      const { razorpayOrderId, amount, currency, keyId } = orderRes.data;
      await new Promise<void>((resolve, reject) => {
        const options = {
          key: keyId,
          amount,
          currency: currency || 'INR',
          order_id: razorpayOrderId,
          name: eventInfo?.eventName || 'VOH Event',
          description: selectedForm?.formName || 'Registration',
          image: '/NewWebsiteLogo.jpg',
          handler: async (response: any) => {
            try {
              await apiFetch('/payments/verify', {
                method: 'POST',
                body: JSON.stringify({
                  submissionId,
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature,
                }),
              });
              resolve();
            } catch (e: any) { reject(e); }
          },
          prefill: {
            name:    attendees[0]?.name || attendees[0]?.fullName || '',
            email:   attendees[0]?.email || '',
            contact: attendees[0]?.phone || attendees[0]?.mobile || '',
          },
          theme: { color: '#1D9AEC' },
          modal: { ondismiss: () => reject(new Error('Payment cancelled by user')) },
        };
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      });
      setStep(3);
    } catch (e: any) {
      setPaymentError(e.message || 'Payment failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Derive event info from the first form's populated eventId
  const eventInfo = forms[0]?.eventId;

  // Event brand colors (fallback to VOH defaults)
  const p1 = eventInfo?.primaryColor   || '#1D9AEC';
  const p2 = eventInfo?.secondaryColor || '#1BC0A8';

  // Computed amounts
  const baseAmount  = selectedForm ? (selectedForm.price || 0) * groupSize : 0;
  const gst         = selectedForm ? Math.round((baseAmount - discountAmount) * (selectedForm.gstPercent || 0) / 100) : 0;
  const finalAmount = baseAmount - discountAmount + gst;

  // ── Loading ──────────────────────────────────────────────────────────────────
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${p1}10 0%, ${p2}10 100%)` }}>
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg" style={{ background: p1 }}>
          <div className="w-7 h-7 border-3 border-white border-t-transparent rounded-full animate-spin" style={{ borderWidth: 3, borderColor: 'white', borderTopColor: 'transparent' }} />
        </div>
        <p className="font-semibold text-gray-600">Loading registration…</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: '#f8fafc' }}>
      <div className="bg-white rounded-3xl p-10 max-w-sm w-full text-center shadow-xl">
        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-lg font-bold text-gray-800 mb-2">Unable to load</h2>
        <p className="text-gray-500 text-sm">{error}</p>
      </div>
    </div>
  );

  // Build event landing page URL: /events/{slug}~{eventId}
  const eventLandingUrl = eventInfo
    ? `/events/${encodeURI(
        (eventInfo.eventName || '').replace(/<[^>]*>/g, '').replace(/\?/g, '').trim().replace(/\s+/g, '-')
      )}~${(eventInfo as any).eventId || resolvedId}`
    : '/events';

  // Shared mini top bar — showBack=false hides the back button (Step 0)
  const TopBar = ({ onBack, showBack = true }: { onBack?: () => void; showBack?: boolean }) => (
    <div className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-4 sm:px-6" style={{ background: p1 }}>
      {showBack ? (
        <button
          onClick={onBack || (() => { window.location.href = eventLandingUrl; })}
          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition hover:opacity-80 mr-3"
          style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      ) : (
        <div className="w-8 mr-3" />
      )}
      <span className="text-white font-bold text-sm tracking-wide truncate flex-1 text-center">
        {eventInfo?.eventName || 'Event Registration'}
      </span>
      <div className="w-8 ml-3" />
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: '#f8fafc', paddingTop: 56 }}>

      {/* ── STEP 0: Select Form ─────────────────────────────────────────────── */}
      {step === 0 && (
        <>
          <TopBar />
          {/* Hero band */}
          <div className="py-8 px-4 text-center" style={{ background: `linear-gradient(135deg, ${p1} 0%, ${p2} 100%)` }}>
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
              Event Registration
            </span>
            <h1 className="text-xl sm:text-3xl font-black text-white mb-1 px-4">{eventInfo?.eventName}</h1>
            <p className="text-white/70 text-sm">Choose a plan to get started</p>
          </div>

          {/* Stepper */}
          <div className="w-full max-w-lg mx-auto px-2 sm:px-4">
            <StepBar current={0} p1={p1} p2={p2} isFree={false} />
          </div>

          {/* Cards */}
          <div className="max-w-5xl mx-auto px-3 sm:px-6 pb-12">
            {forms.length === 0 ? (
              <div className="bg-white rounded-2xl p-14 text-center shadow-sm max-w-sm mx-auto">
                <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="font-bold text-gray-700 mb-1">{noFormsMessage(allFormsRaw)}</p>
                <p className="text-xs text-gray-400">Please check back later or contact the organiser.</p>
              </div>
            ) : (
              <div className={`grid gap-5 ${forms.length === 1 ? 'max-w-xs mx-auto' : forms.length === 2 ? 'sm:grid-cols-2 max-w-2xl mx-auto' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                {forms.map(form => {
                  const left = seatsLeft(form);
                  const full = left !== null && left <= 0;
                  const urgent = left !== null && left > 0 && left <= 10;
                  return (
                    <div
                      key={form._id}
                      onClick={() => !full && handleSelectForm(form)}
                      className={`relative bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-200 ${
                        full ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:-translate-y-1 hover:shadow-xl'
                      }`}
                      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.07)', border: `2px solid transparent` }}
                      onMouseEnter={e => { if (!full) (e.currentTarget as HTMLDivElement).style.borderColor = p2; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'transparent'; }}
                    >
                      <div className="h-1" style={{ background: `linear-gradient(90deg, ${p1}, ${p2})` }} />
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2 mb-4 flex-wrap">
                          {form.nominationType && (
                            <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full" style={{ background: `${p1}18`, color: p1 }}>
                              {form.nominationType}
                            </span>
                          )}
                          {urgent && <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-600">Only {left} left!</span>}
                          {full  && <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-400">Sold Out</span>}
                        </div>
                        <h3 className="text-base font-bold text-gray-800 mb-1">{form.formName}</h3>
                        {left !== null && !full && !urgent && <p className="text-xs text-gray-400 mb-2">{left} seats left</p>}
                        <div className="mt-auto pt-4 border-t border-gray-100">
                          {form.isFree ? (
                            <span className="text-2xl font-black" style={{ color: p2 }}>Free</span>
                          ) : (
                            <div className="flex items-baseline gap-2">
                              <span className="text-2xl font-black text-gray-800">₹{form.price?.toLocaleString()}</span>
                              {form.originalPrice && form.originalPrice > form.price && (
                                <span className="text-sm text-gray-400 line-through">₹{form.originalPrice?.toLocaleString()}</span>
                              )}
                              <span className="text-xs text-gray-400">/ person</span>
                            </div>
                          )}
                          {!form.isFree && form.gstPercent > 0 && <p className="text-[11px] text-gray-400 mt-0.5">+ {form.gstPercent}% GST</p>}
                        </div>
                        {!full && (
                          <button className="mt-4 w-full py-2.5 rounded-xl text-white text-sm font-bold transition hover:opacity-90" style={{ background: `linear-gradient(90deg, ${p1}, ${p2})` }}>
                            Select →
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* ── STEP 1: Fill Form ─────────────────────────────────────────────────── */}
      {step === 1 && selectedForm && (
        <>
          <TopBar onBack={() => setStep(0)} />
          <div className="w-full max-w-lg mx-auto px-2 sm:px-4">
            <StepBar current={1} p1={p1} p2={p2} isFree={!!(selectedForm?.isFree || selectedForm?.paymentGateway === 'none')} />
          </div>

          <div className="max-w-2xl mx-auto px-3 sm:px-6 pb-12">
            {/* Form card title */}
            <div className="bg-white rounded-2xl px-4 sm:px-6 py-4 mb-4 shadow-sm" style={{ borderLeft: `4px solid ${p1}` }}>
              <h2 className="font-bold text-gray-800 text-base">{selectedForm.formName}</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {selectedForm.isFree ? 'Free registration' : `₹${selectedForm.price?.toLocaleString()} per person · ${selectedForm.gstPercent}% GST`}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">

              {/* Nomination category */}
              {selectedForm.nominationCategories && selectedForm.nominationCategories.length > 0 && (
                <div className="mb-6 p-4 rounded-xl" style={{ background: `${p1}08`, border: `1px solid ${p1}22` }}>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">
                    Nomination Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 outline-none transition"
                    style={{ focusRingColor: p1 } as any}
                    value={nominationCategory}
                    onChange={e => setNominationCategory(e.target.value)}
                  >
                    <option value="">Select category…</option>
                    {selectedForm.nominationCategories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}

              {/* Group size */}
              {selectedForm.maxGroupSize > 1 && (
                <div className="mb-6 p-4 rounded-xl" style={{ background: `${p1}08`, border: `1px solid ${p1}22` }}>
                  <label className="block text-xs font-bold text-gray-500 mb-3 uppercase tracking-widest">Number of Attendees</label>
                  <div className="flex items-center gap-4">
                    <button onClick={() => handleGroupSizeChange(Math.max(1, groupSize - 1))}
                      className="w-10 h-10 rounded-full font-black text-lg flex items-center justify-center transition hover:opacity-80"
                      style={{ background: `${p1}18`, color: p1 }}>−</button>
                    <span className="text-3xl font-black w-8 text-center" style={{ color: p1 }}>{groupSize}</span>
                    <button onClick={() => handleGroupSizeChange(Math.min(selectedForm.maxGroupSize, groupSize + 1))}
                      className="w-10 h-10 rounded-full font-black text-lg flex items-center justify-center transition hover:opacity-80"
                      style={{ background: `${p1}18`, color: p1 }}>+</button>
                    <span className="text-gray-400 text-xs">max {selectedForm.maxGroupSize}</span>
                  </div>
                </div>
              )}

              {/* Attendee forms */}
              {attendees.slice(0, groupSize).map((data, idx) => (
                <div key={idx}>
                  {groupSize > 1 && (
                    <div className="flex items-center gap-3 mb-5 mt-7">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: p1 }}>{idx + 1}</div>
                      <span className="text-sm font-semibold text-gray-600">Attendee {idx + 1}</span>
                      <div className="flex-1 h-px bg-gray-100" />
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {allFields()
                      .filter(f => f.fieldType !== 'hidden' && f.fieldType !== 'bigint')
                      .map(field => resolveField(field, data))
                      .filter((field): field is FormField => field !== null)
                      .map(field => (
                      <div key={field._id || field.fieldKey} className={field.fieldType === 'textarea' ? 'sm:col-span-2' : ''}>
                        <DynamicField field={field} value={data[field.fieldKey]} onChange={(k, v) => updateField(idx, k, v)} error={fieldErrors[idx]?.[field.fieldKey]} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* T&C checkbox */}
              <div className={`mt-6 flex items-start gap-3 p-4 rounded-xl border transition ${
                !tcAccepted && paymentError?.includes('Terms')
                  ? 'border-red-300 bg-red-50'
                  : 'border-gray-100 bg-gray-50'
              }`}>
                <input
                  type="checkbox"
                  id="tc-accept"
                  checked={tcAccepted}
                  onChange={e => {
                    setTcAccepted(e.target.checked);
                    if (e.target.checked) setPaymentError('');
                  }}
                  className="mt-0.5 w-4 h-4 rounded shrink-0 cursor-pointer"
                  style={{ accentColor: p1 }}
                />
                <label htmlFor="tc-accept" className="text-xs text-gray-600 leading-relaxed cursor-pointer">
                  I agree to the{' '}
                  <a href="/terms-and-conditions" target="_blank" rel="noreferrer" className="underline font-semibold" style={{ color: p1 }}>
                    Terms & Conditions
                  </a>
                  {' '}and{' '}
                  <a href="/privacy-policy" target="_blank" rel="noreferrer" className="underline font-semibold" style={{ color: p1 }}>
                    Privacy Policy
                  </a>
                  {' '}of Voice of Healthcare. I confirm that the information provided is accurate.
                </label>
              </div>

              {paymentError && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-start gap-2">
                  <span className="mt-0.5 shrink-0">⚠</span>{paymentError}
                </div>
              )}

              <button
                onClick={handleFillSubmit}
                disabled={submitting}
                className="mt-6 w-full py-4 rounded-xl text-white font-black text-sm disabled:opacity-50 transition flex items-center justify-center gap-2"
                style={{ background: `linear-gradient(90deg, ${p1}, ${p2})`, boxShadow: `0 6px 20px ${p1}40` }}
              >
                {submitting ? (
                  <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Please wait…</>
                ) : selectedForm.isFree || selectedForm.paymentGateway === 'none' ? 'Submit Registration' : 'Continue to Payment →'}
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── STEP 2: Payment ───────────────────────────────────────────────────── */}
      {step === 2 && selectedForm && (
        <>
          <TopBar showBack={false} />
          <div className="w-full max-w-lg mx-auto px-2 sm:px-4">
            <StepBar current={2} p1={p1} p2={p2} isFree={false} />
          </div>

          <div className="max-w-md mx-auto px-3 sm:px-6 pb-12">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="h-1" style={{ background: `linear-gradient(90deg, ${p1}, ${p2})` }} />
              <div className="p-6">

                {/* Order summary */}
                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-4">Order Summary</p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-700">
                    <span className="font-medium">{selectedForm.formName} × {groupSize}</span>
                    <span className="font-bold">₹{baseAmount.toLocaleString()}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between font-bold" style={{ color: p2 }}>
                      <span>Coupon discount</span>
                      <span>−₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  {gst > 0 && (
                    <div className="flex justify-between text-gray-400 text-xs">
                      <span>GST ({selectedForm.gstPercent}%)</span>
                      <span>₹{gst.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="pt-3 mt-1 border-t-2 border-dashed border-gray-100 flex justify-between items-center">
                    <span className="font-black text-gray-800 text-base">Total Payable</span>
                    <span className="text-2xl font-black" style={{ color: p1 }}>₹{finalAmount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Coupon */}
                <div className="mt-6 p-4 rounded-xl" style={{ background: `${p1}06`, border: `1px solid ${p1}20` }}>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-2">Have a coupon code?</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="ENTER CODE"
                      value={couponCode}
                      onChange={e => { setCouponCode(e.target.value.toUpperCase()); setCouponStatus('idle'); setDiscountAmount(0); }}
                      className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-bold tracking-widest outline-none transition border ${
                        couponStatus === 'valid' ? 'border-green-400 bg-green-50' : couponStatus === 'invalid' ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
                      }`}
                    />
                    <button
                      onClick={handleValidateCoupon}
                      disabled={couponStatus === 'validating' || !couponCode.trim()}
                      className="px-4 py-2.5 rounded-xl text-white text-sm font-bold disabled:opacity-40 transition"
                      style={{ background: p1 }}
                    >
                      {couponStatus === 'validating' ? '…' : 'Apply'}
                    </button>
                  </div>
                  {couponStatus === 'valid'   && <p className="text-xs mt-1.5 font-semibold" style={{ color: p2 }}>✓ {couponMessage}</p>}
                  {couponStatus === 'invalid' && <p className="text-red-500 text-xs mt-1.5">✗ {couponMessage}</p>}
                </div>

                {paymentError && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-start gap-2">
                    <span className="shrink-0 mt-0.5">⚠</span>{paymentError}
                  </div>
                )}

                <button
                  onClick={handlePayment}
                  disabled={submitting}
                  className="mt-5 w-full py-4 rounded-xl text-white font-black text-base disabled:opacity-50 transition flex items-center justify-center gap-2"
                  style={{ background: `linear-gradient(90deg, ${p1}, ${p2})`, boxShadow: `0 8px 25px ${p1}40` }}
                >
                  {submitting ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Processing…</>
                  ) : (
                    <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>Pay ₹{finalAmount.toLocaleString()} Securely</>
                  )}
                </button>
                <p className="text-center text-[10px] text-gray-400 mt-3 flex items-center justify-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                  256-bit SSL · Powered by Razorpay
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── STEP 3: Success ───────────────────────────────────────────────────── */}
      {step === 3 && (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: `linear-gradient(135deg, ${p1}12 0%, ${p2}12 100%)` }}>
          <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-30" style={{ background: p1 }} />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full opacity-20" style={{ background: p2 }} />

            {/* Animated checkmark */}
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: p2 }} />
              <div className="relative w-24 h-24 rounded-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${p1}, ${p2})`, boxShadow: `0 12px 40px ${p1}50` }}>
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <h2 className="text-2xl font-black text-gray-800 mb-2 relative">You're Registered!</h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto relative">
              Thank you for registering for <strong className="text-gray-700">{eventInfo?.eventName}</strong>.
              A confirmation will be sent shortly.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3 relative">
              {[
                { icon: '✅', label: 'Submitted' },
                { icon: '📧', label: 'Email sent' },
                { icon: '🎫', label: 'Seat reserved' },
              ].map((item, i) => (
                <div key={i} className="rounded-xl p-3 text-center" style={{ background: `${p1}0d`, border: `1px solid ${p1}22` }}>
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <p className="text-[11px] text-gray-500 font-semibold">{item.label}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => { window.location.href = eventLandingUrl; }}
              className="mt-8 px-10 py-3 rounded-xl text-white font-bold hover:opacity-90 transition relative"
              style={{ background: `linear-gradient(90deg, ${p1}, ${p2})`, boxShadow: `0 6px 20px ${p1}40` }}
            >
              Back to Event
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
