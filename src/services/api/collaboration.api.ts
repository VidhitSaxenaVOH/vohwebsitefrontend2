import { getApiUrl } from "@/lib/api/config";

export interface CollaborationType {
  id: number;
  name: string;
  description: string | null;
  display_order: number;
  is_active: boolean;
}

interface CollaborationTypesResponse {
  count: number;
  collaboration_types: CollaborationType[];
}

export class CollaborationApiService {
  private endpoint = "/api/collaboration-types";

  async getAllCollaborationTypes(
    includeInactive: boolean = false
  ): Promise<CollaborationTypesResponse> {
    const query = includeInactive
      ? "?include_inactive=true"
      : "";

    const url = getApiUrl(`${this.endpoint}${query}`);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch collaboration types");
    }

    return response.json();
  }
}

export const collaborationApi = new CollaborationApiService();
