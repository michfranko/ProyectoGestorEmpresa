import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-facturacion',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>💵 Facturación</h1>
          <p class="text-muted">Facturas, Notas de Venta y Órdenes Valorizadas</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline">Historial de Facturas</button>
          <button class="btn btn-primary">+ Nueva Factura</button>
        </div>
      </header>

      <div class="invoice-container">
        <div class="invoice-paper">
          <!-- Header de Factura -->
          <div class="invoice-header">
            <div class="company-info">
              <div class="brand-logo">👑</div>
              <h2>Empresa Generica S.A.</h2>
              <p>RUC: 0998765432001</p>
              <p>Av. Principal 123, Guayaquil</p>
            </div>
            <div class="invoice-meta">
              <h1 class="invoice-title">FACTURA</h1>
              <div class="meta-grid">
                <span class="label">N° Factura:</span> <strong>001-002-000001234</strong>
                <span class="label">Fecha:</span> <strong>15/05/2024</strong>
                <span class="label">Orden Ref:</span> <a href="#" class="text-primary">ORD-2023-001</a>
              </div>
            </div>
          </div>

          <!-- Datos del Cliente -->
          <div class="client-section">
            <div class="form-row">
              <div class="form-group flex-2">
                <label>Cliente / Razón Social</label>
                <input type="text" value="Juan Carlos Pérez" class="form-control">
              </div>
              <div class="form-group flex-1">
                <label>RUC / CI</label>
                <input type="text" value="0912345678" class="form-control">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group flex-2">
                <label>Dirección</label>
                <input type="text" value="Av. Siempre Viva 742" class="form-control">
              </div>
              <div class="form-group flex-1">
                <label>Teléfono</label>
                <input type="text" value="0991234567" class="form-control">
              </div>
            </div>
          </div>

          <!-- Detalles de Factura -->
          <table class="invoice-table">
            <thead>
              <tr>
                <th width="10%">Cant.</th>
                <th width="15%">Código</th>
                <th width="45%">Descripción</th>
                <th width="15%" class="text-right">V. Unitario</th>
                <th width="15%" class="text-right">V. Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><input type="number" value="1" class="form-control text-center"></td>
                <td>REP-001</td>
                <td><input type="text" value="Bomba de Desagüe Lavadora" class="form-control"></td>
                <td class="text-right"><input type="text" value="25.00" class="form-control text-right"></td>
                <td class="text-right font-bold">$ 25.00</td>
              </tr>
              <tr>
                <td><input type="number" value="1" class="form-control text-center"></td>
                <td>SRV-001</td>
                <td><input type="text" value="Mano de Obra - Reparación" class="form-control"></td>
                <td class="text-right"><input type="text" value="35.00" class="form-control text-right"></td>
                <td class="text-right font-bold">$ 35.00</td>
              </tr>
              <tr>
                <td><input type="number" value="1" class="form-control text-center"></td>
                <td>VIS-001</td>
                <td><input type="text" value="Visita a Domicilio" class="form-control"></td>
                <td class="text-right"><input type="text" value="15.00" class="form-control text-right"></td>
                <td class="text-right font-bold">$ 15.00</td>
              </tr>
              <tr>
                <td colspan="5">
                  <button class="btn-text text-primary">+ Agregar Línea</button>
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Totales -->
          <div class="invoice-footer">
            <div class="notes-section">
              <label>Observaciones / Detalles de Pago</label>
              <textarea class="form-control" rows="3">Pago mediante transferencia bancaria. Banco Pichincha Cta. Ahorros #123456789</textarea>
            </div>
            <div class="totals-section">
              <div class="total-row">
                <span>Subtotal 12%</span>
                <span>$ 75.00</span>
              </div>
              <div class="total-row">
                <span>Subtotal 0%</span>
                <span>$ 0.00</span>
              </div>
              <div class="total-row">
                <span>Descuento</span>
                <span>$ 0.00</span>
              </div>
              <div class="total-row">
                <span>IVA 12%</span>
                <span>$ 9.00</span>
              </div>
              <div class="total-row grand-total">
                <span>TOTAL</span>
                <span>$ 84.00</span>
              </div>
            </div>
          </div>
        </div>

        <div class="action-panel">
          <h3>Acciones</h3>
          <button class="btn btn-primary w-100 mb-3">💾 Guardar Factura</button>
          <button class="btn btn-outline w-100 mb-3">📄 Generar PDF</button>
          <button class="btn btn-outline w-100 mb-3">🖨️ Imprimir Comprobante</button>
          <button class="btn btn-outline w-100 text-success">✉️ Enviar por Correo</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .module-wrapper { display: flex; flex-direction: column; gap: 1.5rem; height: 100%; }
    .module-header { display: flex; justify-content: space-between; align-items: center; }
    .module-header h1 { font-size: 1.8rem; margin-bottom: 0.25rem; }
    .text-muted { color: var(--text-muted); font-size: 0.9rem; }
    .text-primary { color: var(--primary); }
    .text-success { color: var(--success); }
    .header-actions { display: flex; gap: 1rem; }
    
    .invoice-container { display: flex; gap: 1.5rem; align-items: flex-start; }

    .invoice-paper {
      flex: 1; background: white; padding: 3rem; border-radius: var(--radius-md);
      box-shadow: 0 10px 25px rgba(0,0,0,0.05); border: 1px solid var(--border-color);
    }

    .action-panel {
      width: 250px; background: white; padding: 1.5rem; border-radius: var(--radius-md);
      border: 1px solid var(--border-color); position: sticky; top: 0;
    }

    .action-panel h3 { margin-top: 0; margin-bottom: 1.5rem; font-size: 1.1rem; }
    .w-100 { width: 100%; }
    .mb-3 { margin-bottom: 0.75rem; }

    /* Header Factura */
    .invoice-header { display: flex; justify-content: space-between; margin-bottom: 2.5rem; border-bottom: 2px solid var(--primary); padding-bottom: 1.5rem; }
    .brand-logo { font-size: 2.5rem; margin-bottom: 0.5rem; }
    .company-info h2 { margin: 0 0 0.5rem; font-size: 1.5rem; color: #1e293b; }
    .company-info p { margin: 0; color: #475569; font-size: 0.9rem; }
    
    .invoice-meta { text-align: right; }
    .invoice-title { color: var(--primary); font-size: 2.2rem; letter-spacing: 0.1em; margin: 0 0 1rem; }
    .meta-grid { display: grid; grid-template-columns: auto auto; gap: 0.5rem 1rem; text-align: right; align-items: center; font-size: 0.9rem; justify-content: end; }
    .meta-grid .label { color: var(--text-muted); }

    /* Datos Cliente */
    .client-section { margin-bottom: 2rem; background: #f8fafc; padding: 1.5rem; border-radius: var(--radius-md); }
    .form-row { display: flex; gap: 1.5rem; margin-bottom: 1rem; }
    .form-row:last-child { margin-bottom: 0; }
    .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
    .flex-1 { flex: 1; } .flex-2 { flex: 2; }
    .form-group label { font-size: 0.8rem; font-weight: 600; color: #475569; text-transform: uppercase; }
    .form-control { padding: 0.5rem 0.75rem; border: 1px solid var(--border-color); border-radius: 4px; font-family: inherit; font-size: 0.95rem; background: white; transition: border-color 0.2s; }
    .form-control:focus { border-color: var(--primary); outline: none; }

    /* Tabla */
    .invoice-table { width: 100%; border-collapse: collapse; margin-bottom: 2rem; }
    .invoice-table th { background: #f1f5f9; padding: 0.75rem; text-align: left; font-size: 0.85rem; font-weight: 600; color: #475569; text-transform: uppercase; border-bottom: 2px solid #cbd5e1; }
    .invoice-table td { padding: 0.75rem; border-bottom: 1px solid #e2e8f0; vertical-align: middle; }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .font-bold { font-weight: 700; color: #1e293b; }

    /* Footer / Totales */
    .invoice-footer { display: flex; justify-content: space-between; gap: 3rem; }
    .notes-section { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
    .notes-section label { font-size: 0.85rem; font-weight: 600; color: #475569; }
    
    .totals-section { width: 300px; }
    .total-row { display: flex; justify-content: space-between; padding: 0.5rem 0; font-size: 0.95rem; color: #475569; border-bottom: 1px solid #e2e8f0; }
    .grand-total { font-size: 1.25rem; font-weight: 700; color: var(--primary); border-bottom: none; border-top: 2px solid var(--primary); padding-top: 0.75rem; margin-top: 0.25rem; }

    /* Botones */
    .btn { padding: 0.6rem 1.2rem; border-radius: var(--radius-md); font-weight: 500; border: none; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: transparent; border: 1px solid var(--border-color); color: #334155; }
    .btn-outline:hover { background: #f8fafc; }
    .btn-text { background: transparent; border: none; cursor: pointer; font-weight: 500; font-size: 0.9rem; padding: 0.5rem; }
  `]
})
export class FacturacionComponent {}
