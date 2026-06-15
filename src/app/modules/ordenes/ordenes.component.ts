import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ordenes',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>🧾 Órdenes de Trabajo</h1>
          <p class="text-muted">Core del sistema: Gestión de servicios de reparación</p>
        </div>
        <button class="btn btn-primary">+ Nueva Orden</button>
      </header>

      <div class="kanban-board">
        <!-- Columna: Recibido -->
        <div class="kanban-col">
          <div class="col-header">
            <h3>Recibido</h3>
            <span class="count">2</span>
          </div>
          <div class="kanban-card">
            <div class="card-header">
              <span class="order-id">ORD-2023-001</span>
              <span class="badge type-ingreso">Ingreso</span>
            </div>
            <h4>Lavadora LG Inverter</h4>
            <p class="client">Juan Carlos Pérez</p>
            <p class="symptom">No centrifuga y hace ruido</p>
            <div class="card-footer">
              <span class="date">Hoy, 10:30 AM</span>
              <div class="avatar-sm">--</div>
            </div>
          </div>
          <div class="kanban-card">
            <div class="card-header">
              <span class="order-id">ORD-2023-004</span>
              <span class="badge type-domicilio">Domicilio</span>
            </div>
            <h4>Refrigeradora Mabe</h4>
            <p class="client">María López</p>
            <p class="symptom">No enfría abajo</p>
            <div class="card-footer">
              <span class="date">Hoy, 11:15 AM</span>
              <div class="avatar-sm">--</div>
            </div>
          </div>
        </div>

        <!-- Columna: Diagnóstico -->
        <div class="kanban-col">
          <div class="col-header">
            <h3>Diagnóstico</h3>
            <span class="count">1</span>
          </div>
          <div class="kanban-card">
            <div class="card-header">
              <span class="order-id">ORD-2023-002</span>
              <span class="badge type-ingreso">Ingreso</span>
            </div>
            <h4>TV Samsung 55"</h4>
            <p class="client">Empresa XYZ</p>
            <p class="symptom">Pantalla negra con sonido</p>
            <div class="card-footer">
              <span class="date">Ayer, 16:00 PM</span>
              <div class="avatar-sm tech">RT</div>
            </div>
          </div>
        </div>

        <!-- Columna: En Reparación -->
        <div class="kanban-col">
          <div class="col-header">
            <h3>En Reparación</h3>
            <span class="count">1</span>
          </div>
          <div class="kanban-card">
            <div class="card-header">
              <span class="order-id">ORD-2023-003</span>
              <span class="badge type-programado">Mantenimiento</span>
            </div>
            <h4>Secadora Whirlpool</h4>
            <p class="client">Hotel Oro Verde</p>
            <p class="symptom">Mantenimiento preventivo anual</p>
            <div class="card-footer">
              <span class="date">Hace 2 días</span>
              <div class="avatar-sm tech">MP</div>
            </div>
          </div>
        </div>

        <!-- Columna: Esperando Repuestos -->
        <div class="kanban-col">
          <div class="col-header">
            <h3>Espera Repuestos</h3>
            <span class="count">0</span>
          </div>
        </div>

        <!-- Columna: Finalizado -->
        <div class="kanban-col">
          <div class="col-header">
            <h3>Finalizado</h3>
            <span class="count">5</span>
          </div>
          <!-- Cards finalizadas -->
        </div>
      </div>
    </div>
  `,
  styles: [`
    .module-wrapper {
      display: flex;
      flex-direction: column;
      height: calc(100vh - 120px);
    }

    .module-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .module-header h1 {
      font-size: 1.8rem;
      margin-bottom: 0.25rem;
    }

    .text-muted {
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    /* Kanban Board */
    .kanban-board {
      display: flex;
      gap: 1.5rem;
      flex: 1;
      overflow-x: auto;
      padding-bottom: 1rem;
    }

    .kanban-col {
      background: rgba(241, 245, 249, 0.5);
      border-radius: var(--radius-lg);
      width: 320px;
      min-width: 320px;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: 1rem;
      border: 1px dashed var(--border-color);
    }

    .col-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }

    .col-header h3 {
      font-size: 1rem;
      font-weight: 600;
    }

    .count {
      background: #e2e8f0;
      color: #475569;
      font-size: 0.8rem;
      font-weight: 700;
      padding: 0.2rem 0.6rem;
      border-radius: 999px;
    }

    .kanban-card {
      background: var(--bg-card);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--border-color);
      cursor: grab;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .kanban-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }

    .order-id {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--primary);
    }

    .badge {
      font-size: 0.7rem;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      font-weight: 600;
    }

    .type-ingreso { background: #e0e7ff; color: #4338ca; }
    .type-domicilio { background: #ffedd5; color: #c2410c; }
    .type-programado { background: #dcfce7; color: #15803d; }

    .kanban-card h4 {
      font-size: 1rem;
      margin-bottom: 0.25rem;
    }

    .client {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-bottom: 0.5rem;
    }

    .symptom {
      font-size: 0.85rem;
      color: var(--text-main);
      background: #f8fafc;
      padding: 0.5rem;
      border-radius: 4px;
      margin-bottom: 1rem;
      border-left: 3px solid var(--warning);
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid var(--border-color);
      padding-top: 0.75rem;
    }

    .date {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .avatar-sm {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #e2e8f0;
      color: #64748b;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.6rem;
      font-weight: bold;
    }

    .avatar-sm.tech {
      background: var(--primary);
      color: white;
    }

    .btn {
      padding: 0.6rem 1.2rem;
      border-radius: var(--radius-md);
      font-weight: 500;
      border: none;
      transition: all 0.2s;
    }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
  `]
})
export class OrdenesComponent {}
