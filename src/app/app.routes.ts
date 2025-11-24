import { Routes } from '@angular/router';

import { DashboardComponent } from './dashboard/dashboard/dashboard.component';
import { AuthComponent } from './pages/auth/auth.component';
import { ProductListComponent } from './dashboard/product-list/product-list.component';
import { InvestmentSimulatorComponent } from './dashboard/investment-simulator/investment-simulator.component';

export const routes: Routes = [
    {path: '', component: AuthComponent},
    {path: 'dashboard', component: DashboardComponent},
    {path: 'product-list', component: ProductListComponent},
    {path: 'investment-simulator', component: InvestmentSimulatorComponent}
];
