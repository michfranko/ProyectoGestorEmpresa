import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tecnicos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>🧑‍🔧 Técnicos y Empleados</h1>
          <p class="text-muted">Gestión de personal operativo y seguimiento de productividad</p>
        </div>
        <button class="btn btn-primary">+ Nuevo Técnico</button>
      </header>

      <div class="tech-grid">
        <!-- Técnico 1 -->
        <div class="tech-card">
          <div class="tech-header">
            <div class="tech-profile">
              <img src="https://ui-avatars.com/api/?name=Roberto+Torres&background=0D8ABC&color=fff" alt="Roberto Torres" class="avatar-img">
              <div>
                <h3>Roberto Torres</h3>
                <p>Especialista en Línea Blanca</p>
              </div>
            </div>
            <div class="status-indicator online"></div>
          </div>
          
          <div class="tech-stats">
            <div class="stat-item">
              <span class="label">Órdenes Hoy</span>
              <span class="value">4</span>
            </div>
            <div class="stat-item">
              <span class="label">Eficiencia</span>
              <span class="value text-success">98%</span>
            </div>
            <div class="stat-item">
              <span class="label">Completadas (Mes)</span>
              <span class="value">142</span>
            </div>
          </div>

          <div class="tech-actions">
            <button class="btn btn-outline-sm">Ver Historial</button>
            <button class="btn btn-primary-sm">Asignar Orden</button>
          </div>
        </div>

        <!-- Técnico 2 -->
        <div class="tech-card">
          <div class="tech-header">
            <div class="tech-profile">
              <img src="https://ui-avatars.com/api/?name=Mario+Paz&background=F59E0B&color=fff" alt="Mario Paz" class="avatar-img">
              <div>
                <h3>Mario Paz</h3>
                <p>Técnico Junior - Climatización</p>
              </div>
            </div>
            <div class="status-indicator online"></div>
          </div>
          
          <div class="tech-stats">
            <div class="stat-item">
              <span class="label">Órdenes Hoy</span>
              <span class="value">2</span>
            </div>
            <div class="stat-item">
              <span class="label">Eficiencia</span>
              <span class="value text-warning">85%</span>
            </div>
            <div class="stat-item">
              <span class="label">Completadas (Mes)</span>
              <span class="value">84</span>
            </div>
          </div>

          <div class="tech-actions">
            <button class="btn btn-outline-sm">Ver Historial</button>
            <button class="btn btn-primary-sm">Asignar Orden</button>
          </div>
        </div>

        <!-- Técnico 3 -->
        <div class="tech-card">
          <div class="tech-header">
            <div class="tech-profile">
              <img src="https://ui-avatars.com/api/?name=Jorge+Lima&background=64748B&color=fff" alt="Jorge Lima" class="avatar-img">
              <div>
                <h3>Jorge Lima</h3>
                <p>Especialista en Electrónica (TVs)</p>
              </div>
            </div>
            <div class="status-indicator offline"></div>
          </div>
          
          <div class="tech-stats">
            <div class="stat-item">
              <span class="label">Órdenes Hoy</span>
              <span class="value">0</span>
            </div>
            <div class="stat-item">
              <span class="label">Eficiencia</span>
              <span class="value text-success">95%</span>
            </div>
            <div class="stat-item">
              <span class="label">Completadas (Mes)</span>
              <span class="value">110</span>
            </div>
          </div>

          <div class="tech-actions">
            <button class="btn btn-outline-sm">Ver Historial</button>
            <button class="btn btn-primary-sm" disabled>Asignar Orden</button>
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

    .tech-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
    }

    .tech-card {
      background: var(--bg-card); border-radius: var(--radius-lg);
      border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);
      padding: 1.5rem; transition: transform 0.2s;
    }

    .tech-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }

    .tech-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      margin-bottom: 1.5rem;
    }

    .tech-profile {
      display: flex; gap: 1rem; align-items: center;
    }

    .avatar-img { width: 50px; height: 50px; border-radius: 50%; object-fit: cover; }

    .tech-profile h3 { margin: 0 0 0.25rem 0; font-size: 1.1rem; }
    .tech-profile p { margin: 0; font-size: 0.85rem; color: var(--text-muted); }

    .status-indicator {
      width: 12px; height: 12px; border-radius: 50%;
    }
    .status-indicator.online { background: var(--success); box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2); }
    .status-indicator.offline { background: var(--text-muted); }

    .tech-stats {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;
      background: #f8fafc; padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;
    }

    .stat-item { display: flex; flex-direction: column; align-items: center; text-align: center; }
    .stat-item .label { font-size: 0.75rem; color: var(--text-muted); font-weight: 500; margin-bottom: 0.25rem; }
    .stat-item .value { font-size: 1.1rem; font-weight: 700; color: var(--text-main); }
    
    .text-success { color: var(--success) !important; }
    .text-warning { color: var(--warning) !important; }

    .tech-actions { display: flex; gap: 0.5rem; }
    
    .btn { padding: 0.6rem 1.2rem; border-radius: var(--radius-md); font-weight: 500; border: none; cursor: pointer; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
    
    .btn-primary-sm { flex: 1; padding: 0.5rem; background: var(--primary); color: white; border: none; border-radius: var(--radius-md); font-weight: 500; cursor: pointer; }
    .btn-primary-sm:disabled { background: #cbd5e1; cursor: not-allowed; }
    .btn-outline-sm { flex: 1; padding: 0.5rem; background: transparent; color: var(--text-main); border: 1px solid var(--border-color); border-radius: var(--radius-md); font-weight: 500; cursor: pointer; }
    .btn-outline-sm:hover { background: var(--bg-main); }
  `]
})
export class TecnicosComponent {}
