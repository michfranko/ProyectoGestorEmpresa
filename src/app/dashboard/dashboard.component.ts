import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <h1>GestorSis - Dashboard Principal</h1>
        <p>Sistema de Gestión CRM/Taller de Reparaciones</p>
      </header>

      <div class="modules-grid">
        <a routerLink="/clientes" class="module-card module-1">
          <div class="module-icon">👥</div>
          <h3>Clientes</h3>
          <p>Gestión de clientes y CRM</p>
        </a>

        <a routerLink="/ordenes" class="module-card module-2">
          <div class="module-icon">🧾</div>
          <h3>Órdenes de Trabajo</h3>
          <p>Core del sistema</p>
        </a>

        <a routerLink="/mantenimientos" class="module-card module-3">
          <div class="module-icon">🔧</div>
          <h3>Mantenimientos</h3>
          <p>Planificación diaria</p>
        </a>

        <a routerLink="/inventario" class="module-card module-4">
          <div class="module-icon">📦</div>
          <h3>Inventario</h3>
          <p>Control de repuestos</p>
        </a>

        <a routerLink="/tecnicos" class="module-card module-5">
          <div class="module-icon">🧑‍🔧</div>
          <h3>Técnicos</h3>
          <p>Gestión de empleados</p>
        </a>

        <a routerLink="/facturacion" class="module-card module-6">
          <div class="module-icon">💵</div>
          <h3>Facturación</h3>
          <p>Facturas y comprobantes</p>
        </a>

        <a routerLink="/reportes" class="module-card module-7">
          <div class="module-icon">📊</div>
          <h3>Reportes</h3>
          <p>Analítica del negocio</p>
        </a>

        <a routerLink="/proveedores" class="module-card module-8">
          <div class="module-icon">🏢</div>
          <h3>Proveedores</h3>
          <p>Gestión de compras</p>
        </a>

        <a routerLink="/usuarios" class="module-card module-9">
          <div class="module-icon">🔐</div>
          <h3>Usuarios</h3>
          <p>Roles y permisos</p>
        </a>

        <a routerLink="/diagnostico" class="module-card module-10">
          <div class="module-icon">🧠</div>
          <h3>Diagnóstico</h3>
          <p>Base de conocimiento</p>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #f3f4f6 0%, #ffffff 100%);
      padding: 2rem 1rem;
    }

    .dashboard-header {
      text-align: center;
      margin-bottom: 3rem;
      max-width: 1200px;
      margin-left: auto;
      margin-right: auto;
    }

    .dashboard-header h1 {
      font-size: 2.5rem;
      margin: 0 0 0.5rem;
      color: #111827;
    }

    .dashboard-header p {
      font-size: 1.1rem;
      color: #6b7280;
      margin: 0;
    }

    .modules-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .module-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem 1.5rem;
      background: white;
      border-radius: 16px;
      text-decoration: none;
      color: inherit;
      border: 2px solid transparent;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(15, 23, 42, 0.08);
      cursor: pointer;
    }

    .module-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.15);
    }

    .module-1 { border-color: #ec4899; }
    .module-2 { border-color: #f59e0b; }
    .module-3 { border-color: #8b5cf6; }
    .module-4 { border-color: #06b6d4; }
    .module-5 { border-color: #10b981; }
    .module-6 { border-color: #ef4444; }
    .module-7 { border-color: #6366f1; }
    .module-8 { border-color: #14b8a6; }
    .module-9 { border-color: #f97316; }
    .module-10 { border-color: #3b82f6; }

    .module-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .module-card h3 {
      margin: 0.5rem 0;
      font-size: 1.2rem;
      font-weight: 700;
      color: #111827;
    }

    .module-card p {
      margin: 0.5rem 0 0;
      font-size: 0.9rem;
      color: #6b7280;
      text-align: center;
    }

    @media (max-width: 768px) {
      .dashboard-header h1 {
        font-size: 1.8rem;
      }

      .modules-grid {
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1rem;
      }

      .module-card {
        padding: 1.5rem 1rem;
      }
    }
  `]
})
export class DashboardComponent {}
