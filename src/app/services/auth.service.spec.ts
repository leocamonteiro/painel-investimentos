import { AuthService } from './auth.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { Loginresponse } from '../models/loginresponse';

describe('AuthService (sem TestBed)', () => {
  let service: AuthService;
  let httpClientMock: jest.Mocked<HttpClient>;
  let routerMock: jest.Mocked<Router>;

  beforeEach(() => {
    httpClientMock = {
      post: jest.fn()
    } as any;

    routerMock = {
      navigate: jest.fn()
    } as any;

    service = new AuthService(httpClientMock, routerMock);
    localStorage.clear();
  });

  it('deve chamar API de login e retornar resposta', (done) => {
    const mockResponse: Loginresponse = { token: 'abc123', nome: 'Leonardo', clienteId: 1 };
    httpClientMock.post.mockReturnValue(of(mockResponse));

    service.login('teste@teste.com', '123456').subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(httpClientMock.post).toHaveBeenCalledWith(
        expect.stringContaining('autenticacao/login/'),
        { email: 'teste@teste.com', senha: '123456' }
      );
      done();
    });
  });

  it('deve salvar dados no localStorage e navegar para dashboard', () => {
    service.salvarDadosLogin('token123', 'Leonardo', 10);

    expect(localStorage.getItem('token')).toBe('token123');
    expect(localStorage.getItem('nomeUsuario')).toBe('Leonardo');
    expect(localStorage.getItem('clienteId')).toBe('10');
    expect(service.estaAutenticado()).toBe(true);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

  it('deve fazer logout e limpar localStorage', () => {
    localStorage.setItem('token', 'token123');
    localStorage.setItem('nomeUsuario', 'Leonardo');
    localStorage.setItem('clienteId', '10');

    service.logout();

    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('nomeUsuario')).toBeNull();
    expect(localStorage.getItem('clienteId')).toBeNull();
    expect(service.estaAutenticado()).toBe(false);
    expect(routerMock.navigate).toHaveBeenCalledWith(['']);
  });
});