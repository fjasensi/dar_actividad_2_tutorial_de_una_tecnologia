export const ejemplosTutorial = {
    instalarCli: 'npm install -g @angular/cli@22',
    holaMundo: `<main>
    <h1>¡Hola, mundo!</h1>
    <p>Mi primer proyecto se llama {{ title() }}.</p>
    </main>`,
    componentePrincipal: `@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('tutorial-angular');
}
    `,
    listaTareas: `export class ListaTareas {
    protected readonly tareas = [
        { id: 1, texto: 'Instalar Angular CLI' },
        { id: 2, texto: 'Crear el primer componente' },
    ];
}`,
    bucleTareas: `<section>
  <h2>Lista de tareas</h2>
  <ul>
    @for (tarea of tareas; track tarea.id) {
      <li>{{ tarea.texto }}</li>
    }
  </ul>
</section>`,
    mostrarLista: `import { Component, signal } from '@angular/core';
import { ListaTareas } from './lista-tareas/lista-tareas';`,
    mostrarLista2: `@Component({
  imports: [ListaTareas],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})`,
    mostrarLista3: `<main>
  <h1>¡Hola, mundo!</h1>
  <p>Mi primer proyecto se llama {{ title() }}.</p>
  <app-lista-tareas></app-lista-tareas>
</main>`,
    estiloLista: `main {
    width: 100%;
    min-height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 1rem;
    box-sizing: inherit;
    position: relative;
  }`,
  botonLista: `<section>
  <h2>Lista de tareas</h2>

  <form (submit)="agregarTarea($event, campoTarea)">
    <label>
      Nueva tarea
      <input #campoTarea type="text" required />
    </label>
    <button type="submit">Agregar</button>
  </form>

  <ul>
    @for (tarea of tareas(); track tarea.id) {
      <li>{{ tarea.texto }}</li>
    }
  </ul>
</section>`,
    guardarTarea: `import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-lista-tareas',
  styleUrl: './lista-tareas.css',
  templateUrl: './lista-tareas.html',
})
export class ListaTareas {
  protected readonly tareas = signal([
    { id: 1, texto: 'Instalar Angular CLI' },
    { id: 2, texto: 'Crear el primer componente' },
  ]);

  private siguienteId = 3;

  protected agregarTarea(evento: Event, campoTarea: HTMLInputElement): void {
    evento.preventDefault();

    const texto = campoTarea.value.trim();
    if (!texto) {
      return;
    }

    const nuevaTarea = { id: this.siguienteId, texto };
    this.siguienteId += 1;
    this.tareas.update(tareas => [...tareas, nuevaTarea]);

    campoTarea.value = '';
    campoTarea.focus();
  }
}`,
    listaCompleta: `protected readonly tareas = signal([
    { id: 1, texto: 'Instalar Angular CLI', completada: false },
    { id: 2, texto: 'Crear el primer componente', completada: false },
  ]);`,
    nuevaTarea: `const nuevaTarea = { id: this.siguienteId, texto, completada: false };`,
    cambiarEstado: `protected cambiarEstado(id: number, completada: boolean): void {
  this.tareas.update(tareas =>
    tareas.map(tarea =>
      tarea.id === id ? { ...tarea, completada } : tarea,
    ),
  );
}`,
    casillaTarea: `<ul>
    @for (tarea of tareas(); track tarea.id) {
      <li>
        <label>
            <input
            #casilla
            type="checkbox"
            [checked]="tarea.completada"
            (change)="cambiarEstado(tarea.id, casilla.checked)"
            />
            {{ tarea.texto }}
        </label>
      </li>
    }
 </ul>`,
};