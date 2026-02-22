import { API_CONFIG } from './api.config';
import { StorageService } from './storage.service';
import { AuthService } from './auth.service';
import { Account, Transaction, DashboardData, TransferRequest } from '@/types';

class ApiServiceClass {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    retry = true
  ): Promise<T> {
    const token = await StorageService.getAccessToken();
    
    if (!token) {
      throw new Error('Non authentifié');
    }

    const url = `${API_CONFIG.BASE_URL}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    // Si le token est expiré, essayer de le rafraîchir
    if (response.status === 401 && retry) {
      try {
        await AuthService.refreshToken();
        return this.request<T>(endpoint, options, false);
      } catch (error) {
        // Si le refresh échoue, déconnecter l'utilisateur
        await AuthService.logout();
        throw new Error('Session expirée, veuillez vous reconnecter');
      }
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Une erreur est survenue' }));
      throw new Error(error.message || `Erreur ${response.status}`);
    }

    return response.json();
  }

  // Dashboard
  async getDashboard(clientId: number): Promise<DashboardData> {
    return this.request<DashboardData>(
      API_CONFIG.ENDPOINTS.DASHBOARD(clientId)
    );
  }

  // Accounts
  async getAccounts(clientId: number): Promise<Account[]> {
    return this.request<Account[]>(
      API_CONFIG.ENDPOINTS.ACCOUNTS_BY_CLIENT(clientId)
    );
  }

  async getAccountById(accountId: number): Promise<Account> {
    return this.request<Account>(
      API_CONFIG.ENDPOINTS.ACCOUNT_BY_ID(accountId)
    );
  }

  // Transactions
  async getTransactionsByAccount(accountId: number): Promise<Transaction[]> {
    return this.request<Transaction[]>(
      API_CONFIG.ENDPOINTS.TRANSACTIONS_BY_ACCOUNT(accountId)
    );
  }

  async getTransactionById(transactionId: number): Promise<Transaction> {
    return this.request<Transaction>(
      API_CONFIG.ENDPOINTS.TRANSACTION_BY_ID(transactionId)
    );
  }

  async createTransfer(transfer: TransferRequest): Promise<Transaction> {
    return this.request<Transaction>(
      API_CONFIG.ENDPOINTS.CREATE_TRANSACTION,
      {
        method: 'POST',
        body: JSON.stringify(transfer),
      }
    );
  }

  // Client Profile
  async getClientProfile(clientId: number) {
    return this.request(
      `${API_CONFIG.ENDPOINTS.CLIENT_PROFILE}/${clientId}`
    );
  }

  async updateClientProfile(clientId: number, data: any) {
    return this.request(
      `${API_CONFIG.ENDPOINTS.CLIENT_PROFILE}/${clientId}`,
      {
        method: 'PUT',
        body: JSON.stringify(data),
      }
    );
  }
}

export const ApiService = new ApiServiceClass();
