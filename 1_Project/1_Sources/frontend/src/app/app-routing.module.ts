import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FilesComponent } from './components/files/files-upload/files.component';
import { FilesListComponent } from './components/files/files-list/files-list.component';
import { LoginComponent } from './components/session/login/login.component';
import { PermissionsListComponent } from './components/permissions/permissions-list/permissions-list.component';
import { RecoveryComponent } from './components/session/recovery/recovery.component';
import { RedirectComponent } from './components/redirect/redirect.component';
import { ApuntesComponent } from './components/routes/apuntes/apuntes.component';
import { ExentosComponent } from './components/routes/exentos/exentos.component';
import { CcpComponent } from './components/routes/ccp/ccp.component';
import { UserMyprofileComponent } from './components/users/user-myprofile/user-myprofile.component';
import { UsersListComponent } from './components/users/users-list/users-list.component';

// Componentes de soporte
// import { FilesComponent } from './components/files/files.component';

const routes: Routes = [
  { path: '', component: RedirectComponent, data: { titulo: 'Castillo del Aguila - Redirección' } },
  { path: 'login', component: LoginComponent, data: { titulo: 'Castillo del Aguila - Inicio de sesión' } },
  { path: 'recovery/:token', component: RecoveryComponent, data: { titulo: 'Castillo del Aguila - Regenerar contraseña' } },
  { path: 'users', component: UsersListComponent, data: { titulo: 'Castillo del Aguila - Usuarios' } },
  { path: 'my-profile', component: UserMyprofileComponent, data: { titulo: 'Castillo del Aguila - Perfil del usuario' } },
  { path: 'permissions', component: PermissionsListComponent, data: { titulo: 'Castillo del Aguila - Permisos' } },
  { path: 'apuntes', component: ApuntesComponent, data: { titulo: 'Castillo del Aguila - Apuntes' } },
  { path: 'exentos', component: ExentosComponent, data: { titulo: 'Castillo del Aguila - Exentos' } },
  { path: 'ccp', component: CcpComponent, data: { titulo: 'Castillo del Aguila - CCP' } },
  { path: 'redirect', component: RedirectComponent, data: { titulo: 'Castillo del Aguila - Redirección' } },
  { path: 'files', component: FilesComponent, data: { titulo: 'Castillo del Aguila - Ficheros' } },
  { path: 'files-list', component: FilesListComponent, data: { titulo: 'Castillo del Aguila - Listar ficheros' } },
  { path: '404', component: RedirectComponent, data: { titulo: 'Castillo del Aguila - Redirección' } },
  { path: '**', component: RedirectComponent, data: { titulo: 'Castillo del Aguila - Redirección' } }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
