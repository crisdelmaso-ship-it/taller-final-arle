
// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role-guard';
import { pendingChangesGuard } from './guards/pending-changes.guard';

export const routes: Routes = [

  // ===== RUTAS PÚBLICAS =====
  {
    path: 'inicio',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'sin-permisos',
    loadComponent: () =>
      import('./pages/no-permission/no-permission')
        .then(m => m.NoPermission)
  },

  // ===== RUTAS PROTEGIDAS (requieren login) =====
  {
    path: 'libros',
    loadComponent: () =>
      import('./pages/book-list/book-list').then(m => m.BookList),
    canActivate: [authGuard]
  },
  {
    path: 'libros/:id',
    loadComponent: () =>
      import('./pages/book-detail/book-detail')
        .then(m => m.BookDetail),
    canActivate: [authGuard]
  },
  {
    path: 'estadisticas',
    loadComponent: () =>
      import('./pages/stats/stats').then(m => m.Stats),
    canActivate: [authGuard]
  },

  // ===== RUTAS CON ROLES =====
  {
    path: 'agregar',
    loadComponent: () =>
      import('./pages/add-book/add-book').then(m => m.AddBookservice),
    canActivate: [roleGuard('admin', 'editor')],
    canDeactivate: [pendingChangesGuard]
  },

  // ===== REDIRECCIONES =====
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'inicio'
  }
];

