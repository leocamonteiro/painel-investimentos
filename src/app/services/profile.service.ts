import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Enviroment } from '../enviroment/enviroment';
import { ProfileModel } from '../models/profile.model';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  constructor(private httpClient: HttpClient) { }

  obterPerfil(clientId: number){
    return this.httpClient.get<ProfileModel>(`${Enviroment.apiUrl}perfil-risco/${clientId}`);
  }

}
