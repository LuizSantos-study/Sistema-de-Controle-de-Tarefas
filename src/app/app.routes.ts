import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'tarefas', loadComponent: () => import('./pages/tarefa-lista/tarefa-lista.component').then(m => m.TarefaListaComponent) },
  { path: 'tarefa/nova', loadComponent: () => import('./pages/tarefa-form/tarefa-form.component').then(m => m.TarefaFormComponent) },
  { path: 'tarefa/editar/:id', loadComponent: () => import('./pages/tarefa-form/tarefa-form.component').then(m => m.TarefaFormComponent) },
  { path: '**', redirectTo: '' }
];
