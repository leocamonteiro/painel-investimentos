import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Enviroment } from '../enviroment/enviroment';
import { ProductModel } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private httpClient: HttpClient) { }

  obterListaProdutos() {
    return this.httpClient.get<ProductModel[]>(`${Enviroment.apiUrl}produtos`)
  }

  obterListaProdutosRecomendados(perfilRisco: string) {
    return this.httpClient.get<ProductModel[]>(`${Enviroment.apiUrl}produtos-recomendados/${perfilRisco}`)    
  }
}
