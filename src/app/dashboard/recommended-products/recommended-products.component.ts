import { Component, OnInit, TemplateRef, ViewChild, Input } from '@angular/core';

import { DscTableColumn, DscTableColumnBuilder, DscTableComponent } from 'sidsc-components/dsc-table';
import { MatIconModule } from '@angular/material/icon';

import { ProductService } from '../../services/product.service';
import { ProductModel } from '../../models/product.model';

@Component({
  selector: 'app-recommended-products',
  imports: [DscTableComponent, MatIconModule],
  templateUrl: './recommended-products.component.html',
  styleUrl: './recommended-products.component.scss'
})

export class RecommendedProductsComponent implements OnInit {
  @Input() riscoPerfil: string = '';
  listaProdutosRecomendados: ProductModel[] = [];
  colunas: DscTableColumn[] = [];
  @ViewChild('dataEdit', { static: true }) dataEdit!: TemplateRef<any>;

  constructor(private productService: ProductService){}

  ngOnInit(): void {
    this.productService.obterListaProdutosRecomendados(this.riscoPerfil).subscribe({
      next: (data) => {this.listaProdutosRecomendados = data},
      error: (err) => {err},
      complete: () => this.colunas = this.criaColunas()
    })

  }

  private criaColunas(): DscTableColumn[] {
    return [
      DscTableColumnBuilder.instance()
        .property('nome')
        .title('Nome')
        .value((obj: ProductModel) => obj.nome)
        .build(),
      DscTableColumnBuilder.instance()
        .property('tipo')
        .title('Tipo')
        .value((obj: ProductModel) => obj.tipo)
        .build(),
        DscTableColumnBuilder.instance()
        .property('rentabilidade')
        .title('Rentabilidade')
        .value((obj: ProductModel) => obj.rentabilidade)
        .build(),
        DscTableColumnBuilder.instance()
        .property('risco')
        .title('Risco')
        .value((obj: ProductModel) => obj.risco)
        .build(),
      DscTableColumnBuilder.instance()
        .property('edit')
        .title('Simular')
        .headerAlign('center')
        .bodyCellAlign('center')
        .template(this.dataEdit)
        .build(),
    ]
  }

}

