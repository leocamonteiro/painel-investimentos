import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

import { DscSelectComponent } from 'sidsc-components/dsc-select';
import { DscInputCurrencyComponent } from 'sidsc-components/dsc-input-currency';
import { DscButtonComponent } from 'sidsc-components/dsc-button';
import { DscTableComponent } from 'sidsc-components/dsc-table';
import { DscTableColumnBuilder, DscTableColumn } from 'sidsc-components/dsc-table';

import { InvestmentService } from '../../services/investment.service';
import { ProductService } from '../../services/product.service';
import { ProductModel } from '../../models/product.model';
import { Option } from '../../models/option.model';

@Component({
  selector: 'app-investment-simulator',
  imports: [
    CommonModule,
    DscSelectComponent,
    DscInputCurrencyComponent, 
    DscButtonComponent, 
    ReactiveFormsModule,
    DscTableComponent
  ],
  templateUrl: './investment-simulator.component.html',
  styleUrl: './investment-simulator.component.scss'
})
export class InvestmentSimulatorComponent implements OnInit {
  simulatorForm!: FormGroup;
  erro: string = '';
  opcoesProdutos!: Option[];
  simulacaoResultado: any = null;
  colunas!: DscTableColumn[];

  constructor(
    private fb: FormBuilder,
    private investmentService: InvestmentService,
    private productService: ProductService
  ){}

  ngOnInit(): void{
    this.simulatorForm = this.fb.group({
      type: ['', [Validators.required]],
      valor: ['', [Validators.required, Validators.minLength(4)]],
      term: ['', [Validators.required, Validators.maxLength(3)]]
    });


    this.productService.obterListaProdutos().subscribe({
      next: (data: ProductModel[]) => {
        this.opcoesProdutos = [...new Set(data.map(produto => produto.tipo))].map(tipo => ({
          label: tipo,
          value: tipo
        }));
      },
      error: (err) => {
        console.error(err);
        this.erro = 'Erro ao carregar produtos.';
      },
      complete: () => console.log('Opções carregadas:', this.opcoesProdutos)
    });
  }

  onSimulate() {
    if (this.simulatorForm.invalid) {
      this.erro = 'Preencha todos os campos corretamente.';
      return;
    }
    const { valor, term, type } = this.simulatorForm.value;
    this.investmentService.simularInvestimentos(valor, term, type).subscribe({
      next: (res) => {
        console.log('Resultado da simulação:', res);
        this.simulacaoResultado = res;
        this.colunas = this.criaColunas();
      },
      error: (err) => {
        console.error(err);
        this.erro = 'Erro ao simular investimento. Tente novamente.';
      }
    });
  }

  criaColunas(): DscTableColumn[] {
    return [
      DscTableColumnBuilder.instance()
        .property('mes')
        .title('Mês')
        .value((obj: any) => obj.mes)
        .build(),
      DscTableColumnBuilder.instance()
        .property('valor')
        .title('Valor acumulado')
        .value((obj: any) => `R$ ${obj.valor.toFixed(2)}`)
        .build(),
      DscTableColumnBuilder.instance()
        .property('rentabilidadeMes')
        .title('Rentabilidade ao mês')
        .value((obj: any) => obj.rentabilidadeMes)
        .build()
    ];
  }
}
