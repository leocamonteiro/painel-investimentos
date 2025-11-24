import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { AuthComponent } from './auth.component';
import { AuthService } from '../../services/auth.service';
import { of, throwError } from 'rxjs';

// Mock do AuthService
class MockAuthService {
  login = jest.fn();
  salvarDadosLogin = jest.fn();
}

describe('AuthComponent', () => {
  let component: AuthComponent;
  let authService: MockAuthService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        FormBuilder,
        { provide: AuthService, useClass: MockAuthService }
      ]
    }).compileComponents();

    authService = TestBed.inject(AuthService) as unknown as MockAuthService;
    const fb = TestBed.inject(FormBuilder);
    component = new AuthComponent(fb, authService as any);
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar o formulário no ngOnInit', () => {
    component.ngOnInit();
    expect(component.loginForm).toBeDefined();
    expect(component.loginForm.controls['email']).toBeDefined();
    expect(component.loginForm.controls['senha']).toBeDefined();
  });

  it('deve exibir erro se formulário for inválido ao tentar login', () => {
    component.ngOnInit();
    component.loginForm.setValue({ email: '', senha: '' });

    component.onLogin();

    expect(component.erro).toBe('Preencha os campos corretamente.');
    expect(authService.login).not.toHaveBeenCalled();
  });

  it('deve chamar login e salvar dados ao sucesso', () => {
    component.ngOnInit();
    component.loginForm.setValue({ email: 'teste@teste.com', senha: '123456' });

    const mockResponse = { token: 'abc123', nome: 'Leonardo', clienteId: 10 };
    authService.login.mockReturnValue(of(mockResponse));

    component.onLogin();

    expect(authService.login).toHaveBeenCalledWith('teste@teste.com', '123456');
    expect(authService.salvarDadosLogin).toHaveBeenCalledWith('abc123', 'Leonardo', 10);
    expect(component.erro).toBe('');
  });

  it('deve exibir erro ao falhar no login', () => {
    component.ngOnInit();
    component.loginForm.setValue({ email: 'teste@teste.com', senha: '123456' });

    authService.login.mockReturnValue(throwError(() => new Error('Erro')));

    component.onLogin();

    expect(component.erro).toBe('Usuário ou senha inválidos.');
  });
})
