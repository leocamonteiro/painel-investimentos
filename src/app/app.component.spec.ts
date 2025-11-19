import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AuthService } from './services/auth.service';

// Mock do AuthService
class MockAuthService {
  estaAutenticado = jest.fn();
  logout = jest.fn();
}

// Mock do Router
class MockRouter {
  navigate = jest.fn();
}

describe('AppComponent', () => {
  let component: AppComponent;
  let authService: MockAuthService;
  let router: MockRouter;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [],
      providers: [
        { provide: AuthService, useClass: MockAuthService },
        { provide: Router, useClass: MockRouter }
      ]
    }).compileComponents();

    authService = TestBed.inject(AuthService) as unknown as MockAuthService;
    router = TestBed.inject(Router) as unknown as MockRouter;

    component = new AppComponent(authService as any, router as any);
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve ter o título "painel-investimentos"', () => {
    expect(component.title).toBe('painel-investimentos');
  });


  it('showButtons deve refletir estado de autenticação', () => {
    authService.estaAutenticado.mockReturnValue(true);
    component = new AppComponent(authService as any, router as any);
    expect(component.showButtons()).toBe(true);
  
    authService.estaAutenticado.mockReturnValue(false);
    component = new AppComponent(authService as any, router as any);
    expect(component.showButtons()).toBe(false);
  });
  

  describe('buttonClickHandlers', () => {
    it('deve chamar logout ao clicar em Logout', () => {
      component.buttonClickHandlers['Logout']();
      expect(authService.logout).toHaveBeenCalled();
    });
    
    it('deve navegar para /dashboard ao clicar em Dashboard', () => {
      component.buttonClickHandlers['Dashboard']();
      expect(router.navigate).toHaveBeenCalledWith(['/dashboard']);
    });
    
    it('deve navegar para /product-list ao clicar em Produtos', () => {
      component.buttonClickHandlers['Produtos']();
      expect(router.navigate).toHaveBeenCalledWith(['/product-list']);
    });
    
    it('deve navegar para /investment-simulator ao clicar em Simular', () => {
      component.buttonClickHandlers['Simular']();
      expect(router.navigate).toHaveBeenCalledWith(['/investment-simulator']);
    });
  });
});