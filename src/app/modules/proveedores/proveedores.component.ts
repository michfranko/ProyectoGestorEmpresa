import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>🏢 Proveedores</h1>
          <p class="text-muted">Gestión de compras y proveedores de repuestos</p>
        </div>
        <button class="btn btn-primary">+ Nuevo Proveedor</button>
      </header>

      <div class="content-grid">
        <!-- Lista de Proveedores -->
        <div class="card providers-card">
          <div class="card-header">
            <div class="search-box">
              <span class="icon">🔍</span>
              <input type="text" placeholder="Buscar proveedor...">
            </div>
          </div>
          
          <div class="provider-list">
            <div class="provider-item active">
              <div class="provider-icon">EL</div>
              <div class="provider-info">
                <h4>ElectroPartes S.A.</h4>
                <p>Repuestos General</p>
              </div>
              <button class="btn-icon">›</button>
            </div>
            <div class="provider-item">
              <div class="provider-icon bg-warning">RL</div>
              <div class="provider-info">
                <h4>Repuestos LG Oficial</h4>
                <p>Marca LG</p>
              </div>
              <button class="btn-icon">›</button>
            </div>
            <div class="provider-item">
              <div class="provider-icon bg-success">CS</div>
              <div class="provider-info">
                <h4>Comercial Samsung</h4>
                <p>Marca Samsung</p>
              </div>
              <button class="btn-icon">›</button>
            </div>
            <div class="provider-item">
              <div class="provider-icon bg-purple">IM</div>
              <div class="provider-info">
                <h4>Importadora Mabe</h4>
                <p>Línea Blanca Mabe</p>
              </div>
              <button class="btn-icon">›</button>
            </div>
          </div>
        </div>

        <!-- Detalles del Proveedor -->
        <div class="card details-card">
          <div class="details-header">
            <div class="header-main">
              <div class="provider-icon large">EL</div>
              <div>
                <h2>ElectroPartes S.A.</h2>
                <p class="text-muted">RUC: 0991234567001 • Calificación: ⭐⭐⭐⭐⭐</p>
              </div>
            </div>
            <div class="header-actions">
              <button class="btn btn-outline">Editar</button>
              <button class="btn btn-primary">+ Registrar Compra</button>
            </div>
          </div>

          <div class="info-grid">
            <div class="info-item">
              <span class="label">Contacto Comercial</span>
              <span class="value">Ing. Carlos Mendoza</span>
            </div>
            <div class="info-item">
              <span class="label">Teléfono</span>
              <span class="value">04 234 5678 / 099 876 5432</span>
            </div>
            <div class="info-item">
              <span class="label">Email</span>
              <span class="value">ventas@electropartes.com.ec</span>
            </div>
            <div class="info-item">
              <span class="label">Dirección</span>
              <span class="value">Av. de las Américas y Plaza Dañín</span>
            </div>
          </div>

          <h3 class="section-title">Historial de Compras</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>No. Factura</th>
                <th>Items Comprados</th>
                <th>Total</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>10 May 2024</td>
                <td>001-001-000456</td>
                <td>12 repuestos (Bombas, Correas)</td>
                <td class="font-bold">$ 450.00</td>
                <td><span class="badge bg-success">Pagado</span></td>
                <td><button class="btn-text">Ver</button></td>
              </tr>
              <tr>
                <td>28 Abr 2024</td>
                <td>001-001-000421</td>
                <td>5 repuestos (Placas Electrónicas)</td>
                <td class="font-bold">$ 850.00</td>
                <td><span class="badge bg-warning text-dark">Pendiente (30 días)</span></td>
                <td><button class="btn-text">Ver</button></td>
              </tr>
              <tr>
                <td>15 Mar 2024</td>
                <td>001-001-000388</td>
                <td>20 repuestos (Capacitores)</td>
                <td class="font-bold">$ 120.00</td>
                <td><span class="badge bg-success">Pagado</span></td>
                <td><button class="btn-text">Ver</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .module-wrapper { display: flex; flex-direction: column; gap: 1.5rem; height: calc(100vh - 120px); }
    .module-header { display: flex; justify-content: space-between; align-items: center; }
    .module-header h1 { font-size: 1.8rem; margin-bottom: 0.25rem; }
    .text-muted { color: var(--text-muted); font-size: 0.9rem; }
    
    .content-grid { display: grid; grid-template-columns: 350px 1fr; gap: 1.5rem; height: 100%; min-height: 500px; }
    .card { background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); display: flex; flex-direction: column; overflow: hidden; }

    /* Left Sidebar */
    .card-header { padding: 1rem; border-bottom: 1px solid var(--border-color); background: #f8fafc; }
    .search-box { display: flex; align-items: center; background: white; padding: 0.6rem 1rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); }
    .search-box input { border: none; outline: none; margin-left: 0.5rem; width: 100%; font-size: 0.9rem; }
    
    .provider-list { flex: 1; overflow-y: auto; }
    .provider-item { display: flex; align-items: center; padding: 1rem; border-bottom: 1px solid var(--border-color); cursor: pointer; transition: background 0.2s; }
    .provider-item:hover { background: #f8fafc; }
    .provider-item.active { background: #eff6ff; border-left: 4px solid var(--primary); }
    
    .provider-icon { width: 40px; height: 40px; border-radius: 8px; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; margin-right: 1rem; font-size: 0.9rem; }
    .provider-icon.large { width: 60px; height: 60px; font-size: 1.5rem; border-radius: 12px; }
    .bg-warning { background: var(--warning); }
    .bg-success { background: var(--success); }
    .bg-purple { background: var(--secondary); }

    .provider-info { flex: 1; }
    .provider-info h4 { margin: 0 0 0.25rem 0; font-size: 0.95rem; color: #1e293b; }
    .provider-info p { margin: 0; font-size: 0.8rem; color: var(--text-muted); }
    .btn-icon { background: none; border: none; color: var(--text-muted); font-size: 1.5rem; cursor: pointer; padding: 0 0.5rem; }

    /* Right Details */
    .details-card { padding: 2rem; overflow-y: auto; }
    .details-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; padding-bottom: 2rem; border-bottom: 1px solid var(--border-color); }
    .header-main { display: flex; align-items: center; gap: 1.5rem; }
    .header-main h2 { margin: 0 0 0.25rem 0; font-size: 1.5rem; color: #1e293b; }
    .header-actions { display: flex; gap: 0.75rem; }

    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 3rem; background: #f8fafc; padding: 1.5rem; border-radius: var(--radius-md); }
    .info-item { display: flex; flex-direction: column; gap: 0.25rem; }
    .info-item .label { font-size: 0.8rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; }
    .info-item .value { font-size: 0.95rem; color: #1e293b; font-weight: 500; }

    .section-title { font-size: 1.1rem; margin: 0 0 1rem 0; color: #1e293b; }
    
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { background: white; padding: 1rem; text-align: left; font-size: 0.85rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; border-bottom: 2px solid var(--border-color); }
    .data-table td { padding: 1rem; border-bottom: 1px solid var(--border-color); font-size: 0.9rem; color: #334155; vertical-align: middle; }
    .font-bold { font-weight: 600; color: #1e293b; }
    
    .badge { padding: 0.25rem 0.6rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; color: white; }
    .text-dark { color: #92400e; }

    .btn-text { background: none; border: none; color: var(--primary); font-weight: 600; cursor: pointer; }
    .btn-text:hover { text-decoration: underline; }

    /* Botones */
    .btn { padding: 0.6rem 1.2rem; border-radius: var(--radius-md); font-weight: 500; border: none; cursor: pointer; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: transparent; border: 1px solid var(--border-color); color: #334155; }
    .btn-outline:hover { background: #f8fafc; }
  `]
})
export class ProveedoresComponent {}
