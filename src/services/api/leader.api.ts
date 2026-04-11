import { getApiUrl } from "@/lib/api/config";

export interface LeaderMember {
  id: number;
  image: string;
  name: string;
  designation: string;
  url?: string;
  display_order: number;
}

export interface LeaderResponse {
  total: number;
  count: number;
  leader_members: LeaderMember[];
}

class LeaderApiService {
  private endpoint = "/api/leaders";

  async getAllLeaderMembers(limit = 20): Promise<LeaderResponse> {
    const url = `${getApiUrl(this.endpoint)}?limit=${limit}`;

    const response = await fetch(url, {
      method: "GET",
      next: { revalidate: 3600 }, // Leaders data rarely changes — cache for 1 hour
    });

    if (!response.ok) {
      throw new Error("Failed to fetch leader members");
    }

    return response.json();
  }
}

export const leaderApi = new LeaderApiService();
