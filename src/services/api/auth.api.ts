/**
 * Authentication API Service
 * Path: website/services/api/auth.api.ts
 */

import { getApiUrl } from '@/lib/api/config';

export interface SignupData {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role_id?: number;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  user: {
    id: number;
    name: string;
    email: string;
    phone?: string;
    role_id: number;
    role_name: string;
    created_at: string;
  };
  token: string;
}

export interface GoogleAuthData {
  id_token: string;
  name: string;
  email: string;
  photo?: string;
}

export interface AuthErrorResponse {
  error: string;
  details?: string;
}

export class AuthApiService {
  private endpoint = '/api/auth';

  /**
   * Sign up new user
   */
  async signup(data: SignupData): Promise<AuthResponse> {
    const url = getApiUrl(`${this.endpoint}/signup`);


    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email.toLowerCase().trim(),
          password: data.password,
          phone: data.phone || null,
          role_id: data.role_id || 1, // Default to user role
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || 'Failed to create account');
      }


      // Store token in localStorage
      if (responseData.token) {
        localStorage.setItem('auth_token', responseData.token);
        localStorage.setItem('user', JSON.stringify(responseData.user));
        window.dispatchEvent(new Event('auth:changed'));
      }

      return responseData;

    } catch (error) {
      throw error;
    }
  }

  /**
   * Login user
   */
  async login(data: LoginData): Promise<AuthResponse> {
    const url = getApiUrl(`${this.endpoint}/login`);


    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email.toLowerCase().trim(),
          password: data.password,
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || 'Failed to login');
      }


      // Store token in localStorage
      if (responseData.token) {
        localStorage.setItem('auth_token', responseData.token);
        localStorage.setItem('user', JSON.stringify(responseData.user));
        window.dispatchEvent(new Event('auth:changed'));
      }

      return responseData;

    } catch (error) {
      throw error;
    }
  }

  /**
   * Google Sign-In — sends Firebase ID token to backend
   */
  async googleAuth(data: GoogleAuthData): Promise<AuthResponse> {
    const url = getApiUrl(`${this.endpoint}/google`);


    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id_token: data.id_token,
          name: data.name,
          email: data.email.toLowerCase().trim(),
          photo: data.photo || null,
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || 'Google sign-in failed');
      }


      // Store token in localStorage
      if (responseData.token) {
        localStorage.setItem('auth_token', responseData.token);
        localStorage.setItem('user', JSON.stringify(responseData.user));
        window.dispatchEvent(new Event('auth:changed'));
      }

      return responseData;

    } catch (error) {
      throw error;
    }
  }

  /**
   * Logout user
   */
  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  }

  /**
   * Get current user from localStorage
   */
  getCurrentUser(): AuthResponse['user'] | null {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }

  /**
   * Get auth token from localStorage
   */
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

// Export singleton instance
export const authApi = new AuthApiService();