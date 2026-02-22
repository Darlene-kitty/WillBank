import { API_CONFIG } from './api.config';
import { StorageService } from './storage.service';
import { AuthResponse, LoginRequest, RegisterRequest, ChangePasswordRequest } from '@/types';

class AuthServiceClass {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_CONFIG.BASE_URL}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Une erreur est survenue' }));
      throw new Error(error.message || `Erreur ${response.status}`);
    }

    return response.json();
  }

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>(
      API_CONFIG.ENDPOINTS.LOGIN,
      {
        method: 'POST',
        body: JSON.stringify(credentials),
      }
    );

    // Sauvegarder les tokens et les données utilisateur
    await StorageService.saveTokens(response.accessToken, response.refreshToken);
    await StorageService.saveUserData(response.client);

    return response;
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>(
      API_CONFIG.ENDPOINTS.REGISTER,
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    );

    // Sauvegarder les tokens et les données utilisateur
    await StorageService.saveTokens(response.accessToken, response.refreshToken);
    await StorageService.saveUserData(response.client);

    return response;
  }

  async refreshToken(): Promise<AuthResponse> {
    const refreshToken = await StorageService.getRefreshToken();
    
    if (!refreshToken) {
      throw new Error('Aucun refresh token disponible');
    }

    const response = await this.request<AuthResponse>(
      API_CONFIG.ENDPOINTS.REFRESH,
      {
        method: 'POST',
        body: JSON.stringify({ refreshToken }),
      }
    );

    // Mettre à jour les tokens
    await StorageService.saveTokens(response.accessToken, response.refreshToken);
    await StorageService.saveUserData(response.client);

    return response;
  }

  async changePassword(data: ChangePasswordRequest): Promise<void> {
    const token = await StorageService.getAccessToken();
    
    if (!token) {
      throw new Error('Non authentifié');
    }

    await this.request(
      API_CONFIG.ENDPOINTS.CHANGE_PASSWORD,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      }
    );
  }

  async logout(): Promise<void> {
    await StorageService.clearAll();
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await StorageService.getAccessToken();
    return !!token;
  }

  async getCurrentUser() {
    return await StorageService.getUserData();
  }
}

export const AuthService = new AuthServiceClass();
