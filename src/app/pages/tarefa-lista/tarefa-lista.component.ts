import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa, CATEGORIAS, PRIORIDADES } from '../../models/tarefa.model';

@Component({
  selector: 'app-tarefa-lista',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tarefa-lista.component.html',
  styleUrl: './tarefa-lista.component.css'
})
export class TarefaListaComponent {
  private tarefaService = inject(TarefaService);

  categorias = CATEGORIAS;
  prioridades = PRIORIDADES;

  filtroCategoria: string = '';
  filtroPrioridade: string = '';
  filtroStatus: string = 'Todas';
  buscaTexto: string = '';

  get tarefas(): Tarefa[] {
    let list = this.tarefaService.getTarefas();

    if (this.filtroCategoria) {
      list = list.filter(t => t.categoria === this.filtroCategoria);
    }
    if (this.filtroPrioridade) {
      list = list.filter(t => t.prioridade === this.filtroPrioridade);
    }
    if (this.filtroStatus === 'Pendentes') {
      list = list.filter(t => !t.concluida);
    } else if (this.filtroStatus === 'Concluídas') {
      list = list.filter(t => t.concluida);
    }
    if (this.buscaTexto) {
      const termo = this.buscaTexto.toLowerCase();
      list = list.filter(t =>
        t.titulo.toLowerCase().includes(termo) ||
        (t.descricao && t.descricao.toLowerCase().includes(termo))
      );
    }
    return list;
  }

  alternarConclusao(id: number): void {
    this.tarefaService.alternarConclusao(id);
  }

  excluirTarefa(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
      this.tarefaService.excluirTarefa(id);
    }
  }
}
