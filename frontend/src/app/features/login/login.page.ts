import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="container min-vh-100 d-flex align-items-center justify-content-center py-5">
      <section class="gmud-card p-4 p-md-5 w-100" style="max-width: 560px" aria-labelledby="login-title">
        <div class="d-flex align-items-center gap-3 mb-4">
          <span class="gmud-brand-badge">G</span>
          <div>
            <div class="fw-bold fs-5">GMUD</div>
            <div class="small text-body-secondary">Gestão e Governança</div>
          </div>
        </div>

        <div class="alert alert-warning d-flex gap-3 mb-4" role="status">
          <i class="bi bi-exclamation-triangle-fill fs-5" aria-hidden="true"></i>
          <div>
            <h1 id="login-title" class="h6 fw-bold mb-1">Autenticação indisponível</h1>
            <p class="mb-0 small">
              O backend atual não expõe um endpoint de login, emissão ou renovação de JWT.
              O acesso às telas protegidas depende desse contrato.
            </p>
          </div>
        </div>

        <div class="small text-body-secondary">
          <p class="mb-2">A API permite acesso anônimo aos caminhos de autenticação, mas não há controller de autenticação implementado.</p>
          <p class="mb-0">Também não há fluxo de desafio/verificação MFA conectado à autenticação.</p>
        </div>

        <hr class="my-4 gmud-border" />
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <a href="/swagger-ui/index.html" target="_blank" rel="noopener" class="link-primary small">
            Conferir contratos publicados <i class="bi bi-box-arrow-up-right ms-1"></i>
          </a>
          <a routerLink="/" class="btn btn-primary btn-sm">Ir para o início</a>
        </div>
      </section>
    </main>
  `,
})
export class LoginPage {}
