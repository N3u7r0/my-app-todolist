import { NgClass } from '@angular/common';
import { Component, signal, computed } from '@angular/core';
import { TaskService } from '../../services/taskService/task.service';
import { Task } from '../../interfaces/task.interface';
@Component({
  selector: 'app-add-task',
  imports: [NgClass],
  standalone: true,
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.scss',
})
export class AddTaskComponent {
  //inyeccion de servicio... es como Context en React
  constructor(private taskService: TaskService) {}

  //signal es como useState   ====>  taskInput.set("nuevo valor") para setear/ taskInput() para obtener el valor
  taskInput = signal('');
  prioridadInput = signal(0);
  disableBtn = computed(() => this.taskInput().trim().length === 0); // si el input esta vacio, retorna true
  //otorga un string dependiendo de su valor numerico
  getPrioridadLabel(prioridad: number) {
    switch (prioridad) {
      case 0:
        return 'Baja';
      case 1:
        return 'Media';
      case 2:
        return 'Alta';
      default:
        return 'Baja(default)';
    }
  }

  addNewTask() {
    const tarea: Task = {
      id: Date.now(),
      task: this.taskInput().trim(), //trim() elimina espacios adelante y atras
      prioridad: this.getPrioridadLabel(this.prioridadInput()),
    };

    this.taskService.addTask(tarea);
    this.taskInput.set('');
    this.prioridadInput.set(0);
  }
}
