import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';

import { DscHeaderComponent } from "sidsc-components/dsc-header";
import { DscFooterComponent } from "sidsc-components/dsc-footer";
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet, 
    DscHeaderComponent, 
    DscFooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'painel-investimentos';
  // Signal que monitora se o usuário está logado, se estiver mostra os botões no Header
  showButtons = computed(() => this.authService.estaAutenticado())

  constructor(
    private authService: AuthService,
    private router: Router
  ){}

  // Implementação dos botões do Header se o usuário estiver logado
  buttonClickHandlers = {
    'Logout': () => this.authService.logout(),
    'Dashboard': () => this.router.navigate(['/dashboard']),   
    'Produtos': () => this.router.navigate(['/product-list']),   
    'Simular': () => this.router.navigate(['/investment-simulator'])
  }

}
