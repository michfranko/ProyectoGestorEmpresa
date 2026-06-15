import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mantenimientos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>🔧 Mantenimientos</h1>
          <p class="text-muted">Planificación diaria y rutas de técnicos</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline">Vista Semanal</button>
          <button class="btn btn-primary">+ Programar Visita</button>
        </div>
      </header>

      <div class="layout-grid">
        <!-- Calendario / Rutas -->
        <div class="card schedule-card">
          <div class="card-header">
            <h3>Agenda del Día: <span class="text-primary">15 de Mayo, 2024</span></h3>
          </div>
          
          <div class="timeline">
            <!-- Evento 1 -->
            <div class="timeline-event">
              <div class="time-col">
                <span class="time">08:00 AM</span>
                <span class="duration">2h</span>
              </div>
              <div class="event-card border-urgent">
                <div class="event-header">
                  <h4>Mantenimiento Industrial <span class="badge bg-danger">Urgente</span></h4>
                  <span class="status text-success">En curso...</span>
                </div>
                <p><strong>Cliente:</strong> Planta Procesadora S.A.</p>
                <p><strong>Dirección:</strong> Vía Daule Km 12</p>
                <div class="tech-assignment">
                  <div class="avatar-sm">RT</div>
                  <span>Roberto Torres (Técnico Senior)</span>
                </div>
              </div>
            </div>

            <!-- Evento 2 -->
            <div class="timeline-event">
              <div class="time-col">
                <span class="time">10:30 AM</span>
                <span class="duration">1h 30m</span>
              </div>
              <div class="event-card border-normal">
                <div class="event-header">
                  <h4>Revisión Domicilio <span class="badge bg-primary">Normal</span></h4>
                  <span class="status text-warning">Pendiente</span>
                </div>
                <p><strong>Cliente:</strong> Ana Gómez</p>
                <p><strong>Dirección:</strong> Urdesa Central, Ilanes y Guayacanes</p>
                <div class="tech-assignment">
                  <div class="avatar-sm">MP</div>
                  <span>Mario Paz (Técnico Junior)</span>
                </div>
              </div>
            </div>
            
            <!-- Evento 3 -->
            <div class="timeline-event">
              <div class="time-col">
                <span class="time">14:00 PM</span>
                <span class="duration">3h</span>
              </div>
              <div class="event-card border-normal">
                <div class="event-header">
                  <h4>Instalación Aire Acondicionado <span class="badge bg-primary">Normal</span></h4>
                  <span class="status text-muted">Programado</span>
                </div>
                <p><strong>Cliente:</strong> Oficinas GlobalTech</p>
                <p><strong>Dirección:</strong> Edificio Equilibrium, Piso 4</p>
                <div class="tech-assignment">
                  <div class="avatar-sm">RT</div>
                  <span>Roberto Torres</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Técnicos Status -->
        <div class="card techs-card">
          <div class="card-header">
            <h3>Estado de Técnicos</h3>
          </div>
          <div class="tech-list">
            <div class="tech-item">
              <div class="tech-info">
                <div class="avatar">RT</div>
                <div>
                  <h4>Roberto Torres</h4>
                  <span class="text-success"><span class="dot bg-success"></span> En ruta</span>
                </div>
              </div>
              <div class="tech-stats">
                <span>2/4 hoy</span>
              </div>
            </div>
            
            <div class="tech-item">
              <div class="tech-info">
                <div class="avatar">MP</div>
                <div>
                  <h4>Mario Paz</h4>
                  <span class="text-warning"><span class="dot bg-warning"></span> En taller</span>
                </div>
              </div>
              <div class="tech-stats">
                <span>0/2 hoy</span>
              </div>
            </div>

            <div class="tech-item">
              <div class="tech-info">
                <div class="avatar inactive">JL</div>
                <div>
                  <h4>Jorge Lima</h4>
                  <span class="text-muted"><span class="dot bg-muted"></span> Libre</span>
                </div>
              </div>
              <div class="tech-stats">
                <span>0/0 hoy</span>
              </div>
            </div>
          </div>

          <div class="map-placeholder">
            <div class="map-mock">
              <span>🗺️ Mapa de Rutas</span>
            </div>
          </div>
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

    .text-muted { color: var(--text-muted); font-size: 0.9rem; }
    .text-primary { color: var(--primary); }
    .text-success { color: var(--success); font-weight: 500; font-size: 0.85rem;}
    .text-warning { color: var(--warning); font-weight: 500; font-size: 0.85rem;}

    .header-actions {
      display: flex;
      gap: 1rem;
    }

    .layout-grid {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 1.5rem;
    }

    .card {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      border: 1px solid var(--border-color);
      box-shadow: var(--shadow-sm);
    }

    .card-header {
      padding: 1.5rem;
      border-bottom: 1px solid var(--border-color);
    }

    .card-header h3 {
      font-size: 1.1rem;
      margin: 0;
    }

    /* Timeline */
    .timeline {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .timeline-event {
      display: flex;
      gap: 1.5rem;
    }

    .time-col {
      width: 80px;
      text-align: right;
      display: flex;
      flex-direction: column;
    }

    .time { font-weight: 600; color: #334155; }
    .duration { font-size: 0.8rem; color: var(--text-muted); }

    .event-card {
      flex: 1;
      background: #f8fafc;
      padding: 1.25rem;
      border-radius: var(--radius-md);
      border-left: 4px solid var(--primary);
    }

    .border-urgent { border-left-color: var(--danger); }
    .border-normal { border-left-color: var(--primary); }

    .event-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }

    .event-header h4 {
      margin: 0;
      font-size: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .badge {
      font-size: 0.7rem;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      color: white;
    }

    .bg-danger { background: var(--danger); }
    .bg-primary { background: var(--primary); }

    .event-card p {
      margin: 0.25rem 0;
      font-size: 0.9rem;
      color: #475569;
    }

    .tech-assignment {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px dashed var(--border-color);
      font-size: 0.85rem;
      color: #334155;
    }

    /* Tech List */
    .tech-list {
      padding: 1rem;
    }

    .tech-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      border-bottom: 1px solid var(--border-color);
    }
    
    .tech-item:last-child { border: none; }

    .tech-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .tech-info h4 { margin: 0 0 0.2rem 0; font-size: 0.95rem; }

    .avatar {
      width: 40px; height: 40px; border-radius: 50%;
      background: var(--primary); color: white;
      display: flex; align-items: center; justify-content: center;
      font-weight: 600;
    }

    .avatar.inactive { background: #cbd5e1; }

    .avatar-sm {
      width: 24px; height: 24px; border-radius: 50%;
      background: var(--primary); color: white;
      display: flex; align-items: center; justify-content: center;
      font-size: 0.7rem; font-weight: bold;
    }

    .dot {
      display: inline-block; width: 8px; height: 8px; border-radius: 50%;
      margin-right: 4px;
    }
    .bg-success { background: var(--success); }
    .bg-warning { background: var(--warning); }
    .bg-muted { background: var(--text-muted); }

    .tech-stats {
      background: #f1f5f9; padding: 0.2rem 0.6rem;
      border-radius: 999px; font-size: 0.8rem; font-weight: 600;
    }

    .map-placeholder {
      padding: 1rem;
    }

    .map-mock {
      background: #e2e8f0; height: 200px; border-radius: var(--radius-md);
      display: flex; align-items: center; justify-content: center;
      color: #64748b; font-weight: 500; border: 2px dashed #cbd5e1;
    }

    /* Buttons */
    .btn {
      padding: 0.6rem 1.2rem; border-radius: var(--radius-md);
      font-weight: 500; border: none; transition: all 0.2s;
    }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: transparent; border: 1px solid var(--border-color); }
    .btn-outline:hover { background: var(--bg-main); }
  `]
})
export class MantenimientosComponent {}
