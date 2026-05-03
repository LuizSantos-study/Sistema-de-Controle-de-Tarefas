import { Injectable } from '@angular/core';
import { Tarefa } from '../models/tarefa.model';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private tarefas: Tarefa[] = [
    { id: 1, titulo: 'Estudar Angular', descricao: 'Aprender os conceitos de componentização e rotas.', categoria: 'Estudos', prioridade: 'Alta', concluida: false, dataCriacao: new Date() },
    { id: 2, titulo: 'Fazer compras', descricao: 'Ir ao mercado e comprar suprimentos para a semana.', categoria: 'Pessoal', prioridade: 'Média', concluida: true, dataCriacao: new Date(), dataConclusao: new Date() },
    { id: 3, titulo: 'Reunião com time', descricao: 'Alinhamento diário com a equipe de desenvolvimento.', categoria: 'Trabalho', prioridade: 'Alta', concluida: false, dataCriacao: new Date() },
    { id: 4, titulo: 'Ler documentação TypeScript', descricao: 'Estudar os novos utility types do TS.', categoria: 'Estudos', prioridade: 'Baixa', concluida: false, dataCriacao: new Date() },
    { id: 5, titulo: 'Ligar para dentista', descricao: 'Remarcar a consulta da próxima terça-feira.', categoria: 'Pessoal', prioridade: 'Média', concluida: false, dataCriacao: new Date() }
  ];

  private nextId: number = 6;

  getTarefas(): Tarefa[] {
    return this.tarefas;
  }

  getTarefaPorId(id: number): Tarefa | undefined {
    return this.tarefas.find(t => t.id === id);
  }

  adicionarTarefa(tarefa: Omit<Tarefa, 'id' | 'concluida' | 'dataCriacao' | 'dataConclusao'>): void {
    const novaTarefa: Tarefa = {
      ...tarefa,
      id: this.nextId++,
      concluida: false,
      dataCriacao: new Date()
    };
    this.tarefas.push(novaTarefa);
  }

  atualizarTarefa(tarefa: Tarefa): void {
    const index = this.tarefas.findIndex(t => t.id === tarefa.id);
    if (index !== -1) {
      this.tarefas[index] = { ...tarefa };
    }
  }

  excluirTarefa(id: number): void {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
  }

  alternarConclusao(id: number): void {
    const tarefa = this.getTarefaPorId(id);
    if (tarefa) {
      tarefa.concluida = !tarefa.concluida;
      if (tarefa.concluida) {
        tarefa.dataConclusao = new Date();
      } else {
        tarefa.dataConclusao = undefined;
      }
    }
  }
}
