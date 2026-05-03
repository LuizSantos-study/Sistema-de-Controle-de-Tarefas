import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  private tarefaService = inject(TarefaService);

  get totalTarefas(): number {
    return this.tarefaService.getTarefas().length;
  }

  get tarefasPendentes(): number {
    return this.tarefaService.getTarefas().filter(t => !t.concluida).length;
  }

  get tarefasConcluidas(): number {
    return this.tarefaService.getTarefas().filter(t => t.concluida).length;
  }

  get prioridadeAlta(): number {
    return this.tarefaService.getTarefas().filter(t => t.prioridade === 'Alta').length;
  }

  get prioridadeMedia(): number {
    return this.tarefaService.getTarefas().filter(t => t.prioridade === 'Média').length;
  }

  get prioridadeBaixa(): number {
    return this.tarefaService.getTarefas().filter(t => t.prioridade === 'Baixa').length;
  }
}
