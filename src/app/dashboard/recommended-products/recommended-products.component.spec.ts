import { RecommendedProductsComponent } from './recommended-products.component';
import { of, throwError } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { ProductModel } from '../../models/product.model';

describe('RecommendedProductsComponent', () => {
  let component: RecommendedProductsComponent;
  let productServiceMock: jest.Mocked<ProductService>;

  beforeEach(() => {
    productServiceMock = {
      obterListaProdutosRecomendados: jest.fn()
    } as any;

    component = new RecommendedProductsComponent(productServiceMock);
    component.dataEdit = {} as any; // Simula o template para coluna "Simular"
    component.riscoPerfil = 'moderado';
  });

  it('deve carregar lista de produtos recomendados e criar colunas no ngOnInit', () => {
    const mockProducts: ProductModel[] = [
      { id: 1, nome: 'Fundo Moderado', tipo: 'Fundo', rentabilidade: 0.08, risco: 'moderado' },
      { id: 2, nome: 'CDB Premium', tipo: 'CDB', rentabilidade: 0.12, risco: 'moderado' }
    ];

    productServiceMock.obterListaProdutosRecomendados.mockReturnValue(of(mockProducts));

    component.ngOnInit();

    expect(productServiceMock.obterListaProdutosRecomendados).toHaveBeenCalledWith('moderado');
    expect(component.listaProdutosRecomendados).toEqual(mockProducts);
    expect(component.colunas.length).toBe(5); // Nome, Tipo, Rentabilidade, Risco, Simular
    expect(component.colunas[0].title).toBe('Nome');
    expect(component.colunas[4].title).toBe('Simular');
  });

  it('não deve quebrar se ocorrer erro ao carregar produtos recomendados', () => {
    productServiceMock.obterListaProdutosRecomendados.mockReturnValue(throwError(() => new Error('Erro API')));

    component.ngOnInit();

    expect(productServiceMock.obterListaProdutosRecomendados).toHaveBeenCalledWith('moderado');
    expect(component.listaProdutosRecomendados).toBeUndefined();
    expect(component.colunas).toBeUndefined();
  });

  it('criaColunas deve retornar colunas configuradas corretamente', () => {
    const colunas = (component as any).criaColunas();
    expect(colunas.length).toBe(5);
    expect(colunas[0].title).toBe('Nome');
    expect(colunas[1].title).toBe('Tipo');
    expect(colunas[2].title).toBe('Rentabilidade');
    expect(colunas[3].title).toBe('Risco');
    expect(colunas[4].title).toBe('Simular');
  });
});
