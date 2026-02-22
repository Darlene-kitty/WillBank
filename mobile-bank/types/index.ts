// Types pour l'application mobile WillBank

export interface Client {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cin: string;
  role: 'CLIENT' | 'ADMIN' | 'AGENT';
  status: 'ACTIVE' | 'BLOCKED' | 'PENDING' | 'SUSPENDED';
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  client: Client;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  address: string;
  cin: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface Account {
  id: number;
  accountNumber: string;
  accountType: 'CHECKING' | 'SAVINGS' | 'BUSINESS';
  balance: number;
  currency: string;
  status: 'ACTIVE' | 'BLOCKED' | 'CLOSED';
  clientId: number;
  iban?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: number;
  transactionType: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER' | 'PAYMENT';
  amount: number;
  currency: string;
  description: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  sourceAccountId: number;
  destinationAccountId?: number;
  createdAt: string;
  completedAt?: string;
}

export interface DashboardData {
  client: Client;
  accounts: Account[];
  totalBalance: number;
  recentTransactions: Transaction[];
  monthlyExpenses: number;
  monthlyIncome: number;
}

export interface Beneficiary {
  id: number;
  name: string;
  accountNumber: string;
  iban?: string;
  bankName: string;
  clientId: number;
  createdAt: string;
}

export interface TransferRequest {
  sourceAccountId: number;
  destinationAccountNumber: string;
  amount: number;
  description: string;
  currency?: string;
}
