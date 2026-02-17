// src/services/api/submitStory.api.ts

import { SubmitStoryResponse } from "@/types/submitStory.types";
import { getApiUrl } from "@/lib/api/config";

class SubmitStoryApi {
  private endpoint = "/api/submit-your-story";

  async createStory(
    formData: FormData
  ): Promise<SubmitStoryResponse> {
    const url = getApiUrl(this.endpoint);

    try {
      const response = await fetch(url, {
        method: "POST",
        body: formData, // ✅ NO content-type header
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to submit story");
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }
}

export const submitStoryApi = new SubmitStoryApi();
