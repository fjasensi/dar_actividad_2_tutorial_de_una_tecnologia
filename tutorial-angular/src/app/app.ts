import { Component, signal } from '@angular/core';
import { ListaTareas } from './lista-tareas/lista-tareas';
import { ejemplosTutorial } from './ejemplos-tutorial';

@Component({
  imports: [ListaTareas],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Aprende Angular desde cero');
  protected readonly ejemplos = ejemplosTutorial;
}
