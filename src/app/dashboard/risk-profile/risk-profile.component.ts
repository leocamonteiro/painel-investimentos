import { Component, OnInit, Input } from '@angular/core';

import { RecommendedProductsComponent } from '../recommended-products/recommended-products.component';
import { ProfileService } from '../../services/profile.service';
import { ProfileModel } from '../../models/profile.model';
import { ProfileRiskColorPipe } from '../../pipes/profile-risk-color.pipe';

@Component({
  selector: 'app-risk-profile',
  imports: [RecommendedProductsComponent, ProfileRiskColorPipe],
  templateUrl: './risk-profile.component.html',
  styleUrl: './risk-profile.component.scss'
})
export class RiskProfileComponent implements OnInit {
  perfilCliente!: ProfileModel;
  @Input() clientId: number = 0;

  constructor (private profileService: ProfileService){}

  ngOnInit(): void {
    this.profileService.obterPerfil(this.clientId).subscribe({
      next: (data) => {this.perfilCliente = data},
      error: (err) => {err},
      complete: () => console.log(this.perfilCliente)
    })
  }
}
