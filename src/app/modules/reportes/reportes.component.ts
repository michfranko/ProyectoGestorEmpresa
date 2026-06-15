import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>📊 Reportes y Analítica</h1>
          <p class="text-muted">Visibilidad completa sobre el negocio y su rendimiento</p>
        </div>
        <div class="header-actions">
          <div class="date-filter">
            <span class="icon">📅</span>
            <select class="form-select border-0">
              <option>Este Mes (Mayo 2024)</option>
              <option>Mes Anterior</option>
              <option>Este Año</option>
              <option>Personalizado...</option>
            </select>
          </div>
          <button class="btn btn-primary">Exportar PDF</button>
          <button class="btn btn-outline text-success">Exportar Excel</button>
        </div>
      </header>

      <!-- KPI Summary -->
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-header">Ingresos Totales</div>
          <div class="kpi-value text-primary">$12,450.00</div>
          <div class="kpi-trend positive">↑ 15% vs mes anterior</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header">Órdenes Completadas</div>
          <div class="kpi-value">145</div>
          <div class="kpi-trend positive">↑ 5% vs mes anterior</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header">Ticket Promedio</div>
          <div class="kpi-value">$85.80</div>
          <div class="kpi-trend negative">↓ 2% vs mes anterior</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header">Clientes Nuevos</div>
          <div class="kpi-value">28</div>
          <div class="kpi-trend positive">↑ 12% vs mes anterior</div>
        </div>
      </div>

      <div class="charts-grid">
        <!-- Gráfico 1: Ingresos por período (Mock) -->
        <div class="chart-card col-span-2">
          <div class="chart-header">
            <h3>Ingresos vs Gastos (Últimos 6 meses)</h3>
          </div>
          <div class="chart-content">
            <!-- CSS Bar Chart Mock -->
            <div class="bar-chart">
              <div class="bar-group">
                <div class="bar bar-income" style="height: 60%"></div>
                <div class="bar bar-expense" style="height: 30%"></div>
                <span class="bar-label">Dic</span>
              </div>
              <div class="bar-group">
                <div class="bar bar-income" style="height: 70%"></div>
                <div class="bar bar-expense" style="height: 40%"></div>
                <span class="bar-label">Ene</span>
              </div>
              <div class="bar-group">
                <div class="bar bar-income" style="height: 50%"></div>
                <div class="bar bar-expense" style="height: 25%"></div>
                <span class="bar-label">Feb</span>
              </div>
              <div class="bar-group">
                <div class="bar bar-income" style="height: 80%"></div>
                <div class="bar bar-expense" style="height: 45%"></div>
                <span class="bar-label">Mar</span>
              </div>
              <div class="bar-group">
                <div class="bar bar-income" style="height: 90%"></div>
                <div class="bar bar-expense" style="height: 35%"></div>
                <span class="bar-label">Abr</span>
              </div>
              <div class="bar-group">
                <div class="bar bar-income" style="height: 100%"></div>
                <div class="bar bar-expense" style="height: 50%"></div>
                <span class="bar-label">May</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Servicios más comunes -->
        <div class="chart-card">
          <div class="chart-header">
            <h3>Servicios Más Comunes</h3>
          </div>
          <div class="chart-content flex-center">
            <!-- CSS Donut Chart Mock -->
            <div class="donut-chart-mock">
              <div class="donut-hole">
                <span class="donut-total">145</span>
                <span class="donut-label">Servicios</span>
              </div>
            </div>
            <div class="chart-legend">
              <div class="legend-item"><span class="color-dot c1"></span> Lavadoras (45%)</div>
              <div class="legend-item"><span class="color-dot c2"></span> Refrigeradoras (30%)</div>
              <div class="legend-item"><span class="color-dot c3"></span> Aires Acond. (15%)</div>
              <div class="legend-item"><span class="color-dot c4"></span> Televisores (10%)</div>
            </div>
          </div>
        </div>

        <!-- Técnicos más productivos -->
        <div class="chart-card">
          <div class="chart-header">
            <h3>Top Técnicos (Órdenes Completadas)</h3>
          </div>
          <div class="list-content">
            <div class="top-list-item">
              <div class="item-info">
                <span class="rank">1</span>
                <div class="avatar-sm">RT</div>
                <span class="name">Roberto Torres</span>
              </div>
              <div class="progress-container">
                <div class="progress-bar" style="width: 100%"></div>
                <span class="progress-val">52</span>
              </div>
            </div>
            <div class="top-list-item">
              <div class="item-info">
                <span class="rank">2</span>
                <div class="avatar-sm bg-warning">MP</div>
                <span class="name">Mario Paz</span>
              </div>
              <div class="progress-container">
                <div class="progress-bar bg-warning" style="width: 80%"></div>
                <span class="progress-val">41</span>
              </div>
            </div>
            <div class="top-list-item">
              <div class="item-info">
                <span class="rank">3</span>
                <div class="avatar-sm bg-success">JL</div>
                <span class="name">Jorge Lima</span>
              </div>
              <div class="progress-container">
                <div class="progress-bar bg-success" style="width: 65%"></div>
                <span class="progress-val">34</span>
              </div>
            </div>
            <div class="top-list-item">
              <div class="item-info">
                <span class="rank">4</span>
                <div class="avatar-sm bg-purple">AM</div>
                <span class="name">Ana Martínez</span>
              </div>
              <div class="progress-container">
                <div class="progress-bar bg-purple" style="width: 35%"></div>
                <span class="progress-val">18</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Repuestos más utilizados -->
        <div class="chart-card col-span-2">
          <div class="chart-header">
            <h3>Repuestos Más Utilizados</h3>
          </div>
          <table class="simple-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Repuesto</th>
                <th>Cantidad Usada</th>
                <th>Costo Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>REP-001</td>
                <td>Bomba de Desagüe Lavadora</td>
                <td><span class="badge bg-primary">45 unid.</span></td>
                <td>$ 1,125.00</td>
              </tr>
              <tr>
                <td>REP-042</td>
                <td>Correa de Transmisión A-32</td>
                <td><span class="badge bg-primary">32 unid.</span></td>
                <td>$ 400.00</td>
              </tr>
              <tr>
                <td>REP-210</td>
                <td>Capacitor 45uF (A/C)</td>
                <td><span class="badge bg-primary">28 unid.</span></td>
                <td>$ 504.00</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .module-wrapper { display: flex; flex-direction: column; gap: 1.5rem; }
    .module-header { display: flex; justify-content: space-between; align-items: center; }
    .module-header h1 { font-size: 1.8rem; margin-bottom: 0.25rem; }
    .text-muted { color: var(--text-muted); font-size: 0.9rem; }
    
    .header-actions { display: flex; gap: 1rem; align-items: center; }
    .date-filter { display: flex; align-items: center; background: white; border: 1px solid var(--border-color); padding: 0.25rem 0.75rem; border-radius: var(--radius-md); }
    .date-filter .icon { margin-right: 0.5rem; color: var(--text-muted); }
    .form-select { outline: none; background: transparent; font-family: inherit; font-weight: 500; color: var(--text-main); }
    .border-0 { border: none; }

    /* KPIs */
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
    .kpi-card { background: white; padding: 1.5rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); }
    .kpi-header { font-size: 0.85rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; margin-bottom: 0.5rem; }
    .kpi-value { font-size: 1.8rem; font-weight: 700; margin-bottom: 0.5rem; }
    .text-primary { color: var(--primary); }
    .text-success { color: var(--success) !important; border-color: var(--success) !important; }
    .kpi-trend { font-size: 0.85rem; font-weight: 500; }
    .positive { color: var(--success); }
    .negative { color: var(--danger); }

    /* Charts Grid */
    .charts-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
    .col-span-2 { grid-column: span 2; }
    
    .chart-card { background: white; border-radius: var(--radius-md); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); display: flex; flex-direction: column; overflow: hidden;}
    .chart-header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border-color); background: #f8fafc; }
    .chart-header h3 { margin: 0; font-size: 1rem; color: #1e293b; }
    
    .chart-content { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; justify-content: center; }
    .flex-center { align-items: center; }

    /* Bar Chart Mock */
    .bar-chart { display: flex; align-items: flex-end; justify-content: space-around; height: 250px; width: 100%; padding-bottom: 20px; border-bottom: 1px solid var(--border-color); }
    .bar-group { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; width: 40px; height: 100%; position: relative; }
    .bar { width: 30px; border-radius: 4px 4px 0 0; position: absolute; bottom: 0; transition: height 1s ease-out; }
    .bar-income { background: var(--primary); z-index: 1; opacity: 0.8;}
    .bar-expense { background: var(--warning); z-index: 2; width: 20px; margin-left: 5px; opacity: 0.9;}
    .bar-label { position: absolute; bottom: -25px; font-size: 0.8rem; color: var(--text-muted); font-weight: 500; }

    /* Donut Chart Mock */
    .donut-chart-mock { width: 150px; height: 150px; border-radius: 50%; background: conic-gradient(#3b82f6 0% 45%, #ec4899 45% 75%, #f59e0b 75% 90%, #10b981 90% 100%); display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; }
    .donut-hole { width: 100px; height: 100px; background: white; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .donut-total { font-size: 1.5rem; font-weight: 700; color: #1e293b; line-height: 1; }
    .donut-label { font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; margin-top: 0.2rem; }

    .chart-legend { width: 100%; }
    .legend-item { display: flex; align-items: center; margin-bottom: 0.5rem; font-size: 0.85rem; color: #475569; }
    .color-dot { width: 12px; height: 12px; border-radius: 3px; margin-right: 0.5rem; }
    .c1 { background: #3b82f6; } .c2 { background: #ec4899; } .c3 { background: #f59e0b; } .c4 { background: #10b981; }

    /* Top List */
    .list-content { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
    .top-list-item { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
    .item-info { display: flex; align-items: center; gap: 0.75rem; width: 160px; }
    .rank { font-weight: 700; color: var(--text-muted); width: 15px; }
    .name { font-size: 0.9rem; font-weight: 500; color: #1e293b; }
    .avatar-sm { width: 28px; height: 28px; border-radius: 50%; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }
    .bg-warning { background: var(--warning); }
    .bg-success { background: var(--success); }
    .bg-purple { background: var(--secondary); }
    
    .progress-container { flex: 1; display: flex; align-items: center; gap: 0.75rem; }
    .progress-bar { height: 8px; background: var(--primary); border-radius: 4px; }
    .progress-val { font-size: 0.85rem; font-weight: 600; width: 25px; text-align: right;}

    /* Simple Table */
    .simple-table { width: 100%; border-collapse: collapse; }
    .simple-table th { background: white; padding: 1rem 1.5rem; text-align: left; font-size: 0.85rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; border-bottom: 1px solid var(--border-color); }
    .simple-table td { padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-color); font-size: 0.9rem; color: #334155; }
    .badge { padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 600; color: white; }
    .bg-primary { background: var(--primary); }

    /* Botones */
    .btn { padding: 0.6rem 1.2rem; border-radius: var(--radius-md); font-weight: 500; border: none; cursor: pointer; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: transparent; border: 1px solid var(--border-color); color: #334155; }
    .btn-outline:hover { background: #f8fafc; }
  `]
})
export class ReportesComponent {}
