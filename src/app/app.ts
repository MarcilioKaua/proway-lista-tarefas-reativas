import { Component } from '@angular/core';
import { ListaTarefas } from "./components/lista-tarefas/lista-tarefas";

@Component({
  selector: 'app-root',
  imports: [ListaTarefas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'lista-tarefas-reativas';
}
