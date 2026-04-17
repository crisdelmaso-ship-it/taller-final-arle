
// src/app/guards/unsaved-changes.guard.ts

import { CanDeactivateFn } from '@angular/router';

export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const pendingChangesGuard: CanDeactivateFn<HasUnsavedChanges> =
  (component) => {

    if (!component.hasUnsavedChanges()) {
      return true;
    }

    return window.confirm(
      '¿Tienes cambios sin guardar. ¿Seguro que quieres salir?'
    );
  };