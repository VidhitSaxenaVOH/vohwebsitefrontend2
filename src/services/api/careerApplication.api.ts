import { getApiUrl } from "@/lib/api/config";

export interface CareerApplicationPayload {
  // Basic Details
  full_name: string;
  email: string;
  phone: string;
  current_location: string;
  date_of_birth: string;        // "YYYY-MM-DD"

  // Position
  position: string;
  other_position?: string;      // only when position === "Other"

  // Professional Details
  total_experience_years: number;
  total_experience_months: number;
  current_company: string;
  current_job_title: string;
  current_ctc: string;
  expected_ctc: string;
  notice_period: string;        // "0-15 days" | "15-30 days" | "30-60 days" | "60-90+ days"

  // Short Questions
  why_work: string;
  relevant_experience: string;
  comfortable_fast_paced: boolean;
  has_healthcare_experience: boolean;

  // Consent
  consent: boolean;

  // Files
  resume: File;                 // required
  portfolio?: File;             // optional
  certifications?: File;        // optional
}

export interface CareerApplicationResponse {
  message: string;
  application_id: number;
}

class CareerApplicationApiService {
  private endpoint = "/api/careers";

  async submitApplication(payload: CareerApplicationPayload): Promise<CareerApplicationResponse> {
    const formData = new FormData();

    formData.append("full_name", payload.full_name);
    formData.append("email", payload.email);
    formData.append("phone", payload.phone);
    formData.append("current_location", payload.current_location);
    formData.append("date_of_birth", payload.date_of_birth);

    formData.append("position", payload.position);
    if (payload.other_position) formData.append("other_position", payload.other_position);

    formData.append("total_experience_years", String(payload.total_experience_years));
    formData.append("total_experience_months", String(payload.total_experience_months));
    formData.append("current_company", payload.current_company);
    formData.append("current_job_title", payload.current_job_title);
    formData.append("current_ctc", payload.current_ctc);
    formData.append("expected_ctc", payload.expected_ctc);
    formData.append("notice_period", payload.notice_period);

    formData.append("why_work", payload.why_work);
    formData.append("relevant_experience", payload.relevant_experience);
    formData.append("comfortable_fast_paced", String(payload.comfortable_fast_paced));
    formData.append("has_healthcare_experience", String(payload.has_healthcare_experience));

    formData.append("consent", String(payload.consent));

    // Files — browser sets multipart boundary automatically
    formData.append("resume", payload.resume);
    if (payload.portfolio) formData.append("portfolio", payload.portfolio);
    if (payload.certifications) formData.append("certifications", payload.certifications);

    const response = await fetch(getApiUrl(this.endpoint), {
      method: "POST",
      body: formData,
      // Do NOT set Content-Type — browser sets it with the correct multipart boundary
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || errorData.message || "Failed to submit application");
    }

    return response.json();
  }
}

export const careerApplicationApi = new CareerApplicationApiService();
