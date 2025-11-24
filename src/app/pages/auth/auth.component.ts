import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

import { DscInputComponent } from "sidsc-components/dsc-input";
import { DscButtonComponent } from 'sidsc-components/dsc-button';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  imports: [DscInputComponent, DscButtonComponent, ReactiveFormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss'
})

export class AuthComponent implements OnInit {
  loginForm!: FormGroup;
  erro: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.erro = 'Preencha os campos corretamente.';
      return;
    }

    const { email, senha } = this.loginForm.value;

    this.authService.login(email, senha).subscribe({
      next: (res) => {
        this.authService.salvarDadosLogin(res.token, res.nome, res.clienteId);
      },
      error: () => {
        this.erro = 'Usuário ou senha inválidos.';
      }
    });
  }
}




