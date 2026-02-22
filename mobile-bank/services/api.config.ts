// Configuration de l'API
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8080', // API Gateway
  TIMEOUT: 10000,
  ENDPOINTS: {
    // Auth
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    REFRESH: '/api/auth/refresh',
    CHANGE_PASSWORD: '/api/auth/change-password',
    ME: '/api/auth/me',
    
    // Client
    CLIENT_PROFILE: '/api/clients',
    
    // Accounts
    ACCOUNTS: '/api/accounts',
    ACCOUNT_BY_ID: (id: number) => `/api/accounts/${id}`,
    ACCOUNTS_BY_CLIENT: (clientId: number) => `/api/accounts/client/${clientId}`,
    
    // Transactions
    TRANSACTIONS: '/api/transactions',
    TRANSACTION_BY_ID: (id: number) => `/api/transactions/${id}`,
    TRANSACTIONS_BY_ACCOUNT: (accountId: number) => `/api/transactions/account/${accountId}`,
    CREATE_TRANSACTION: '/api/transactions',
    
    // Dashboard
    DASHBOARD: (clientId: number) => `/api/dashboard/client/${clientId}`,
  }
};
