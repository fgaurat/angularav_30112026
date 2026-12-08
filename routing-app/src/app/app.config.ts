import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { logInterceptor } from './log-interceptor';
import { KeycloakService } from './services/keycloak-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([logInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,withComponentInputBinding()),
    provideAppInitializer(()=>{
      const keycloak = inject(KeycloakService)
      return keycloak.init()
    })
  ]
};
