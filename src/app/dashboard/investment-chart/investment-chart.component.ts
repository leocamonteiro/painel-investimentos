import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxChartsModule } from '@swimlane/ngx-charts';

import { InvestmentModel } from '../../models/investment.model';
import { InvestmentService } from '../../services/investment.service';
import { ProfileRiskColorPipe } from '../../pipes/profile-risk-color.pipe';

@Component({
  selector: 'app-investment-chart',
  imports: [CommonModule, NgxChartsModule],
  templateUrl: './investment-chart.component.html',
  styleUrl: './investment-chart.component.scss'
})

export class InvestmentChartComponent implements OnInit {
  @Input() clientId!: number;
  investimentos: InvestmentModel[] = [];
  view: [number, number] = [700, 200];
  resultados: { name: string; value: number }[] = [];
  totalInvestimentos: number = 0;

  constructor(private investmentService: InvestmentService) {}

  ngOnInit(): void {
    this.investmentService.obterInvestimentos(this.clientId).subscribe({
      next: (data: InvestmentModel[]) => {
        this.investimentos = data;
        this.resultados = this.investimentos.map((inv: InvestmentModel) => ({
          name: inv.tipo,
          value: inv.valor
        }));
        this.totalInvestimentos = this.investimentos.reduce((acc, inv) => acc + inv.valor, 0);
      },
      error: (err) => console.error(err),
      complete: () => console.log('Dados carregados:', this.resultados)
    });
  }

  

}
