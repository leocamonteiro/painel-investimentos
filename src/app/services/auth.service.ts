import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import { Enviroment } from '../enviroment/enviroment';
import { Loginresponse } from '../models/loginresponse';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  estaAutenticado = signal<boolean>(!!localStorage.getItem('token'));

  constructor(
    private httpClient: HttpClient,
    private router: Router
  ) { }

  login(email: string, senha: string): Observable<Loginresponse> {
    return this.httpClient.post<Loginresponse>(`${Enviroment.apiUrl}autenticacao/login/`, { email, senha });
  }

  salvarDadosLogin(token: string, nome: string, clienteId: number): void {
    localStorage.setItem('token', token);
    localStorage.setItem('nomeUsuario', nome);
    localStorage.setItem('clienteId', clienteId.toString());
    this.estaAutenticado.set(true);
    this.router.navigate(['/dashboard']);
  }

  obterToken(): string | null {
    return localStorage.getItem('token');
  }

  obterNomeUsuario(): string | null {
    return localStorage.getItem('nomeUsuario');
  }
 
  obterClienteId(): number | null {
    const id = localStorage.getItem('clienteId');
    return id ? parseInt(id, 10) : null;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('nomeUsuario');
    localStorage.removeItem('clienteId');
    this.estaAutenticado.set(false);
    this.router.navigate(['']);
  }

}
