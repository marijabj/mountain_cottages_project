import { Routes } from '@angular/router';
import { PocetnaComponent } from './pocetna/pocetna.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ProfilComponent } from './profil/profil.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { AdministratorComponent } from './administrator/administrator.component';
import { AdminKorisniciComponent } from './admin-korisnici/admin-korisnici.component';
import { RezervacijeComponent } from './rezervacije/rezervacije.component';
import { VikendiceComponent } from './vikendice/vikendice.component';
import { DetaljiVikendiceComponent } from './detalji-vikendice/detalji-vikendice.component';
import { AdminVikendiceComponent } from './admin-vikendice/admin-vikendice.component';
import { StatistikaComponent } from './statistika/statistika.component';

export const routes: Routes = [
    {path: "", component: PocetnaComponent},
    {path: "login", component: LoginComponent},
    {path: "register", component: RegisterComponent},
    {path: "profil", component: ProfilComponent},
    {path: "promena-lozinke", component: ChangePasswordComponent},
    {path: "admin-login", component: AdminLoginComponent},
    {path: "admin", component: AdministratorComponent},
    {path: "admin-korisnici", component: AdminKorisniciComponent},
    {path: "admin-vikendice", component: AdminVikendiceComponent},
    {path: "rezervacije", component: RezervacijeComponent},
    {path: "vikendice", component: VikendiceComponent},
    {path: "detalji-vikendice/:naziv", component: DetaljiVikendiceComponent},
    {path: "statistika", component: StatistikaComponent}
];
