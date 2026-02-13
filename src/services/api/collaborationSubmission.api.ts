import { getApiUrl } from "@/lib/api/config";

export interface CreateCollaborationPayload {
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  designation?: string;
  collaboration_type_id: number;
  other_details?: string;
}

interface CreateCollaborationResponse {
  message: string;
  collaboration: any;
}

export class CollaborationSubmissionApiService {
  private endpoint = "/api/collaborations";

  async createCollaboration(
    payload: CreateCollaborationPayload
  ): Promise<CreateCollaborationResponse> {
    const response = await fetch(getApiUrl(this.endpoint), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to submit collaboration");
    }

    return response.json();
  }
}

export const collaborationSubmissionApi =
  new CollaborationSubmissionApiService();
