import { InvestmentService } from './investment.service';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { Enviroment } from '../enviroment/enviroment';
import { InvestmentModel } from '../models/investment.model';

describe('InvestmentService (sem TestBed)', () => {
  let service: InvestmentService;
  let httpClientMock: jest.Mocked<HttpClient>;

  beforeEach(() => {
    httpClientMock = {
      get: jest.fn(),
      post: jest.fn()
    } as any;

    service = new InvestmentService(httpClientMock);
  });

  it('deve obter investimentos chamando a API corretamente', (done) => {
    const mockInvestments: InvestmentModel[] = [
      {
        id: 1,
        tipo: 'CDB',
        valor: 1000,
        rentabilidade: 0.12,
        data: '2025-11-19'
      },
      {
        id: 2,
        tipo: 'LCI',
        valor: 2000,
        rentabilidade: 0.10,
        data: '2025-11-19'
      }
    ];

    httpClientMock.get.mockReturnValue(of(mockInvestments));

    service.obterInvestimentos(123).subscribe(response => {
      expect(response).toEqual(mockInvestments);
      expect(httpClientMock.get).toHaveBeenCalledWith(
        `${Enviroment.apiUrl}investimentos/123`
      );
      done();
    });
  });

  it('deve simular investimentos chamando a API corretamente', (done) => {
    const mockResponse = {
      rendimento: 150,
      total: 1150,
      tipo: 'CDB'
    };

    httpClientMock.post.mockReturnValue(of(mockResponse));

    service.simularInvestimentos(1000, 12, 'CDB').subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(httpClientMock.post).toHaveBeenCalledWith(
        `${Enviroment.apiUrl}simular-investimento`,
        { valor: 1000, prazoMeses: 12, tipo: 'CDB' }
      );
      done();
    });
  });
});