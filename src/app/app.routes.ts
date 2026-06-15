import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
  },
  {
    path: 'clientes',
    loadComponent: () =>
      import('./modules/clientes/clientes.component').then(m => m.ClientesComponent),
  },
  {
    path: 'ordenes',
    loadComponent: () =>
      import('./modules/ordenes/ordenes.component').then(m => m.OrdenesComponent),
  },
  {
    path: 'mantenimientos',
    loadComponent: () =>
      import('./modules/mantenimientos/mantenimientos.component').then(m => m.MantenimientosComponent),
  },
  {
    path: 'inventario',
    loadComponent: () =>
      import('./modules/inventario/inventario.component').then(m => m.InventarioComponent),
  },
  {
    path: 'tecnicos',
    loadComponent: () =>
      import('./modules/tecnicos/tecnicos.component').then(m => m.TecnicosComponent),
  },
  {
    path: 'facturacion',
    loadComponent: () =>
      import('./modules/facturacion/facturacion.component').then(m => m.FacturacionComponent),
  },
  {
    path: 'reportes',
    loadComponent: () =>
      import('./modules/reportes/reportes.component').then(m => m.ReportesComponent),
  },
  {
    path: 'proveedores',
    loadComponent: () =>
      import('./modules/proveedores/proveedores.component').then(m => m.ProveedoresComponent),
  },
  {
    path: 'usuarios',
    loadComponent: () =>
      import('./modules/usuarios/usuarios.component').then(m => m.UsuariosComponent),
  },
  {
    path: 'diagnostico',
    loadComponent: () =>
      import('./modules/diagnostico/diagnostico.component').then(m => m.DiagnosticoComponent),
  },
];
