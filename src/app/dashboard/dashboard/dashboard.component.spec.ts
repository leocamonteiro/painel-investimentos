import { TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { AuthService } from '../../services/auth.service';

// Mock do AuthService
class MockAuthService {
  obterNomeUsuario = jest.fn();
  obterClienteId = jest.fn();
}

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let authService: MockAuthService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useClass: MockAuthService }
      ]
    }).compileComponents();

    authService = TestBed.inject(AuthService) as unknown as MockAuthService;
    component = new DashboardComponent(authService as any);
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar nome e clientId no ngOnInit', () => {
    authService.obterNomeUsuario.mockReturnValue('Leonardo');
    authService.obterClienteId.mockReturnValue(123);

    component.ngOnInit();

    expect(component.nome).toBe('Leonardo');
    expect(component.clientId).toBe(123);
  });

  it('deve atribuir valores padrão quando AuthService retorna null', () => {
    authService.obterNomeUsuario.mockReturnValue(null);
    authService.obterClienteId.mockReturnValue(null);

    component.ngOnInit();

    expect(component.nome).toBe('');
    expect(component.clientId).toBe(0);
  });
});