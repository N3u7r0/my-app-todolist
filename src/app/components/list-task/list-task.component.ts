import { Component, effect } from '@angular/core';
import { TaskService } from '../../services/taskService/task.service';
import { Task } from '../../interfaces/task.interface';
import { EditTaskComponent } from '../edit-task/edit-task.component';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-list-task',
  imports: [EditTaskComponent,CommonModule],
  templateUrl: './list-task.component.html',
  styleUrl: './list-task.component.scss',
})
export class ListTaskComponent {
  //inyeccion de servicio... es como Context en React
  constructor(private taskService: TaskService) {}

  //obtengo las tareas del servicio  
  get tasks() {
    return this.taskService.taskArray();
  }
  get taskToEdit(){
    return this.taskService.taskToEdit();
  }

  eliminarTarea(tarea: Task) {
    this.taskService.deleteTask(tarea);
  }

  editarTarea(tarea: Task) {
   this.taskService.getTaskToEdit(tarea);
    console.log('Tarea a editar:', tarea);
  }

  //si quiero hacer un log para ver algo lo tengo e ejecutar en un effec xq
  //como el componente no hace un render cada vez q cambia el signal.
  effecto = effect(() => {
    console.log('Tareas actualizadas:', this.tasks);
  });
}
