import { TestBed } from '@angular/core/testing';
import { InvestmentChartComponent } from './investment-chart.component';
import { InvestmentService } from '../../services/investment.service';
import { of, throwError } from 'rxjs';
import { InvestmentModel } from '../../models/investment.model';

jest.mock('@swimlane/ngx-charts', () => ({}));

// Mock do InvestmentService
class MockInvestmentService {
  obterInvestimentos = jest.fn();
}

describe('InvestmentChartComponent', () => {
  let component: InvestmentChartComponent;
  let investmentService: MockInvestmentService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        { provide: InvestmentService, useClass: MockInvestmentService }
      ]
    }).compileComponents();

    investmentService = TestBed.inject(InvestmentService) as unknown as MockInvestmentService;
    component = new InvestmentChartComponent(investmentService as any);
    component.clientId = 123; // simula o @Input
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar investimentos e calcular resultados e total', () => {
    const mockData: InvestmentModel[] = [
      { id: 1, tipo: 'Renda Fixa', valor: 1000, rentabilidade: 5, data: '2025-01-01' },
      { id: 2, tipo: 'Ações', valor: 2000, rentabilidade: 10, data: '2025-01-02' }
    ];

    investmentService.obterInvestimentos.mockReturnValue(of(mockData));

    component.ngOnInit();

    expect(component.investimentos).toEqual(mockData);
    expect(component.resultados).toEqual([
      { name: 'Renda Fixa', value: 1000 },
      { name: 'Ações', value: 2000 }
    ]);
    expect(component.totalInvestimentos).toBe(3000);
  });

  it('deve lidar com erro ao carregar investimentos', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    investmentService.obterInvestimentos.mockReturnValue(throwError(() => new Error('Erro ao carregar')));

    component.ngOnInit();

    expect(consoleSpy).toHaveBeenCalledWith(expect.any(Error));
    consoleSpy.mockRestore();
  });
});