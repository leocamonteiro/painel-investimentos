import { InvestmentSimulatorComponent } from './investment-simulator.component';
import { FormBuilder } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { InvestmentService } from '../../services/investment.service';
import { ProductService } from '../../services/product.service';
import { ProductModel } from '../../models/product.model';

describe('InvestmentSimulatorComponent', () => {
  let component: InvestmentSimulatorComponent;
  let fb: FormBuilder;
  let investmentServiceMock: jest.Mocked<InvestmentService>;
  let productServiceMock: jest.Mocked<ProductService>;

  beforeEach(() => {
    fb = new FormBuilder();

    investmentServiceMock = {
      simularInvestimentos: jest.fn()
    } as any;

    productServiceMock = {
      obterListaProdutos: jest.fn()
    } as any;

    component = new InvestmentSimulatorComponent(fb, investmentServiceMock, productServiceMock);
  });

  it('deve inicializar o formulário e carregar opções de produtos', () => {
    const mockProducts: ProductModel[] = [
      { id: 1, nome: 'CDB Premium', tipo: 'CDB', rentabilidade: 0.12, risco: 'baixo' },
      { id: 2, nome: 'LCI Plus', tipo: 'LCI', rentabilidade: 0.10, risco: 'baixo' }
    ];

    productServiceMock.obterListaProdutos.mockReturnValue(of(mockProducts));

    component.ngOnInit();

    expect(component.simulatorForm).toBeDefined();
    expect(productServiceMock.obterListaProdutos).toHaveBeenCalled();
  });

  it('deve definir erro se falhar ao carregar produtos', () => {
    productServiceMock.obterListaProdutos.mockReturnValue(throwError(() => new Error('Erro API')));

    component.ngOnInit();

    expect(component.erro).toBe('Erro ao carregar produtos.');
  });

  it('deve definir erro se formulário for inválido ao simular', () => {
    component.ngOnInit();
    component.simulatorForm.setValue({ type: '', valor: '', term: '' });

    component.onSimulate();

    expect(component.erro).toBe('Preencha todos os campos corretamente.');
    expect(investmentServiceMock.simularInvestimentos).not.toHaveBeenCalled();
  });

  it('deve chamar simulação e atualizar resultado se formulário for válido', () => {
    const mockResponse = { rendimento: 150, total: 1150 };
    investmentServiceMock.simularInvestimentos.mockReturnValue(of(mockResponse));

    component.ngOnInit();
    component.simulatorForm.setValue({ type: 'CDB', valor: 1000, term: 12 });

    component.onSimulate();

    expect(investmentServiceMock.simularInvestimentos).toHaveBeenCalledWith(1000, 12, 'CDB');
    expect(component.simulacaoResultado).toEqual(mockResponse);
    expect(component.colunas.length).toBeGreaterThan(0);
  });

  it('deve definir erro se simulação falhar', () => {
    investmentServiceMock.simularInvestimentos.mockReturnValue(throwError(() => new Error('Erro API')));

    component.ngOnInit();
    component.simulatorForm.setValue({ type: 'CDB', valor: 1000, term: 12 });

    component.onSimulate();

    expect(component.erro).toBe('Erro ao simular investimento. Tente novamente.');
  });

  it('criaColunas deve retornar colunas configuradas corretamente', () => {
    const colunas = component.criaColunas();
    expect(colunas.length).toBe(3);
    expect(colunas[0].title).toBe('Mês');
    expect(colunas[1].title).toBe('Valor acumulado');
    expect(colunas[2].title).toBe('Rentabilidade ao mês');
  });
});