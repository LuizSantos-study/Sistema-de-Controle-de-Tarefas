import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa, CATEGORIAS, PRIORIDADES } from '../../models/tarefa.model';

@Component({
  selector: 'app-tarefa-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tarefa-form.component.html',
  styleUrl: './tarefa-form.component.css'
})
export class TarefaFormComponent implements OnInit {
  private tarefaService = inject(TarefaService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  categorias = CATEGORIAS;
  prioridades = PRIORIDADES;

  isEdicao: boolean = false;
  
  tarefa: Tarefa = {
    id: 0,
    titulo: '',
    descricao: '',
    categoria: '',
    prioridade: '',
    concluida: false,
    dataCriacao: new Date()
  };

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdicao = true;
      const t = this.tarefaService.getTarefaPorId(Number(idParam));
      if (t) {
        // Criar cópia para edição
        this.tarefa = { ...t };
      } else {
        this.router.navigate(['/tarefas']);
      }
    }
  }

  salvar(): void {
    if (this.isEdicao) {
      this.tarefaService.atualizarTarefa(this.tarefa);
    } else {
      this.tarefaService.adicionarTarefa({
        titulo: this.tarefa.titulo,
        descricao: this.tarefa.descricao,
        categoria: this.tarefa.categoria,
        prioridade: this.tarefa.prioridade
      });
    }
    this.router.navigate(['/tarefas']);
  }
}
