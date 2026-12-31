import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-lista-tareas',
  styleUrl: './lista-tareas.css',
  templateUrl: './lista-tareas.html',
})
export class ListaTareas {
  protected readonly tareas = signal([
    { id: 1, texto: 'Instalar Angular CLI', completada: false },
    { id: 2, texto: 'Crear el primer componente', completada: false },
  ]);

  private siguienteId = 3;

  protected agregarTarea(evento: Event, campoTarea: HTMLInputElement): void {
    evento.preventDefault();

    const texto = campoTarea.value.trim();
    if (!texto) {
      return;
    }

    const nuevaTarea = { id: this.siguienteId, texto, completada: false };
    this.siguienteId += 1;
    this.tareas.update(tareas => [...tareas, nuevaTarea]);

    campoTarea.value = '';
    campoTarea.focus();
  }

  protected cambiarEstado(id: number, completada: boolean): void {
  this.tareas.update(tareas =>
    tareas.map(tarea =>
      tarea.id === id ? { ...tarea, completada } : tarea,
    ),
  );
}
}
