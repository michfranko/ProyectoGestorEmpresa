import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-diagnostico',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="module-wrapper animate-fade-in">
      <header class="module-header">
        <div>
          <h1>🧠 Base de Conocimiento</h1>
          <p class="text-muted">Asistente de diagnóstico y guías de reparación estandarizadas</p>
        </div>
        <button class="btn btn-primary">+ Nueva Guía</button>
      </header>

      <!-- Buscador Inteligente -->
      <div class="search-hero">
        <h2>¿Qué problema necesitas resolver hoy?</h2>
        <div class="search-box-large">
          <span class="icon">🔍</span>
          <input type="text" placeholder="Ej: Lavadora LG no centrifuga, Error E4 Samsung, TV sin imagen...">
          <button class="btn btn-primary">Buscar</button>
        </div>
        <div class="search-tags">
          <span>Búsquedas frecuentes:</span>
          <a href="#" class="tag">Error E4</a>
          <a href="#" class="tag">No enfría</a>
          <a href="#" class="tag">Hace ruido</a>
          <a href="#" class="tag">Mantenimiento preventivo</a>
        </div>
      </div>

      <div class="content-grid">
        <!-- Categorías -->
        <div class="card categories-card">
          <div class="card-header">
            <h3>Categorías</h3>
          </div>
          <div class="cat-list">
            <a href="#" class="cat-item active">
              <span class="icon">🧺</span>
              <span class="text">Lavadoras y Secadoras</span>
              <span class="count">45</span>
            </a>
            <a href="#" class="cat-item">
              <span class="icon">❄️</span>
              <span class="text">Refrigeración</span>
              <span class="count">32</span>
            </a>
            <a href="#" class="cat-item">
              <span class="icon">📺</span>
              <span class="text">Televisores (Smart TV)</span>
              <span class="count">28</span>
            </a>
            <a href="#" class="cat-item">
              <span class="icon">🌬️</span>
              <span class="text">Aires Acondicionados</span>
              <span class="count">15</span>
            </a>
            <a href="#" class="cat-item">
              <span class="icon">📻</span>
              <span class="text">Audio y Video</span>
              <span class="count">12</span>
            </a>
          </div>
        </div>

        <!-- Resultados / Artículos -->
        <div class="articles-list">
          <div class="article-card">
            <div class="article-header">
              <span class="badge bg-primary">Lavadoras</span>
              <span class="date">Actualizado: 10 May 2024</span>
            </div>
            <h3>Lavadora no centrifuga o deja ropa mojada</h3>
            <p class="excerpt">Guía paso a paso para diagnosticar problemas de centrifugado en lavadoras de carga superior y frontal. Incluye verificación de bomba de drenaje, interruptor de tapa y correa.</p>
            <div class="article-footer">
              <div class="tech-author">
                <div class="avatar-xs">RT</div>
                <span>Por Roberto Torres</span>
              </div>
              <button class="btn-text text-primary">Leer Guía Completa →</button>
            </div>
          </div>

          <div class="article-card">
            <div class="article-header">
              <span class="badge bg-warning text-dark">Códigos de Error</span>
              <span class="date">Actualizado: 02 Abr 2024</span>
            </div>
            <h3>Código de Error "IE" o "1E" en Lavadoras LG</h3>
            <p class="excerpt">El error IE indica un problema de suministro de agua. Pasos para revisar mangueras de entrada, filtros de válvulas y presión de agua domiciliaria.</p>
            <div class="article-footer">
              <div class="tech-author">
                <div class="avatar-xs bg-success">JL</div>
                <span>Por Jorge Lima</span>
              </div>
              <button class="btn-text text-primary">Leer Guía Completa →</button>
            </div>
          </div>

          <div class="article-card">
            <div class="article-header">
              <span class="badge bg-info text-dark">TVs</span>
              <span class="date">Actualizado: 15 Mar 2024</span>
            </div>
            <h3>TV enciende (hay sonido) pero sin imagen (pantalla negra)</h3>
            <p class="excerpt">Diagnóstico de falla de retroiluminación (Backlight) en Smart TVs LED. Cómo usar la prueba de la linterna y medir voltajes en la placa T-CON.</p>
            <div class="article-footer">
              <div class="tech-author">
                <div class="avatar-xs">RT</div>
                <span>Por Roberto Torres</span>
              </div>
              <button class="btn-text text-primary">Leer Guía Completa →</button>
            </div>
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
    .text-primary { color: var(--primary); }

    /* Search Hero */
    .search-hero { background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); border-radius: var(--radius-lg); padding: 3rem 2rem; color: white; text-align: center; box-shadow: var(--shadow-md); margin-bottom: 1rem; }
    .search-hero h2 { color: white; font-size: 1.8rem; margin: 0 0 1.5rem 0; font-weight: 600; }
    
    .search-box-large { max-width: 700px; margin: 0 auto 1.5rem; display: flex; align-items: center; background: white; padding: 0.5rem; border-radius: 999px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
    .search-box-large .icon { font-size: 1.2rem; color: var(--text-muted); padding-left: 1rem; }
    .search-box-large input { flex: 1; border: none; outline: none; padding: 1rem; font-size: 1.1rem; color: var(--text-main); }
    .search-box-large .btn { padding: 0.8rem 2rem; border-radius: 999px; font-weight: 600; font-size: 1rem; }

    .search-tags { display: flex; justify-content: center; align-items: center; gap: 0.75rem; flex-wrap: wrap; font-size: 0.9rem; color: rgba(255,255,255,0.8); }
    .tag { background: rgba(255,255,255,0.2); color: white; padding: 0.3rem 0.8rem; border-radius: 999px; transition: background 0.2s; }
    .tag:hover { background: rgba(255,255,255,0.3); }

    /* Content Grid */
    .content-grid { display: grid; grid-template-columns: 280px 1fr; gap: 1.5rem; align-items: start; }
    .card { background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); overflow: hidden; }
    .card-header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border-color); background: #f8fafc; }
    .card-header h3 { margin: 0; font-size: 1.1rem; color: #1e293b; }

    /* Categories List */
    .cat-list { display: flex; flex-direction: column; }
    .cat-item { display: flex; align-items: center; padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-color); color: #334155; transition: all 0.2s; }
    .cat-item:hover { background: #f8fafc; padding-left: 1.75rem; }
    .cat-item.active { background: #eff6ff; color: var(--primary); font-weight: 600; border-left: 4px solid var(--primary); }
    .cat-item .icon { font-size: 1.2rem; margin-right: 1rem; }
    .cat-item .text { flex: 1; }
    .cat-item .count { background: #f1f5f9; padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; color: var(--text-muted); }
    .cat-item.active .count { background: #dbeafe; color: var(--primary); }

    /* Articles */
    .articles-list { display: flex; flex-direction: column; gap: 1.5rem; }
    .article-card { background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); padding: 1.5rem; transition: transform 0.2s, box-shadow 0.2s; }
    .article-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
    
    .article-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .badge { padding: 0.3rem 0.8rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; color: white; }
    .bg-primary { background: var(--primary); }
    .bg-warning { background: var(--warning); }
    .bg-info { background: #38bdf8; }
    .bg-success { background: var(--success); }
    .text-dark { color: #1e293b; }
    .date { font-size: 0.85rem; color: var(--text-muted); }

    .article-card h3 { margin: 0 0 0.75rem 0; font-size: 1.3rem; color: #1e293b; }
    .excerpt { margin: 0 0 1.5rem 0; color: #475569; line-height: 1.6; }

    .article-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 1px solid var(--border-color); }
    .tech-author { display: flex; align-items: center; gap: 0.75rem; font-size: 0.9rem; color: #334155; font-weight: 500; }
    .avatar-xs { width: 28px; height: 28px; border-radius: 50%; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }

    .btn-text { background: none; border: none; font-weight: 600; cursor: pointer; display: flex; align-items: center; font-size: 0.95rem; }
    .btn-text:hover { text-decoration: underline; }

    /* Botones */
    .btn { padding: 0.6rem 1.2rem; border-radius: var(--radius-md); font-weight: 500; border: none; cursor: pointer; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover { background: var(--primary-hover); }
  `]
})
export class DiagnosticoComponent {}
