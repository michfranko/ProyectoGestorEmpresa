import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>👥 Módulo de Clientes</h1>
          <p class="text-muted">Gestión de toda la información de los clientes (CRM Básico)</p>
        </div>
        <button class="btn btn-primary">+ Nuevo Cliente</button>
      </header>

      <div class="tabs">
        <button class="tab active">Directorio</button>
        <button class="tab">Historial de Servicios</button>
        <button class="tab">Equipos Asociados</button>
      </div>

      <div class="content-grid">
        <!-- Search and List -->
        <div class="card search-card">
          <div class="search-box">
            <span class="icon">🔍</span>
            <input type="text" placeholder="Búsqueda rápida (Nombre, Cédula/RUC, Teléfono)...">
          </div>
          
          <div class="client-list">
            <div class="client-item active">
              <div class="avatar">JC</div>
              <div class="client-info">
                <h4>Juan Carlos Pérez</h4>
                <p>0912345678 • Frecuente</p>
              </div>
            </div>
            <div class="client-item">
              <div class="avatar corp">EP</div>
              <div class="client-info">
                <h4>Empresa XYZ S.A.</h4>
                <p>1798765432001 • Corporativo</p>
              </div>
            </div>
            <div class="client-item">
              <div class="avatar">ML</div>
              <div class="client-info">
                <h4>María López</h4>
                <p>0423456789 • Ocasional</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Details -->
        <div class="card detail-card">
          <div class="detail-header">
            <div class="title-wrap">
              <h2>Juan Carlos Pérez</h2>
              <span class="badge badge-frecuente">Cliente Frecuente</span>
            </div>
            <button class="btn btn-outline">Editar</button>
          </div>

          <form class="form-grid">
            <div class="form-group">
              <label>Cédula/RUC</label>
              <input type="text" value="0912345678" readonly>
            </div>
            <div class="form-group">
              <label>Teléfono(s)</label>
              <input type="text" value="0991234567, 042123456" readonly>
            </div>
            <div class="form-group">
              <label>Ciudad / Provincia</label>
              <input type="text" value="Guayaquil / Guayas" readonly>
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" value="juan.perez@example.com" readonly>
            </div>
            <div class="form-group full-width">
              <label>Dirección</label>
              <input type="text" value="Av. Principal 123 y Calle Secundaria" readonly>
            </div>
          </form>

          <h3 class="section-title">Últimos Equipos Asociados</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Marca/Modelo</th>
                <th>Serie</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Lavadora Frontal</td>
                <td>Samsung WD10</td>
                <td>SN-987654</td>
                <td><span class="status-badge success">Activo</span></td>
              </tr>
              <tr>
                <td>Refrigeradora</td>
                <td>LG Inverter</td>
                <td>LG-123456</td>
                <td><span class="status-badge warning">En Taller</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .module-wrapper {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .module-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .module-header h1 {
      font-size: 1.8rem;
      margin-bottom: 0.25rem;
    }

    .text-muted {
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    .tabs {
      display: flex;
      gap: 1rem;
      border-bottom: 1px solid var(--border-color);
    }

    .tab {
      background: none;
      border: none;
      padding: 0.75rem 1rem;
      font-size: 0.95rem;
      font-weight: 500;
      color: var(--text-muted);
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
    }

    .tab.active {
      color: var(--primary);
      border-bottom-color: var(--primary);
    }

    .content-grid {
      display: grid;
      grid-template-columns: 350px 1fr;
      gap: 1.5rem;
    }

    .card {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      border: 1px solid var(--border-color);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }

    .search-card {
      display: flex;
      flex-direction: column;
    }

    .search-box {
      display: flex;
      align-items: center;
      padding: 1rem;
      border-bottom: 1px solid var(--border-color);
      background: #f8fafc;
    }

    .search-box input {
      border: none;
      background: transparent;
      outline: none;
      width: 100%;
      margin-left: 0.5rem;
    }

    .client-list {
      flex: 1;
      overflow-y: auto;
    }

    .client-item {
      display: flex;
      align-items: center;
      padding: 1rem;
      border-bottom: 1px solid var(--border-color);
      cursor: pointer;
      transition: background 0.2s;
    }

    .client-item:hover {
      background: var(--bg-main);
    }

    .client-item.active {
      background: rgba(59, 130, 246, 0.05);
      border-left: 4px solid var(--primary);
    }

    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #e0e7ff;
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      margin-right: 1rem;
    }
    
    .avatar.corp {
      background: #fce7f3;
      color: var(--accent);
      border-radius: 8px;
    }

    .client-info h4 {
      font-size: 0.95rem;
      margin-bottom: 0.2rem;
    }

    .client-info p {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .detail-card {
      padding: 1.5rem;
    }

    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 2rem;
    }

    .title-wrap {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .badge {
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .badge-frecuente {
      background: #dcfce7;
      color: #166534;
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .form-group.full-width {
      grid-column: span 2;
    }

    .form-group label {
      display: block;
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--text-muted);
      margin-bottom: 0.5rem;
    }

    .form-group input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      font-family: inherit;
      background: #f8fafc;
      color: var(--text-main);
    }

    .section-title {
      font-size: 1.1rem;
      margin-bottom: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border-color);
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
    }

    .data-table th, .data-table td {
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
      font-size: 0.9rem;
    }

    .data-table th {
      background: #f8fafc;
      font-weight: 600;
      color: var(--text-muted);
    }

    .status-badge {
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .status-badge.success { background: #dcfce7; color: #166534; }
    .status-badge.warning { background: #fef3c7; color: #92400e; }

    /* Buttons */
    .btn {
      padding: 0.6rem 1.2rem;
      border-radius: var(--radius-md);
      font-weight: 500;
      border: none;
      transition: all 0.2s;
    }
    
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: transparent; border: 1px solid var(--border-color); }
    .btn-outline:hover { background: var(--bg-main); }
  `]
})
export class ClientesComponent {}
