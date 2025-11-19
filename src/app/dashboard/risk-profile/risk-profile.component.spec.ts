import { TestBed } from '@angular/core/testing';
import { RiskProfileComponent } from './risk-profile.component';
import { ProfileService } from '../../services/profile.service';
import { of, throwError } from 'rxjs';
import { ProfileModel } from '../../models/profile.model';

// Mock do ProfileService
class MockProfileService {
  obterPerfil = jest.fn();
}

describe('RiskProfileComponent', () => {
  let component: RiskProfileComponent;
  let profileService: MockProfileService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        { provide: ProfileService, useClass: MockProfileService }
      ]
    }).compileComponents();

    profileService = TestBed.inject(ProfileService) as unknown as MockProfileService;
    component = new RiskProfileComponent(profileService as any);
    component.clientId = 123; // simula o @Input
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar perfil do cliente no ngOnInit', () => {
    const mockPerfil: ProfileModel = {
      clienteId: 123,
      perfil: 'Conservador',
      descricao: 'Perfil para investidores conservadores',
      pontuacao: 80
    };

    profileService.obterPerfil.mockReturnValue(of(mockPerfil));

    component.ngOnInit();

    expect(profileService.obterPerfil).toHaveBeenCalledWith(123);
    expect(component.perfilCliente).toEqual(mockPerfil);
  });

  it('não deve quebrar ao ocorrer erro no carregamento do perfil', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    profileService.obterPerfil.mockReturnValue(throwError(() => new Error('Erro')));

    component.ngOnInit();

    expect(component.perfilCliente).toBeUndefined();
    consoleSpy.mockRestore();
  });
});