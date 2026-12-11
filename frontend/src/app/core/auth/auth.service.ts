import { Injectable, computed, signal } from '@angular/core';
import { ApiError } from '../models/api-error.model';
import {
  AuthStatus,
  AuthUser,
  LoginRequest,
  LoginResponse,
  MfaVerificationRequest,
} from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly statusSignal = signal<AuthStatus>('unauthenticated');
  private readonly userSignal = signal<AuthUser | null>(null);
  private readonly errorSignal = signal<ApiError | null>(null);

  readonly status = this.statusSignal.asReadonly();
  readonly user = this.userSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  readonly pendingChallengeToken = signal<string | null>(null).asReadonly();

  readonly isAuthenticated = computed(
    () => this.statusSignal() === 'authenticated' && this.userSignal() !== null,
  );
  readonly isAdmin = computed(() => this.hasRole('ROLE_ADMIN'));
  readonly isGestor = computed(() => this.hasRole('ROLE_GESTOR'));
  readonly roles = computed(() => this.userSignal()?.roles ?? []);
  readonly permissions = computed(() => this.userSignal()?.permissoes ?? []);
  readonly userInitials = computed(() => {
    const name = this.userSignal()?.fullName || this.userSignal()?.username || 'GM';
    const parts = name.trim().split(/\s+/);
    return parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : name.slice(0, 2).toUpperCase();
  });

  getAccessToken(): string | null {
    return null;
  }

  hasRole(role: string): boolean {
    return this.userSignal()?.roles.includes(role) ?? false;
  }

  hasAnyRole(requiredRoles?: readonly string[]): boolean {
    return !requiredRoles?.length || requiredRoles.some((role) => this.hasRole(role));
  }

  hasPermission(permission: string): boolean {
    return this.isAdmin() || (this.userSignal()?.permissoes.includes(permission) ?? false);
  }

  hasAnyPermission(requiredPermissions?: readonly string[]): boolean {
    return !requiredPermissions?.length || requiredPermissions.some((permission) => this.hasPermission(permission));
  }

  async login(_credentials: LoginRequest): Promise<LoginResponse> {
    return this.rejectUnavailableAuth(
      'Autenticação ainda não integrada',
      'A API GMUD não expõe um endpoint de login. Nenhuma requisição de autenticação foi enviada.',
    );
  }

  async completeMfa(_challenge: MfaVerificationRequest): Promise<LoginResponse> {
    return this.rejectUnavailableAuth(
      'MFA ainda não integrado',
      'A API GMUD não expõe endpoints de desafio ou verificação MFA.',
    );
  }

  async refreshAccessToken(): Promise<boolean> {
    return false;
  }

  cancelMfaChallenge(): void {
    this.statusSignal.set('unauthenticated');
    this.errorSignal.set(null);
  }

  logout(): void {
    this.userSignal.set(null);
    this.statusSignal.set('unauthenticated');
    this.errorSignal.set(null);
  }

  private rejectUnavailableAuth(title: string, message: string): Promise<never> {
    const error: ApiError = {
      status: 501,
      erro: title,
      mensagem: message,
      dataHora: new Date().toISOString(),
    };
    this.errorSignal.set(error);
    this.statusSignal.set('error');
    return Promise.reject(error);
  }
}
