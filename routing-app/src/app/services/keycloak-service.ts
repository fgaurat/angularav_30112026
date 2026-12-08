import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root',
})
export class KeycloakService {

    private keycloak = new Keycloak({
    url: 'http://localhost:8080',
    realm: 'master',
    clientId: 'angular-frontend',
  });

  get username(): string {
    return this.keycloak.tokenParsed?.['preferred_username'] ?? '';
  }

  get token(): string {
    return this.keycloak.token ?? '';
  }

  get roles(): string[] {
    return this.keycloak.tokenParsed?.['realm_access']?.['roles'] ?? [];
  }

  get isLoggedIn(): boolean {
    return !!this.keycloak.authenticated;
  }

  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }

  updateToken(minValidity = 30): Promise<boolean> {
    return this.keycloak.updateToken(minValidity);
  }

  async init(): Promise<boolean> {
    // Appelé par keycloak-js quand l'access token expire
    this.keycloak.onTokenExpired = () => {
      this.keycloak
        .updateToken(30)          // utilise le refresh token pour obtenir un nouvel access token
        .catch(() => this.login()); // refresh impossible (session expirée) → reconnexion
    };

    const authenticated = await this.keycloak.init({
      onLoad: 'check-sso',
      checkLoginIframe: false,
    });
    return authenticated;
  }

  login(): Promise<void> {
    return this.keycloak.login();
  }

  logout(): Promise<void> {
    return this.keycloak.logout({ redirectUri: window.location.origin });
  }





}
