import { ProfileRiskColorPipe } from './profile-risk-color.pipe';

describe('ProfileRiskColorPipe', () => {
  let pipe: ProfileRiskColorPipe;

  beforeEach(() => {
    pipe = new ProfileRiskColorPipe();
  });

  it('deve criar a instância do pipe', () => {
    expect(pipe).toBeTruthy();
  });

  it('deve retornar cor para perfil conservador', () => {
    expect(pipe.transform('conservador')).toBe('var(--dsc-color-limao-90)');
    expect(pipe.transform('Conservador')).toBe('var(--dsc-color-limao-90)');
  });

  it('deve retornar cor para perfil moderado', () => {
    expect(pipe.transform('moderado')).toBe('var(--dsc-color-tangerina-90)');
    expect(pipe.transform('Moderado')).toBe('var(--dsc-color-tangerina-90)');
  });

  it('deve retornar cor para perfil agressivo', () => {
    expect(pipe.transform('agressivo')).toBe('var(--dsc-color-goiaba-90)');
    expect(pipe.transform('Agressivo')).toBe('var(--dsc-color-goiaba-90)');
  });

  it('deve retornar cor padrão para perfil desconhecido', () => {
    expect(pipe.transform('desconhecido')).toBe('#7F8C8D');
    expect(pipe.transform('')).toBe('#7F8C8D');
  });
});