import { Injectable, signal, effect } from '@angular/core';
import { Task } from '../../interfaces/task.interface';
import { StorageService } from '../storageService/storage.service';

@Injectable({ providedIn: 'root' })
export class TaskService {
  taskArray = signal<Task[]>([]);
  taskToEdit = signal<Task | null>(null);

  constructor(private storage: StorageService) {
    // leor tareas del storage al iniciar el servicio
    this.taskArray.set(this.storage.getTasks());

    // Cada vez que cambie el signal, guarda en storage----(lo guardo en el constructor para no declarar una funcio)
    effect(() => {
      this.storage.saveTasks(this.taskArray());
    });
  }

  addTask(tarea: Task) {
    this.taskArray.update((arr) => [...arr, tarea]);
  }

  deleteTask({ id }: Task) {
    this.taskArray.update((arr) => arr.filter((t) => t.id !== id));
  }
  getTaskToEdit(tarea: Task | null) {
    //structuredClone sirve para una copia y trabajar sobre esa sin modificar el original
    // es un control de error por si se pasa null
    this.taskToEdit.set(tarea ? structuredClone(tarea) : null);
  }

  editTask(tareaEditada: Task) {
    this.taskArray.update((tareas) =>
      tareas.map((tarea) =>
        tarea.id === tareaEditada.id ? { ...tarea, ...tareaEditada } : tarea
      )
    );
  }
}
