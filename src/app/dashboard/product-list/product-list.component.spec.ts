import { ProductListComponent } from './product-list.component';
import { of, throwError } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { ProductModel } from '../../models/product.model';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let productServiceMock: jest.Mocked<ProductService>;

  beforeEach(() => {
    productServiceMock = {
      obterListaProdutos: jest.fn()
    } as any;

    component = new ProductListComponent(productServiceMock);
    // Simula o template para a coluna "Simular"
    component.dataEdit = {} as any;
  });

  it('deve carregar lista de produtos e criar colunas no ngOnInit', () => {
    const mockProducts: ProductModel[] = [
      { id: 1, nome: 'CDB Premium', tipo: 'CDB', rentabilidade: 0.12, risco: 'baixo' },
      { id: 2, nome: 'LCI Plus', tipo: 'LCI', rentabilidade: 0.10, risco: 'baixo' }
    ];

    productServiceMock.obterListaProdutos.mockReturnValue(of(mockProducts));

    component.ngOnInit();

    expect(productServiceMock.obterListaProdutos).toHaveBeenCalled();
    expect(component.listaProdutos).toEqual(mockProducts);
    expect(component.colunas.length).toBe(5); // Nome, Tipo, Rentabilidade, Risco, Simular
    expect(component.colunas[0].title).toBe('Nome');
    expect(component.colunas[4].title).toBe('Simular');
  });

  it('não deve quebrar se ocorrer erro ao carregar produtos', () => {
    productServiceMock.obterListaProdutos.mockReturnValue(throwError(() => new Error('Erro API')));

    component.ngOnInit();

    expect(productServiceMock.obterListaProdutos).toHaveBeenCalled();
    expect(component.listaProdutos).toBeUndefined();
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