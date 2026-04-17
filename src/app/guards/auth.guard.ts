
// src/app/guards/auth.guard.ts

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard de autenticación.
 * Verifica si el usuario ha iniciado sesión.
 * Si NO está autenticado, redirige a /login.
 */
export const authGuard: CanActivateFn = (route, state) => {

  // Inyección de dependencias
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificar autenticación
  if (authService.isAuthenticated()) {
    // Usuario autenticado: permitir acceso
    return true;
  }

  // No autenticado: redirigir a login
  console.log('[GUARD] Acceso denegado. Redirigiendo a /login');

  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
  });
};

