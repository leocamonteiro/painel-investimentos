import { ProfileService } from './profile.service';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { Enviroment } from '../enviroment/enviroment';
import { ProfileModel } from '../models/profile.model';

describe('ProfileService (sem TestBed)', () => {
  let service: ProfileService;
  let httpClientMock: jest.Mocked<HttpClient>;

  beforeEach(() => {
    httpClientMock = {
      get: jest.fn()
    } as any;

    service = new ProfileService(httpClientMock);
  });

  it('deve obter perfil chamando a API corretamente', (done) => {
    const clientId = 123;
    const mockProfile: ProfileModel = {
      clienteId: clientId,
      perfil: 'moderado',
      descricao: 'Perfil adequado para investimentos equilibrados',
      pontuacao: 35
    };

    httpClientMock.get.mockReturnValue(of(mockProfile));

    service.obterPerfil(clientId).subscribe(response => {
      expect(response).toEqual(mockProfile);
      expect(httpClientMock.get).toHaveBeenCalledWith(
        `${Enviroment.apiUrl}perfil-risco/${clientId}`
      );
      done();
    });
  });
});