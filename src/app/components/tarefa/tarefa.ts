import { Component, input, output } from '@angular/core';
import { TarefaModel } from '../../interfaces/tarefa.model';

@Component({
  selector: 'app-tarefa',
  imports: [],
  templateUrl: './tarefa.html',
  styleUrl: './tarefa.css'
})
export class Tarefa {
  tarefa = input.required<TarefaModel>();
  removerTarefa = output<number>();
  marcarConcluida = output<number>();

  alterarConcluida() {
    this.marcarConcluida.emit(this.tarefa().id);
  }

}
