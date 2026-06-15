import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>📦 Inventario y Repuestos</h1>
          <p class="text-muted">Control total de piezas, materiales y stock</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline">Movimientos (Kardex)</button>
          <button class="btn btn-primary">+ Nuevo Repuesto</button>
        </div>
      </header>

      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon bg-primary-light text-primary">📦</div>
          <div class="stat-info">
            <span class="stat-label">Total Repuestos</span>
            <span class="stat-value">1,248</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon bg-warning-light text-warning">⚠️</div>
          <div class="stat-info">
            <span class="stat-label">Bajo Stock</span>
            <span class="stat-value">15</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon bg-danger-light text-danger">🚨</div>
          <div class="stat-info">
            <span class="stat-label">Agotados</span>
            <span class="stat-value">3</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon bg-success-light text-success">💰</div>
          <div class="stat-info">
            <span class="stat-label">Valor en Stock</span>
            <span class="stat-value">$45,230</span>
          </div>
        </div>
      </div>

      <div class="card inventory-card">
        <div class="card-toolbar">
          <div class="search-box">
            <span class="icon">🔍</span>
            <input type="text" placeholder="Buscar por código, nombre o marca compatible...">
          </div>
          <div class="filters">
            <select class="form-select">
              <option>Todas las Bodegas</option>
              <option>Bodega Principal</option>
              <option>Taller</option>
            </select>
          </div>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Repuesto</th>
              <th>Marca Compatible</th>
              <th>Precio Venta</th>
              <th>Stock Actual</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="font-mono">REP-001</td>
              <td>
                <div class="item-name">Bomba de Desagüe</div>
                <div class="item-desc">220V Universal</div>
              </td>
              <td>LG, Samsung, Mabe</td>
              <td>$ 25.00</td>
              <td><strong>45</strong> / 10</td>
              <td><span class="badge bg-success">Óptimo</span></td>
              <td><button class="btn-icon">⋮</button></td>
            </tr>
            <tr class="row-warning">
              <td class="font-mono">REP-042</td>
              <td>
                <div class="item-name">Correa de Transmisión</div>
                <div class="item-desc">Modelo A-32</div>
              </td>
              <td>Whirlpool</td>
              <td>$ 12.50</td>
              <td class="text-warning"><strong>5</strong> / 10</td>
              <td><span class="badge bg-warning">Bajo Stock</span></td>
              <td><button class="btn-icon">⋮</button></td>
            </tr>
            <tr class="row-danger">
              <td class="font-mono">REP-105</td>
              <td>
                <div class="item-name">Termostato Digital</div>
                <div class="item-desc">Refrigeración</div>
              </td>
              <td>General Electric</td>
              <td>$ 45.00</td>
              <td class="text-danger"><strong>0</strong> / 5</td>
              <td><span class="badge bg-danger">Agotado</span></td>
              <td><button class="btn-icon">⋮</button></td>
            </tr>
            <tr>
              <td class="font-mono">REP-210</td>
              <td>
                <div class="item-name">Capacitor 45uF</div>
                <div class="item-desc">Aire Acondicionado</div>
              </td>
              <td>Universal</td>
              <td>$ 18.00</td>
              <td><strong>120</strong> / 20</td>
              <td><span class="badge bg-success">Óptimo</span></td>
              <td><button class="btn-icon">⋮</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .module-wrapper { display: flex; flex-direction: column; gap: 1.5rem; }
    .module-header { display: flex; justify-content: space-between; align-items: center; }
    .module-header h1 { font-size: 1.8rem; margin-bottom: 0.25rem; }
    .text-muted { color: var(--text-muted); font-size: 0.9rem; }
    .header-actions { display: flex; gap: 1rem; }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .stat-card {
      background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-lg);
      border: 1px solid var(--border-color); display: flex; align-items: center; gap: 1rem;
      box-shadow: var(--shadow-sm);
    }

    .stat-icon {
      width: 48px; height: 48px; border-radius: 12px; display: flex;
      align-items: center; justify-content: center; font-size: 1.5rem;
    }

    .stat-info { display: flex; flex-direction: column; }
    .stat-label { font-size: 0.85rem; color: var(--text-muted); font-weight: 500; }
    .stat-value { font-size: 1.5rem; font-weight: 700; color: var(--text-main); }

    .bg-primary-light { background: #eff6ff; }
    .text-primary { color: #3b82f6; }
    .bg-warning-light { background: #fef3c7; }
    .text-warning { color: #d97706; }
    .bg-danger-light { background: #fee2e2; }
    .text-danger { color: #dc2626; }
    .bg-success-light { background: #dcfce7; }
    .text-success { color: #16a34a; }

    /* Card and Table */
    .card { background: var(--bg-card); border-radius: var(--radius-lg); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); overflow: hidden; }
    
    .card-toolbar {
      padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-color);
      display: flex; justify-content: space-between; align-items: center;
      background: #f8fafc;
    }

    .search-box {
      display: flex; align-items: center; background: white; padding: 0.5rem 1rem;
      border: 1px solid var(--border-color); border-radius: var(--radius-md); width: 350px;
    }
    .search-box input { border: none; outline: none; margin-left: 0.5rem; width: 100%; }

    .form-select {
      padding: 0.6rem 1rem; border: 1px solid var(--border-color);
      border-radius: var(--radius-md); background: white; font-family: inherit;
    }

    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th, .data-table td { padding: 1rem 1.5rem; text-align: left; border-bottom: 1px solid var(--border-color); }
    .data-table th { font-weight: 600; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; }
    
    .row-warning { background: #fffbeb; }
    .row-danger { background: #fef2f2; }

    .font-mono { font-family: monospace; font-weight: 600; color: #475569; }
    
    .item-name { font-weight: 600; color: var(--text-main); margin-bottom: 0.2rem; }
    .item-desc { font-size: 0.8rem; color: var(--text-muted); }

    .badge { padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 600; color: white; }
    .bg-success { background: var(--success); }
    .bg-warning { background: var(--warning); }
    .bg-danger { background: var(--danger); }

    .btn-icon { background: none; border: none; font-size: 1.2rem; color: var(--text-muted); cursor: pointer; }

    /* Buttons */
    .btn { padding: 0.6rem 1.2rem; border-radius: var(--radius-md); font-weight: 500; border: none; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: transparent; border: 1px solid var(--border-color); }
    .btn-outline:hover { background: var(--bg-main); }
  `]
})
export class InventarioComponent {}
