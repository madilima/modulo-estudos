import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './auth/auth.guard';
import { AdminComunidade } from './pages/admin/admin-comunidade/admin-comunidade';
import { AdminComunidades } from './pages/admin/admin-comunidades/admin-comunidades';
import { AdminUsuarios } from './pages/admin/admin-usuarios/admin-usuarios';
import { Cadastro } from './pages/cadastro/cadastro';
import { Chat } from './pages/chat/chat';
import { Comunidade } from './pages/comunidade/comunidade';
import { Comunidades } from './pages/comunidades/comunidades';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Perfil } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home, canActivate: [authGuard], title: 'Konecta' },
  { path: 'perfil', component: Perfil, canActivate: [authGuard], title: 'Perfil | Konecta' },
  { path: 'perfil/:id', component: Perfil, canActivate: [authGuard], title: 'Perfil | Konecta' },
  { path: 'chat', component: Chat, canActivate: [authGuard], title: 'Chat | Konecta' },
  { path: 'chat/:id', component: Chat, canActivate: [authGuard], title: 'Chat | Konecta' },
  { path: 'comunidades', component: Comunidades, canActivate: [authGuard], title: 'Comunidades | Konecta' },
  { path: 'comunidades/:id', component: Comunidade, canActivate: [authGuard], title: 'Comunidade | Konecta' },
  { path: 'admin', component: AdminComunidades, canActivate: [adminGuard], title: 'Admin | Konecta' },
  {
    path: 'admin/comunidades/:id',
    component: AdminComunidade,
    canActivate: [adminGuard],
    title: 'Comunidade | Admin | Konecta',
  },
  { path: 'admin/usuarios', component: AdminUsuarios, canActivate: [adminGuard], title: 'Usuários | Admin | Konecta' },
  { path: 'login', component: Login, title: 'Entrar | Konecta' },
  { path: 'cadastro', component: Cadastro, title: 'Cadastro | Konecta' },
  { path: '**', redirectTo: '' },
];
