import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard/auth.guard';
import { LoginComponent } from './features/auth/login/login';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout';
import { HomeComponent } from './features/home/home';
import { AssetsComponent } from './features/assets/assets';
import { EnrichDescriptionComponent } from './features/enrich-description/enrich-description';
import { CapacityMappingComponent } from './features/capacity-mapping/capacity-mapping';
import { ReportsComponent } from './features/reports/reports';
import { UserManagementComponent } from './features/user-management/user-management';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'assets', component: AssetsComponent },
      { path: 'enrich-description', component: EnrichDescriptionComponent },
      { path: 'capacity-mapping', component: CapacityMappingComponent },
      { path: 'reports', component: ReportsComponent },
      { path: 'user-management', component: UserManagementComponent }
    ]
  },

  { path: '**', redirectTo: 'login' }
];