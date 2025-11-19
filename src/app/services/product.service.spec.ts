import { ProductService } from './product.service';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { Enviroment } from '../enviroment/enviroment';
import { ProductModel } from '../models/product.model';

describe('ProductService (sem TestBed)', () => {
  let service: ProductService;
  let httpClientMock: jest.Mocked<HttpClient>;

  beforeEach(() => {
    httpClientMock = {
      get: jest.fn()
    } as any;

    service = new ProductService(httpClientMock);
  });

  it('deve obter lista de produtos chamando a API corretamente', (done) => {
    const mockProducts: ProductModel[] = [
      { id: 1, nome: 'CDB Premium', tipo: 'CDB', rentabilidade: 0.12, risco: 'baixo' },
      { id: 2, nome: 'LCI Plus', tipo: 'LCI', rentabilidade: 0.10, risco: 'baixo' }
    ];

    httpClientMock.get.mockReturnValue(of(mockProducts));

    service.obterListaProdutos().subscribe(response => {
      expect(response).toEqual(mockProducts);
      expect(httpClientMock.get).toHaveBeenCalledWith(`${Enviroment.apiUrl}produtos`);
      done();
    });
  });

  it('deve obter lista de produtos recomendados chamando a API corretamente', (done) => {
    const perfilRisco = 'moderado';
    const mockRecommendedProducts: ProductModel[] = [
      { id: 3, nome: 'Fundo Moderado', tipo: 'Fundo', rentabilidade: 0.08, risco: 'moderado' }
    ];

    httpClientMock.get.mockReturnValue(of(mockRecommendedProducts));

    service.obterListaProdutosRecomendados(perfilRisco).subscribe(response => {
      expect(response).toEqual(mockRecommendedProducts);
      expect(httpClientMock.get).toHaveBeenCalledWith(
        `${Enviroment.apiUrl}produtos-recomendados/${perfilRisco}`
      );
      done();
    });
  });
});