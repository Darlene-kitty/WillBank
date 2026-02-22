import { Injectable } from '@angular/core';
import { Observable, forkJoin, map, catchError, of } from 'rxjs';
import { ApiService } from './api.service';
import { Dashboard, Statement } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  constructor(private api: ApiService) {}

  getClientDashboard(clientId: number): Observable<Dashboard> {
    // Appeler les services séparément et construire le dashboard
    return forkJoin({
      client: this.api.get<any>(`/api/clients/${clientId}`),
      accounts: this.api.get<any[]>(`/api/accounts/client/${clientId}`).pipe(
        catchError(() => of([]))
      )
    }).pipe(
      map(({ client, accounts }) => {
        // Calculer le solde total
        const totalBalance = accounts.reduce((sum, acc) => sum + (acc.balance || 0), 0);
        
        // Pour l'instant, retourner un dashboard avec des transactions vides
        // car l'endpoint transactions nécessite un accountId
        const dashboard: Dashboard = {
          client: {
            id: client.id,
            firstName: client.firstName,
            lastName: client.lastName,
            email: client.email,
            phone: client.phone,
            address: client.address,
            cin: client.cin
          },
          accounts: accounts.map(acc => ({
            id: acc.id,
            accountNumber: acc.accountNumber,
            accountType: acc.accountType,
            balance: acc.balance,
            clientId: acc.clientId,
            status: acc.status,
            createdAt: acc.createdAt
          })),
          recentTransactions: [],
          totalBalance: totalBalance
        };
        
        return dashboard;
      })
    );
  }

  getAccountStatement(accountId: number, from: string, to: string): Observable<Statement> {
    return this.api.get<Statement>(`/api/statements/${accountId}`, { from, to });
  }
}
