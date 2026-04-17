// src/app/services/auth.service.ts
import { Injectable, signal, effect } from '@angular/core';

export interface User {
  name: string;
  role: 'guest' | 'user' | 'editor' | 'admin'; // ajusta según tu app
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSignal = signal<User | null>(null);

  constructor() {
    this.restoreSession();
    this.initLocalStorageEffect();
  }

  // -------------------------------
  // Recuperar sesión guardada
  // -------------------------------
  private restoreSession() {
    if (typeof window === 'undefined') return;

    try {
      const saved = localStorage.getItem('bookshelf_user');
      if (saved) this.currentUserSignal.set(JSON.parse(saved) as User);
    } catch {
      localStorage.removeItem('bookshelf_user');
    }
  }

  // -------------------------------
  // Guardar sesión automáticamente
  // -------------------------------
  private initLocalStorageEffect() {
    effect(() => {
      if (typeof window === 'undefined') return;
      const user = this.currentUserSignal();
      if (user) localStorage.setItem('bookshelf_user', JSON.stringify(user));
      else localStorage.removeItem('bookshelf_user');
    });
  }

  // -------------------------------
  // Métodos públicos
  // -------------------------------
  currentUser() {
    return this.currentUserSignal();
  }

  isAuthenticated(): boolean {
    return !!this.currentUserSignal();
  }

  displayName(): string {
    return this.currentUserSignal()?.name || '';
  }

  roleName(): string {
    return this.currentUserSignal()?.role || 'guest';
  }

  isEditorOrAbove(): boolean {
    const role = this.currentUserSignal()?.role;
    return role === 'editor' || role === 'admin';
  }

  login(name: string, role: User['role']) {
    this.currentUserSignal.set({ name, role });
  }

  logout() {
    this.currentUserSignal.set(null);
  }
}