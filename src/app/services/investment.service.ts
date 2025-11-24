import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Enviroment } from '../enviroment/enviroment';
import { InvestmentModel } from '../models/investment.model';

@Injectable({
  providedIn: 'root'
})
export class InvestmentService {

  constructor(private httpClient: HttpClient) { }

  obterInvestimentos(clientId: number){
    return this.httpClient.get<InvestmentModel[]>(`${Enviroment.apiUrl}investimentos/${clientId}`)
  }

  simularInvestimentos(valor: number, prazoMeses: number, tipo: string): Observable<any> {
    const body = { valor, prazoMeses, tipo };
    return this.httpClient.post(`${Enviroment.apiUrl}simular-investimento`, body);
  }

}

