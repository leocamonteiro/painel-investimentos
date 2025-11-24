import { Component, OnInit } from '@angular/core';

import { RiskProfileComponent } from '../risk-profile/risk-profile.component';
import { InvestmentChartComponent } from '../investment-chart/investment-chart.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  imports: [ RiskProfileComponent, InvestmentChartComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  nome?: string
  clientId?: number

  constructor(private authService: AuthService){}

  ngOnInit(): void {
    this.nome = this.authService.obterNomeUsuario() ?? '';
    this.clientId = this.authService.obterClienteId() ?? 0;
  }

}
