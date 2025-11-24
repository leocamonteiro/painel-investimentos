import { Component, OnInit, Input, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { forkJoin, map } from 'rxjs';

import { InvestmentModel } from '../../models/investment.model';
import { InvestmentService } from '../../services/investment.service';

@Component({
  selector: 'app-investment-chart',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './investment-chart.component.html',
  styleUrls: ['./investment-chart.component.scss']
})
export class InvestmentChartComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() clientId!: number;
  hoje: Date = new Date();
  investimentos: InvestmentModel[] = [];
  resultados: { name: string; series: { name: Date; value: number }[]; total?: number }[] = [];
  totalInvestimentos: number = 0;
  loading: boolean = true;

  chartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: []
  };

  chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    interaction: {
      mode: 'nearest',
      intersect: false
    },
    plugins: {
      legend: {
        position: 'bottom'
      },
      tooltip: {
        callbacks: {
          title: (items) => {
            const date = new Date(items[0].label);
            return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
          },
          label: (item) => `Valor: R$ ${item.formattedValue}`
        }
      }
    },
    scales: {
      x: {
        ticks: {
          callback: (value: any, index: number) => {
            const label = this.chartData.labels?.[index] as string;
            return this.formatarData(new Date(label));
          }
        }
      }
    }
  };

  private resizeObserver!: ResizeObserver;

  constructor(private investmentService: InvestmentService, private elRef: ElementRef) {}

  ngOnInit(): void {
    this.investmentService.obterInvestimentos(this.clientId).subscribe({
      next: (data: InvestmentModel[]) => {
        this.investimentos = data;

        const simulacoes$ = this.investimentos
          .map(inv => {
            const prazoMeses = this.calcularMesesPassados(inv.data);
            if (prazoMeses <= 0) return null;

            return this.investmentService.simularInvestimentos(inv.valor, prazoMeses, inv.tipo)
              .pipe(
                map(simulacao => {
                  const serie: { name: Date; value: number }[] = [];
                  const dataAplicacao = new Date(inv.data);
                  let valorAtual = inv.valor;

                  for (let i = 0; i < prazoMeses; i++) {
                    const mesData = new Date(dataAplicacao.getFullYear(), dataAplicacao.getMonth() + i, 1);
                    const evolucaoMes = simulacao.evolucao[i];
                    if (evolucaoMes) valorAtual = evolucaoMes.valor;

                    serie.push({ name: mesData, value: valorAtual });
                  }

                  return { name: inv.tipo, series: serie };
                })
              );
          })
          .filter(obs => obs !== null);

        if (simulacoes$.length > 0) {
          forkJoin(simulacoes$).subscribe({
            next: (resultados) => {
              this.resultados = resultados.map(item => ({
                ...item,
                total: item.series[item.series.length - 1]?.value || 0
              }));

              // ✅ Atualiza totalInvestimentos com base nos valores atuais
              this.totalInvestimentos = this.resultados.reduce((acc, item) => acc + (item.total || 0), 0);

              // 1. Descobrir menor data e maior data (hoje)
              const todasDatas = this.resultados.flatMap(r => r.series.map(s => s.name));
              const menorData = new Date(Math.min(...todasDatas.map(d => d.getTime())));
              const maiorData = this.hoje;

              // 2. Gerar labels do menor mês até hoje
              const labels: string[] = [];
              let dataAtual = new Date(menorData.getFullYear(), menorData.getMonth(), 1);
              while (dataAtual <= maiorData) {
                labels.push(dataAtual.toISOString());
                dataAtual = new Date(dataAtual.getFullYear(), dataAtual.getMonth() + 1, 1);
              }
              this.chartData.labels = labels;

              // 3. Montar datasets preenchendo meses sem valor com último valor conhecido
              this.chartData.datasets = this.resultados.map(item => {
                let ultimoValor = 0;
                const valores: number[] = labels.map(labelISO => {
                  const labelDate = new Date(labelISO);
                  const ponto = item.series.find(s =>
                    s.name.getFullYear() === labelDate.getFullYear() &&
                    s.name.getMonth() === labelDate.getMonth()
                  );
                  if (ponto) {
                    ultimoValor = ponto.value;
                    return ponto.value;
                  }
                  return ultimoValor; // mantém último valor conhecido
                });

                return {
                  label: item.name,
                  data: valores,
                  borderColor: this.getRandomColor(),
                  fill: false,
                  tension: 0.3
                };
              });

              this.loading = false;
            },
            error: err => {
              console.error('Erro ao simular investimentos:', err);
              this.loading = false;
            }
          });
        } else {
          this.loading = false;
        }
      },
      error: err => {
        console.error('Erro ao obter investimentos:', err);
        this.loading = false;
      },
    });
  }

  ngAfterViewInit(): void {
    const graphBox = this.elRef.nativeElement.querySelector('.graph-box');
    this.resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        const width = entry.contentRect.width;
        const height = entry.contentRect.height || 300;
      }
    });
    if (graphBox) {
      this.resizeObserver.observe(graphBox);
    }
  }

  ngOnDestroy(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
  }

  calcularMesesPassados(dataAplicacaoString: string): number {
    const dataAplicacao = new Date(dataAplicacaoString);
    const hoje = new Date();
    return (hoje.getFullYear() - dataAplicacao.getFullYear()) * 12 +
           (hoje.getMonth() - dataAplicacao.getMonth()) + 1;
  }

  formatarData(date: Date): string {
    if (date instanceof Date) {
      return date.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
    }
    return date;
  }

  getRandomColor(): string {
    return `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;
  }
}
