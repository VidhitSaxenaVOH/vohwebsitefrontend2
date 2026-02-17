// src/types/submitStory.types.ts

export interface CreateSubmitStoryDto {
  name: string;
  mobile: string;
  email: string;
  designation: string;
  company_name: string;
  description: string;

  file_url?: string;
  file_name?: string;
  file_size?: number;
  file_type?: string;
}

export interface SubmitStoryResponse {
  message: string;
  story?: {
    id: number;
  };
}
