import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>🔐 Usuarios y Roles</h1>
          <p class="text-muted">Control de acceso, permisos por módulo y auditoría</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline">Ver Registro Auditoría</button>
          <button class="btn btn-primary">+ Nuevo Usuario</button>
        </div>
      </header>

      <div class="content-grid">
        <!-- Usuarios -->
        <div class="card users-card">
          <div class="card-header">
            <h3>Gestión de Usuarios</h3>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Rol Asignado</th>
                <th>Último Acceso</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div class="user-info">
                    <div class="avatar bg-primary">AD</div>
                    <div>
                      <div class="name">Admin Principal</div>
                      <div class="email">admin@proyectocrown.com</div>
                    </div>
                  </div>
                </td>
                <td><span class="role-badge role-admin">Administrador</span></td>
                <td>Hace 5 min</td>
                <td><span class="status active">Activo</span></td>
                <td><button class="btn-icon">⚙️</button></td>
              </tr>
              <tr>
                <td>
                  <div class="user-info">
                    <div class="avatar bg-success">RC</div>
                    <div>
                      <div class="name">Recepción Local</div>
                      <div class="email">recepcion@proyectocrown.com</div>
                    </div>
                  </div>
                </td>
                <td><span class="role-badge role-reception">Recepción</span></td>
                <td>Hoy, 08:30 AM</td>
                <td><span class="status active">Activo</span></td>
                <td><button class="btn-icon">⚙️</button></td>
              </tr>
              <tr>
                <td>
                  <div class="user-info">
                    <div class="avatar bg-warning">CT</div>
                    <div>
                      <div class="name">Contabilidad</div>
                      <div class="email">conta@proyectocrown.com</div>
                    </div>
                  </div>
                </td>
                <td><span class="role-badge role-account">Contabilidad</span></td>
                <td>Ayer, 17:00 PM</td>
                <td><span class="status active">Activo</span></td>
                <td><button class="btn-icon">⚙️</button></td>
              </tr>
              <tr>
                <td>
                  <div class="user-info">
                    <div class="avatar bg-muted">TC</div>
                    <div>
                      <div class="name">Técnico Móvil</div>
                      <div class="email">tec1@proyectocrown.com</div>
                    </div>
                  </div>
                </td>
                <td><span class="role-badge role-tech">Técnico</span></td>
                <td>Hace 1 mes</td>
                <td><span class="status inactive">Inactivo</span></td>
                <td><button class="btn-icon">⚙️</button></td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Roles y Permisos -->
        <div class="card roles-card">
          <div class="card-header">
            <h3>Matriz de Permisos</h3>
          </div>
          <div class="roles-table-wrap">
            <table class="roles-table">
              <thead>
                <tr>
                  <th>Módulo</th>
                  <th class="text-center">Admin</th>
                  <th class="text-center">Recepción</th>
                  <th class="text-center">Técnico</th>
                  <th class="text-center">Conta</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dashboard</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                </tr>
                <tr>
                  <td>Clientes (CRM)</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check read">👁</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                </tr>
                <tr>
                  <td>Órdenes de Trabajo</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check read">👁</span></td>
                </tr>
                <tr>
                  <td>Mantenimientos</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check read">👁</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                </tr>
                <tr>
                  <td>Inventario</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check read">👁</span></td>
                  <td class="text-center"><span class="check read">👁</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                </tr>
                <tr>
                  <td>Técnicos</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check read">👁</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                </tr>
                <tr>
                  <td>Facturación</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                </tr>
                <tr>
                  <td>Reportes</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                </tr>
                <tr>
                  <td>Proveedores</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                </tr>
                <tr>
                  <td>Usuarios y Roles</td>
                  <td class="text-center"><span class="check yes">✓</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                  <td class="text-center"><span class="check no">✗</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="legend">
            <span class="legend-item"><span class="check yes">✓</span> Escritura total</span>
            <span class="legend-item"><span class="check read">👁</span> Solo lectura</span>
            <span class="legend-item"><span class="check no">✗</span> Sin acceso</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .module-wrapper { display: flex; flex-direction: column; gap: 1.5rem; }
    .module-header { display: flex; justify-content: space-between; align-items: center; }
    .module-header h1 { font-size: 1.8rem; margin-bottom: 0.25rem; }
    .text-muted { color: var(--text-muted); font-size: 0.9rem; }
    .header-actions { display: flex; gap: 1rem; }

    .content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start; }
    .card { background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); overflow: hidden; }
    .card-header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border-color); background: #f8fafc; }
    .card-header h3 { margin: 0; font-size: 1.1rem; color: #1e293b; }

    /* Users Table */
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { background: white; padding: 1rem 1.5rem; text-align: left; font-size: 0.8rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; border-bottom: 1px solid var(--border-color); }
    .data-table td { padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-color); font-size: 0.9rem; color: #334155; vertical-align: middle; }
    
    .user-info { display: flex; align-items: center; gap: 1rem; }
    .avatar { width: 36px; height: 36px; border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.8rem; }
    .bg-primary { background: var(--primary); }
    .bg-success { background: var(--success); }
    .bg-warning { background: var(--warning); }
    .bg-muted { background: var(--text-muted); }
    
    .name { font-weight: 600; color: #1e293b; margin-bottom: 0.2rem; }
    .email { font-size: 0.8rem; color: var(--text-muted); }

    .role-badge { padding: 0.3rem 0.6rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600; }
    .role-admin { background: #fee2e2; color: #b91c1c; }
    .role-reception { background: #e0e7ff; color: #4338ca; }
    .role-account { background: #fef3c7; color: #b45309; }
    .role-tech { background: #dcfce7; color: #15803d; }

    .status { font-size: 0.8rem; font-weight: 600; }
    .status.active { color: var(--success); }
    .status.inactive { color: var(--text-muted); }

    .btn-icon { background: none; border: none; font-size: 1.2rem; cursor: pointer; color: var(--text-muted); transition: color 0.2s; }
    .btn-icon:hover { color: var(--primary); }

    /* Roles Table */
    .roles-table-wrap { padding: 0.5rem; }
    .roles-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    .roles-table th { padding: 0.75rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: #475569; }
    .roles-table td { padding: 0.75rem; border-bottom: 1px solid #f1f5f9; color: #334155; }
    .roles-table tr:hover td { background: #f8fafc; }
    
    .text-center { text-align: center; }
    .check { display: inline-flex; width: 24px; height: 24px; align-items: center; justify-content: center; border-radius: 4px; font-weight: bold; }
    .yes { background: #dcfce7; color: #16a34a; }
    .read { background: #e0e7ff; color: #4f46e5; font-size: 1.1rem; }
    .no { background: #fee2e2; color: #dc2626; }

    .legend { display: flex; gap: 1.5rem; padding: 1.25rem 1.5rem; border-top: 1px solid var(--border-color); background: #f8fafc; font-size: 0.85rem; color: #475569; }
    .legend-item { display: flex; align-items: center; gap: 0.5rem; }

    /* Botones */
    .btn { padding: 0.6rem 1.2rem; border-radius: var(--radius-md); font-weight: 500; border: none; cursor: pointer; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: transparent; border: 1px solid var(--border-color); color: #334155; }
    .btn-outline:hover { background: #f8fafc; }
  `]
})
export class UsuariosComponent {}
