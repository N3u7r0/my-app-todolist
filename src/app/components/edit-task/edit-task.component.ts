import { Component } from '@angular/core';
import { TaskService } from '../../services/taskService/task.service';
import { Task } from '../../interfaces/task.interface';
@Component({
  selector: '[app-edit-task]',
  imports: [],
  standalone: true,
  templateUrl: './edit-task.component.html',
  styleUrl: './edit-task.component.scss',
})
export class EditTaskComponent {
  //inyeccion de servicio... es como Context en React
  constructor(private taskService: TaskService) {}

  get taskToEdit() {
    return this.taskService.taskToEdit();
  }

  editarTarea(Task: Task) {
    this.taskService.editTask(Task);
    this.taskService.getTaskToEdit(null);
  }

  cancelarEdicion() {
    this.taskService.getTaskToEdit(null);
   
  }

}
