import { Component, computed, signal } from '@angular/core';
import { Tarefa } from "../tarefa/tarefa";
import { CommonModule } from '@angular/common';
import { TarefaModel } from '../../interfaces/tarefa.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista-tarefas',
  imports: [Tarefa, CommonModule, FormsModule],
  templateUrl: './lista-tarefas.html',
  styleUrl: './lista-tarefas.css'
})
export class ListaTarefas {
  tarefas = signal<TarefaModel[]>([]);
  novaTarefa = '';

  tarefasPendentes = computed(() => 
    this.tarefas().filter(t => !t.concluida).length
  );

  adicionarTarefa() {
    if (!this.novaTarefa.trim()) return;
    const nova: TarefaModel = {
      id: Date.now(),
      titulo: this.novaTarefa,
      concluida: false
    };
    this.tarefas.update(lista => [...lista, nova]);
    this.novaTarefa = '';
  }

  alterarConcluida(id: number) {
    this.tarefas.update(lista =>  
      lista.map(t => 
        t.id === id ? { ...t, concluida: !t.concluida}: t
      )
    )
  }

  removerTarefa(id: number) {
    this.tarefas.update(lista => lista.filter(t => t.id !== id));
  }
}
