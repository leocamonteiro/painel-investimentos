import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'profileRiskColor'
})
export class ProfileRiskColorPipe implements PipeTransform {

  transform(perfil: string): string {
    switch (perfil.toLowerCase()) {
      case 'conservador':
        return 'var(--dsc-color-limao-90)';
      case 'moderado':
        return 'var(--dsc-color-tangerina-90)'; 
      case 'agressivo':
        return 'var(--dsc-color-goiaba-90)';
      default:
        return '#7F8C8D';
    }
  }
}
